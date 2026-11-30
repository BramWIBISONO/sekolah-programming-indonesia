// Routes for the two growth systems:
//   public : POST /api/leads                   (free resource download registration)
//            POST /api/partner-applications    (Freelance Marketing Partner application)
//   admin  : /api/admin/growth/...             (overview, leads, partner applications, resources)
// Admin routes need a valid admin token (same login as the rest of the admin area). The token travels in the
// Authorization header, not in a cookie, so a request forged from another site cannot carry it (no CSRF exposure).
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Collection, nextId } from './store.js';
import {
  CATALOG, RESOURCES, findResource, validateLead, validatePartner, clean,
  LEAD_FOLLOW_UP, LEAD_ENROLLMENT, APPLICATION_STATUSES, VERIFICATION_STATUSES, APPROVAL_STATUSES,
  TERMS_VERSION, PRIVACY_VERSION, CHILD_GRADES, validateHoc,
} from './validate.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, '..', '..', 'public');

export const LEAD_COLUMNS = [
  'leadId', 'parentName', 'whatsapp', 'email', 'childName', 'childGrade', 'domicile', 'segment', 'interest',
  'downloadedResource', 'source', 'campaign', 'marketingConsent', 'consentTimestamp', 'privacyNoticeVersion',
  'registeredAt', 'leadStatus', 'followUpStatus', 'enrollmentStatus', 'submissionId', 'updatedAt',
];

export const PARTNER_COLUMNS = [
  'applicationId', 'fullName', 'birthDate', 'whatsapp', 'email', 'domicile', 'occupation', 'marketingExperience',
  'marketingChannels', 'motivation', 'additionalExperience', 'informationAccuracy', 'termsAgreement', 'privacyAgreement',
  'termsVersion', 'agreementTimestamp', 'submittedAt', 'applicationStatus', 'verificationStatus', 'approvalStatus',
  'accountStatus', 'internalNotes', 'submissionId', 'updatedAt',
];

export const HOC_COLUMNS = [
  'registrationId', 'fullName', 'childEmail', 'grade', 'category', 'parentEmail', 'parentPhone', 'registeredAt', 'submissionId',
];

const leads = new Collection('leads', LEAD_COLUMNS);
const hocRegistrations = new Collection('hour_of_code_2026', HOC_COLUMNS);
const partners = new Collection('partner_applications', PARTNER_COLUMNS);

// ─── Rate limiting (in memory, per address and bucket) ───────────────────────────────────────────

const hits = new Map();
const limit = (bucket, max, windowMs) => (req, res, next) => {
  const key = `${bucket}|${req.ip}`;
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || now - entry.since > windowMs) {
    hits.set(key, { count: 1, since: now });
    return next();
  }
  entry.count += 1;
  if (entry.count > max) {
    res.setHeader('Retry-After', String(Math.ceil((entry.since + windowMs - now) / 1000)));
    return res.status(429).json({ error: 'Terlalu banyak permintaan. Coba lagi beberapa saat lagi.' });
  }
  next();
};
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of hits) if (now - entry.since > 60 * 60 * 1000) hits.delete(key);
}, 10 * 60 * 1000).unref();

// ─── Helpers ─────────────────────────────────────────────────────────────────────────────────────

const iso = () => new Date().toISOString();

const includesText = (record, columns, q) => {
  const needle = q.toLowerCase();
  return columns.some((c) => String(Array.isArray(record[c]) ? record[c].join(' ') : record[c] ?? '').toLowerCase().includes(needle));
};

const paginate = (items, req) => {
  const pageSize = Math.min(100, Math.max(1, parseInt(String(req.query.pageSize), 10) || 20));
  const pages = Math.max(1, Math.ceil(items.length / pageSize));
  const page = Math.min(pages, Math.max(1, parseInt(String(req.query.page), 10) || 1));
  return { page, pageSize, pages, total: items.length, items: items.slice((page - 1) * pageSize, page * pageSize) };
};

const newestFirst = (items, field) => [...items].sort((a, b) => String(b[field]).localeCompare(String(a[field])));

const sendCsv = (res, name, text) => {
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="${name}-${new Date().toISOString().slice(0, 10)}.csv"`);
  res.setHeader('Cache-Control', 'no-store');
  res.send(text);
};

const countBy = (items, field) => {
  const out = {};
  for (const item of items) out[item[field]] = (out[item[field]] || 0) + 1;
  return out;
};

/** The fields a visitor gets back after submitting: never other people's data. */
const leadPublic = (record, resource) => ({
  ok: true,
  leadId: record.leadId,
  resource: { id: resource.id, title: resource.title, filename: resource.filename, pdf: resource.pdf },
});

export const registerGrowthRoutes = (app, { authenticateToken, requireAdmin, handleError }) => {
  // The admin area is never cached by a browser or proxy.
  app.use('/api/admin/growth', (req, res, next) => {
    res.setHeader('Cache-Control', 'no-store');
    next();
  });

  // ── Public: free resource registration ─────────────────────────────────────────────────────────
  app.post('/api/leads', limit('leads', 20, 10 * 60 * 1000), async (req, res) => {
    try {
      const checked = validateLead(req.body);
      if (checked.errors) return res.status(400).json({ error: 'Periksa kembali isian Anda.', fields: checked.errors });
      const { value, resource } = checked;

      const record = await leads.mutate((records) => {
        // The same submission id means the form was sent twice: return the first record, store nothing new.
        const existing = records.find((r) => r.submissionId === value.submissionId);
        if (existing) return existing;

        const now = iso();
        const created = {
          leadId: nextId(records, 'leadId', 'SPI-LEAD'),
          parentName: value.parentName,
          whatsapp: value.whatsapp,
          email: value.email,
          childName: value.childName,
          childGrade: value.childGrade,
          domicile: value.domicile,
          segment: value.segment,
          interest: value.interest,
          downloadedResource: value.downloadedResource,
          source: 'Website Free Resources',
          campaign: value.campaign,
          marketingConsent: value.marketingConsent,
          consentTimestamp: value.marketingConsent ? now : '',
          privacyNoticeVersion: PRIVACY_VERSION,
          registeredAt: now,
          leadStatus: 'New Lead',
          followUpStatus: 'Not Contacted',
          enrollmentStatus: 'Not Enrolled',
          submissionId: value.submissionId,
          updatedAt: now,
        };
        records.push(created);
        return created;
      });
      res.status(201).json(leadPublic(record, resource));
    } catch (error) {
      handleError(res, error);
    }
  });

  // ── Public: Hour of Code 2026 registration ─────────────────────────────────────────────────────
  app.post('/api/hour-of-code-registrations', limit('hoc', 30, 60 * 60 * 1000), async (req, res) => {
    try {
      // Hidden field that people never fill in: a bot that did gets a quiet success and nothing is stored.
      if (req.body && String(req.body.website_hp || '').trim() !== '') return res.status(201).json({ ok: true, registrationId: 'SPI-HOC-0000-0000' });
      const checked = validateHoc(req.body);
      if (checked.errors) return res.status(400).json({ error: 'Periksa kembali isian Anda.', fields: checked.errors });
      const { value } = checked;

      const outcome = await hocRegistrations.mutate((records) => {
        const same = records.find((r) => r.submissionId === value.submissionId);
        if (same) return { record: same };
        if (records.some((r) => r.childEmail === value.childEmail)) return { duplicate: true };
        const created = {
          registrationId: nextId(records, 'registrationId', 'SPI-HOC'),
          fullName: value.fullName,
          childEmail: value.childEmail,
          grade: value.grade,
          category: value.category,
          parentEmail: value.parentEmail,
          parentPhone: value.parentPhone,
          registeredAt: iso(),
          submissionId: value.submissionId,
        };
        records.push(created);
        return { record: created };
      });
      if (outcome.duplicate) {
        return res.status(409).json({ error: 'Email anak ini sudah terdaftar. Jika perlu mengubah data, hubungi tim SPI melalui WhatsApp.' });
      }
      res.status(201).json({ ok: true, registrationId: outcome.record.registrationId, category: outcome.record.category });
    } catch (error) {
      handleError(res, error);
    }
  });

  // ── Public: partner application ────────────────────────────────────────────────────────────────
  app.post('/api/partner-applications', limit('partners', 10, 60 * 60 * 1000), async (req, res) => {
    try {
      const checked = validatePartner(req.body);
      if (checked.errors) return res.status(400).json({ error: 'Periksa kembali isian Anda.', fields: checked.errors });
      const { value } = checked;

      const outcome = await partners.mutate((records) => {
        const same = records.find((r) => r.submissionId === value.submissionId);
        if (same) return { record: same };

        // One live application per person. Rejected or withdrawn applicants may apply again.
        const open = records.find(
          (r) => (r.email === value.email || r.whatsapp === value.whatsapp)
            && !['Rejected', 'Withdrawn'].includes(r.applicationStatus)
        );
        if (open) return { duplicate: true };

        const now = iso();
        const created = {
          applicationId: nextId(records, 'applicationId', 'SPI-PARTNER'),
          fullName: value.fullName,
          birthDate: value.birthDate,
          whatsapp: value.whatsapp,
          email: value.email,
          domicile: value.domicile,
          occupation: value.occupation,
          marketingExperience: value.marketingExperience,
          marketingChannels: value.marketingChannels,
          motivation: value.motivation,
          additionalExperience: value.additionalExperience,
          informationAccuracy: true,
          termsAgreement: true,
          privacyAgreement: true,
          termsVersion: TERMS_VERSION,
          agreementTimestamp: now,
          submittedAt: now,
          applicationStatus: 'Pending Confirmation',
          verificationStatus: 'Not Verified',
          approvalStatus: 'Pending Review',
          accountStatus: 'Not Created',
          internalNotes: '',
          submissionId: value.submissionId,
          updatedAt: now,
        };
        records.push(created);
        return { record: created };
      });

      if (outcome.duplicate) {
        return res.status(409).json({
          error: 'Pendaftaran dengan email atau nomor WhatsApp ini sudah tercatat. Silakan hubungi tim SPI melalui WhatsApp untuk konfirmasi.',
        });
      }
      // The applicant only gets their own application id back.
      res.status(201).json({ ok: true, applicationId: outcome.record.applicationId });
    } catch (error) {
      handleError(res, error);
    }
  });

  // ── Admin ──────────────────────────────────────────────────────────────────────────────────────
  const admin = [limit('admin', 600, 10 * 60 * 1000), authenticateToken, requireAdmin];

  app.get('/api/admin/growth/overview', ...admin, async (req, res) => {
    try {
      const [leadList, partnerList] = await Promise.all([leads.read(), partners.read()]);
      res.json({
        totalLeads: leadList.length,
        newLeads: leadList.filter((l) => l.followUpStatus === 'Not Contacted').length,
        totalPartnerApplications: partnerList.length,
        pendingPartnerApplications: partnerList.filter((p) => ['Pending Confirmation', 'Pending Review'].includes(p.applicationStatus)).length,
        leadsByResource: countBy(leadList, 'downloadedResource'),
        leadsBySegment: countBy(leadList, 'segment'),
        partnersByStatus: countBy(partnerList, 'applicationStatus'),
        recentLeads: newestFirst(leadList, 'registeredAt').slice(0, 5)
          .map(({ leadId, parentName, downloadedResource, registeredAt }) => ({ leadId, parentName, downloadedResource, registeredAt })),
        recentPartnerApplications: newestFirst(partnerList, 'submittedAt').slice(0, 5)
          .map(({ applicationId, fullName, applicationStatus, submittedAt }) => ({ applicationId, fullName, applicationStatus, submittedAt })),
      });
    } catch (error) {
      handleError(res, error);
    }
  });

  // Customer leads
  app.get('/api/admin/growth/leads', ...admin, async (req, res) => {
    try {
      const { q, resource, grade, segment, followUp, enrollment } = req.query;
      let list = await leads.read();
      if (q) list = list.filter((l) => includesText(l, ['leadId', 'parentName', 'whatsapp', 'email', 'childName', 'domicile'], String(q)));
      if (resource) list = list.filter((l) => l.downloadedResource === resource);
      if (grade) list = list.filter((l) => l.childGrade === grade);
      if (segment) list = list.filter((l) => l.segment === segment);
      if (followUp) list = list.filter((l) => l.followUpStatus === followUp);
      if (enrollment) list = list.filter((l) => l.enrollmentStatus === enrollment);
      res.json({ ...paginate(newestFirst(list, 'registeredAt'), req), options: { followUp: LEAD_FOLLOW_UP, enrollment: LEAD_ENROLLMENT, grades: CHILD_GRADES } });
    } catch (error) {
      handleError(res, error);
    }
  });

  app.get('/api/admin/growth/leads/export.csv', ...admin, async (req, res) => {
    try {
      sendCsv(res, 'spi-leads', leads.csv(await leads.read()));
    } catch (error) {
      handleError(res, error);
    }
  });

  app.patch('/api/admin/growth/leads/:leadId', ...admin, async (req, res) => {
    try {
      const { followUpStatus, enrollmentStatus } = req.body || {};
      if (followUpStatus !== undefined && !LEAD_FOLLOW_UP.includes(followUpStatus)) return res.status(400).json({ error: 'Invalid follow-up status' });
      if (enrollmentStatus !== undefined && !LEAD_ENROLLMENT.includes(enrollmentStatus)) return res.status(400).json({ error: 'Invalid enrollment status' });
      if (followUpStatus === undefined && enrollmentStatus === undefined) return res.status(400).json({ error: 'Nothing to update' });

      const updated = await leads.mutate((records) => {
        const record = records.find((r) => r.leadId === req.params.leadId);
        if (!record) return null;
        if (followUpStatus !== undefined) record.followUpStatus = followUpStatus;
        if (enrollmentStatus !== undefined) record.enrollmentStatus = enrollmentStatus;
        // The lead status follows the pipeline: contacted once someone reached out, converted once enrolled.
        if (record.enrollmentStatus === 'Enrolled') record.leadStatus = 'Converted';
        else if (record.followUpStatus !== 'Not Contacted') record.leadStatus = 'In Progress';
        else record.leadStatus = 'New Lead';
        record.updatedAt = iso();
        return record;
      });
      if (!updated) return res.status(404).json({ error: 'Lead not found' });
      res.json(updated);
    } catch (error) {
      handleError(res, error);
    }
  });

  // Partner applications
  app.get('/api/admin/growth/partners', ...admin, async (req, res) => {
    try {
      const { q, status } = req.query;
      let list = await partners.read();
      if (q) list = list.filter((p) => includesText(p, ['applicationId', 'fullName', 'whatsapp', 'email', 'domicile'], String(q)));
      if (status) list = list.filter((p) => p.applicationStatus === status);
      res.json({
        ...paginate(newestFirst(list, 'submittedAt'), req),
        options: { application: APPLICATION_STATUSES, verification: VERIFICATION_STATUSES, approval: APPROVAL_STATUSES },
      });
    } catch (error) {
      handleError(res, error);
    }
  });

  app.get('/api/admin/growth/partners/export.csv', ...admin, async (req, res) => {
    try {
      sendCsv(res, 'spi-partner-applications', partners.csv(await partners.read()));
    } catch (error) {
      handleError(res, error);
    }
  });

  app.patch('/api/admin/growth/partners/:applicationId', ...admin, async (req, res) => {
    try {
      const { applicationStatus, verificationStatus, approvalStatus, internalNotes } = req.body || {};
      if (applicationStatus !== undefined && !APPLICATION_STATUSES.includes(applicationStatus)) return res.status(400).json({ error: 'Invalid application status' });
      if (verificationStatus !== undefined && !VERIFICATION_STATUSES.includes(verificationStatus)) return res.status(400).json({ error: 'Invalid verification status' });
      if (approvalStatus !== undefined && !APPROVAL_STATUSES.includes(approvalStatus)) return res.status(400).json({ error: 'Invalid approval status' });
      if (internalNotes !== undefined && typeof internalNotes !== 'string') return res.status(400).json({ error: 'Invalid notes' });
      if ([applicationStatus, verificationStatus, approvalStatus, internalNotes].every((v) => v === undefined)) {
        return res.status(400).json({ error: 'Nothing to update' });
      }

      const updated = await partners.mutate((records) => {
        const record = records.find((r) => r.applicationId === req.params.applicationId);
        if (!record) return null;
        if (applicationStatus !== undefined) record.applicationStatus = applicationStatus;
        if (verificationStatus !== undefined) record.verificationStatus = verificationStatus;
        if (approvalStatus !== undefined) record.approvalStatus = approvalStatus;
        if (internalNotes !== undefined) record.internalNotes = clean(internalNotes, 2000);
        // Keep approval and application status in step: approving or rejecting is one decision, not two.
        if (approvalStatus === 'Approved') record.applicationStatus = 'Approved';
        if (approvalStatus === 'Rejected') record.applicationStatus = 'Rejected';
        if (applicationStatus === 'Approved') record.approvalStatus = 'Approved';
        if (applicationStatus === 'Rejected') record.approvalStatus = 'Rejected';
        // Approving never creates an account. Partner accounts are made by hand by an administrator.
        record.updatedAt = iso();
        return record;
      });
      if (!updated) return res.status(404).json({ error: 'Application not found' });
      res.json(updated);
    } catch (error) {
      handleError(res, error);
    }
  });

  // Hour of Code 2026 registrations
  app.get('/api/admin/growth/hour-of-code', ...admin, async (req, res) => {
    try {
      const { q } = req.query;
      let list = await hocRegistrations.read();
      if (q) list = list.filter((r) => includesText(r, ['registrationId', 'fullName', 'childEmail', 'parentEmail', 'parentPhone'], String(q)));
      res.json(paginate(newestFirst(list, 'registeredAt'), req));
    } catch (error) {
      handleError(res, error);
    }
  });

  app.get('/api/admin/growth/hour-of-code/export.csv', ...admin, async (req, res) => {
    try {
      sendCsv(res, 'spi-hour-of-code-2026', hocRegistrations.csv(await hocRegistrations.read()));
    } catch (error) {
      handleError(res, error);
    }
  });

  // Resources: the catalog plus whether each file is really on disk.
  app.get('/api/admin/growth/resources', ...admin, async (req, res) => {
    try {
      const leadList = await leads.read();
      const downloads = countBy(leadList, 'downloadedResource');
      const sizeOf = (rel) => {
        try { return fs.statSync(path.join(PUBLIC_DIR, rel)).size; } catch { return null; }
      };
      res.json({
        categories: CATALOG.categories,
        resources: RESOURCES.map((r) => ({
          ...r,
          pdfBytes: sizeOf(r.pdf),
          coverBytes: sizeOf(r.cover),
          registrations: downloads[r.id] || 0,
        })),
        replaceHow: 'Overwrite the PDF in public/resources/pdfs/ using the same filename. No code change or restart is needed.',
      });
    } catch (error) {
      handleError(res, error);
    }
  });

  // Exposed for tests.
  return { leads, partners, hocRegistrations, findResource };
};
