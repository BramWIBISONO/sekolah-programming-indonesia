// End-to-end checks for the Free Resources + Freelance Marketing Partner backend.
//   npm run test:growth
// Starts the real server on a spare port with a throwaway database and a throwaway data folder, so the real data in
// data/ and server/database.sqlite is never touched.
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'spi-growth-'));
const PORT = 3055;
const BASE = `http://localhost:${PORT}`;
const env = {
  ...process.env, PORT: String(PORT), GROWTH_DATA_DIR: path.join(tmp, 'data'), SPI_DB_PATH: path.join(tmp, 'test.sqlite'),
  JWT_SECRET: 'test-secret-test-secret-test-secret', ADMIN_EMAIL: 'admin@example.test', ADMIN_PASSWORD: 'correct horse battery staple',
};

let passed = 0;
const failures = [];
const check = (name, ok, detail = '') => {
  if (ok) { passed += 1; console.log(`  ok   ${name}`); }
  else { failures.push(name); console.log(`  FAIL ${name} ${detail}`); }
};

const call = async (method, url, { body, token } = {}) => {
  const res = await fetch(`${BASE}${url}`, {
    method,
    headers: { ...(body ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const type = res.headers.get('content-type') || '';
  const data = type.includes('json') ? await res.json() : await res.text();
  return { status: res.status, data, res };
};

const lead = (n, extra = {}) => ({
  parentName: `Orang Tua ${n}`, whatsapp: `0812000000${String(n).padStart(2, '0')}`, email: `ortu${n}@example.com`,
  childGrade: 'Kelas 4-6 SD', interest: 'Scratch Programming', resourceId: 'scratch', submissionId: `lead-submission-${n}-abcdef`, ...extra,
});

const partner = (n, extra = {}) => ({
  fullName: `Calon Mitra ${n}`, birthDate: '1995-04-12', whatsapp: `0813000000${String(n).padStart(2, '0')}`, email: `mitra${n}@example.com`,
  domicile: 'Bandung', occupation: 'Freelancer', marketingExperience: 'Belum ada pengalaman', marketingChannels: ['Instagram', 'WhatsApp'],
  motivation: 'Saya tertarik pada pendidikan teknologi dan suka membangun relasi.', additionalExperience: '',
  informationAccuracy: true, termsAgreement: true, privacyAgreement: true, submissionId: `partner-submission-${n}-abcdef`, ...extra,
});

const readJson = (name) => JSON.parse(fs.readFileSync(path.join(env.GROWTH_DATA_DIR, name), 'utf8'));
const csvLines = (name) => fs.readFileSync(path.join(env.GROWTH_DATA_DIR, name), 'utf8').trim().split(/\r?\n/);

let server;
const stop = () => { try { server?.kill(); } catch { /* already gone */ } };

try {
  // Admin account in the throwaway database.
  const made = spawnSync(process.execPath, ['server/create-admin.js'], { cwd: root, env, encoding: 'utf8' });
  check('create-admin script creates an administrator', made.status === 0 && /Created administrator/.test(made.stdout), made.stderr || made.stdout);

  server = spawn(process.execPath, ['server/index.js'], { cwd: root, env, stdio: ['ignore', 'pipe', 'pipe'] });
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('server did not start')), 15000);
    server.stdout.on('data', (d) => { if (String(d).includes('Express API running')) { clearTimeout(timer); resolve(); } });
    server.on('exit', (code) => reject(new Error(`server exited early (${code})`)));
  });

  console.log('\nLeads (public form)');
  let leadRequests = 0;
  const postLead = (body) => { leadRequests += 1; return call('POST', '/api/leads', { body }); };

  const first = await postLead(lead(1));
  const year = new Date().getFullYear();
  check('valid lead is accepted with a unique id', first.status === 201 && first.data.leadId === `SPI-LEAD-${year}-0001`, JSON.stringify(first.data));
  check('response only carries the resource, not personal data', !('parentName' in first.data) && first.data.resource.filename === 'scratch-guide.pdf');
  const stored = readJson('leads.json');
  check('record saved to leads.json with segment Beta and defaults', stored.length === 1 && stored[0].segment === 'Beta' && stored[0].leadStatus === 'New Lead' && stored[0].followUpStatus === 'Not Contacted' && stored[0].enrollmentStatus === 'Not Enrolled' && stored[0].source === 'Website Free Resources');
  check('marketing consent defaults to false with no consent timestamp', stored[0].marketingConsent === false && stored[0].consentTimestamp === '');
  check('whatsapp normalised to 62 format', stored[0].whatsapp === '62812000000' + '01');
  check('leads.csv written with header + 1 row, and matches JSON', csvLines('leads.csv').length === 2 && fs.readFileSync(path.join(env.GROWTH_DATA_DIR, 'leads.csv'), 'utf8').startsWith('﻿leadId'));

  const again = await postLead(lead(1));
  check('same submissionId returns the first lead and stores nothing new', again.status === 201 && again.data.leadId === first.data.leadId && readJson('leads.json').length === 1);

  const bad = await postLead(lead(2, { whatsapp: '12345', email: 'nope', childGrade: 'Kuliah' }));
  check('invalid input is rejected with field errors', bad.status === 400 && bad.data.fields.whatsapp && bad.data.fields.email && bad.data.fields.childGrade);
  check('rejected input stores nothing', readJson('leads.json').length === 1);

  const evil = await postLead(lead(3, { parentName: '=HYPERLINK("http://evil.test","x")', domicile: '@SUM(A1)' }));
  check('formula-looking input is accepted as plain text', evil.status === 201);
  const csvText = fs.readFileSync(path.join(env.GROWTH_DATA_DIR, 'leads.csv'), 'utf8');
  check('CSV neutralises formula injection with a leading apostrophe', csvText.includes(`"'=HYPERLINK(""http://evil.test"",""x"")"`) && csvText.includes(",'@SUM(A1),"), csvText);
  check('JSON keeps the original text', readJson('leads.json').some((l) => l.parentName.startsWith('=HYPERLINK')));

  const burst = await Promise.all([4, 5, 6, 7].map((n) => postLead(lead(n))));
  const ids = burst.map((r) => r.data.leadId);
  check('4 simultaneous submissions all succeed', burst.every((r) => r.status === 201));
  check('simultaneous submissions get unique ids', new Set(ids).size === 4, ids.join(','));
  const after = readJson('leads.json');
  check('no record lost under concurrency (JSON)', after.length === 6, `count ${after.length}`);
  check('CSV row count equals JSON record count', csvLines('leads.csv').length === after.length + 1);
  const seq = after.map((l) => Number(l.leadId.slice(-4))).sort((a, b) => a - b);
  check('ids are sequential with no gaps', seq.every((n, i) => n === i + 1), seq.join(','));

  const unknown = await postLead(lead(10, { resourceId: 'no-such-guide' }));
  check('unknown resource is rejected', unknown.status === 400 && unknown.data.fields.resourceId);

  // A damaged data file must stop writes, never be replaced by an empty list.
  const leadFile = path.join(env.GROWTH_DATA_DIR, 'leads.json');
  const good = fs.readFileSync(leadFile, 'utf8');
  fs.writeFileSync(leadFile, '{ not json');
  const hurt = await postLead(lead(11));
  check('corrupt data file: write refused with a server error', hurt.status === 500);
  check('corrupt data file is left untouched, not overwritten', fs.readFileSync(leadFile, 'utf8') === '{ not json');
  fs.writeFileSync(leadFile, good);
  const healed = await call('POST', '/api/leads', { body: lead(11) });
  leadRequests += 1;
  check('after the file is restored, saving works again', healed.status === 201 && readJson('leads.json').length === 7);

  console.log('\nPartner applications (public form)');
  const p1 = await call('POST', '/api/partner-applications', { body: partner(1) });
  check('valid application is accepted', p1.status === 201 && p1.data.applicationId === `SPI-PARTNER-${year}-0001`, JSON.stringify(p1.data));
  check('applicant only receives their own id', Object.keys(p1.data).sort().join() === 'applicationId,ok');
  const rec = readJson('partner_applications.json')[0];
  check('statuses start as Pending Confirmation / Not Verified / Pending Review / Not Created',
    rec.applicationStatus === 'Pending Confirmation' && rec.verificationStatus === 'Not Verified' && rec.approvalStatus === 'Pending Review' && rec.accountStatus === 'Not Created');
  check('terms version and agreement timestamp recorded', rec.termsVersion === 'Draft 1.0' && !!rec.agreementTimestamp && rec.informationAccuracy && rec.termsAgreement && rec.privacyAgreement);
  check('partner_applications.csv written', csvLines('partner_applications.csv').length === 2);
  check('partner data stays separate from leads', readJson('leads.json').length === 7 && readJson('partner_applications.json').length === 1);

  const dupSame = await call('POST', '/api/partner-applications', { body: partner(1) });
  check('resending the same submission returns the first application', dupSame.status === 201 && dupSame.data.applicationId === p1.data.applicationId && readJson('partner_applications.json').length === 1);
  const dupPerson = await call('POST', '/api/partner-applications', { body: partner(1, { submissionId: 'another-submission-xyz-123' }) });
  check('a second live application from the same person is refused (409)', dupPerson.status === 409 && readJson('partner_applications.json').length === 1);
  const young = await call('POST', '/api/partner-applications', { body: partner(2, { birthDate: `${year - 10}-01-01` }) });
  check('applicant under 18 is rejected', young.status === 400 && young.data.fields.birthDate);
  const noAgree = await call('POST', '/api/partner-applications', { body: partner(3, { termsAgreement: false, privacyAgreement: false, marketingChannels: ['Bukan pilihan'] }) });
  check('missing agreements and unknown channel are rejected', noAgree.status === 400 && noAgree.data.fields.termsAgreement && noAgree.data.fields.privacyAgreement && noAgree.data.fields.marketingChannels);
  const p2 = await call('POST', '/api/partner-applications', { body: partner(4) });
  check('a different applicant gets the next id', p2.status === 201 && p2.data.applicationId === `SPI-PARTNER-${year}-0002`);

  console.log('\nHour of Code 2026 registration (public form)');
  const hocBody = (n, extra = {}) => ({ childEmail: `anak${n}@example.com`, fullName: `Peserta ${n}`, grade: 'Kelas 5 SD', parentEmail: `ortu${n}@example.com`, parentPhone: `0814000000${String(n).padStart(2, '0')}`, submissionId: `hoc-submission-${n}-abcdef`, ...extra });
  const h1 = await call('POST', '/api/hour-of-code-registrations', { body: hocBody(1) });
  check('valid registration is accepted with an id and category', h1.status === 201 && h1.data.registrationId === `SPI-HOC-${year}-0001` && h1.data.category === 'Primary / Elementary', JSON.stringify(h1.data));
  const hRec = readJson('hour_of_code_2026.json')[0];
  check('record holds the five requested fields, phone normalised', hRec.childEmail === 'anak1@example.com' && hRec.fullName === 'Peserta 1' && hRec.grade === 'Kelas 5 SD' && hRec.parentEmail === 'ortu1@example.com' && hRec.parentPhone === '6281400000001');
  check('hour_of_code_2026.csv written', csvLines('hour_of_code_2026.csv').length === 2);
  const hDup = await call('POST', '/api/hour-of-code-registrations', { body: hocBody(1, { submissionId: 'another-hoc-submission-9' }) });
  check('same child email again is refused (409)', hDup.status === 409);
  const hSame = await call('POST', '/api/hour-of-code-registrations', { body: hocBody(1) });
  check('resending the same submission returns the first record', hSame.status === 201 && hSame.data.registrationId === h1.data.registrationId && readJson('hour_of_code_2026.json').length === 1);
  const hBad = await call('POST', '/api/hour-of-code-registrations', { body: hocBody(2, { childEmail: 'x', grade: 'Kelas 13', parentPhone: '123', fullName: '' }) });
  check('invalid input is rejected with field errors', hBad.status === 400 && hBad.data.fields.childEmail && hBad.data.fields.grade && hBad.data.fields.parentPhone && hBad.data.fields.fullName);
  const hBot = await call('POST', '/api/hour-of-code-registrations', { body: hocBody(3, { website_hp: 'http://spam.test' }) });
  check('honeypot field: looks like success but stores nothing', hBot.status === 201 && readJson('hour_of_code_2026.json').length === 1);
  const hMid = await call('POST', '/api/hour-of-code-registrations', { body: hocBody(4, { grade: 'Kelas 8 SMP' }) });
  const hHigh = await call('POST', '/api/hour-of-code-registrations', { body: hocBody(5, { grade: 'Kelas 11 SMA' }) });
  check('category follows the school level', hMid.data.category === 'Secondary / Middle School' && hHigh.data.category === 'High School');

  console.log('\nAdmin API');
  const anon = await call('GET', '/api/admin/growth/overview');
  check('overview without a token is refused (401)', anon.status === 401);
  const fakeToken = await call('GET', '/api/admin/growth/leads', { token: 'abc.def.ghi' });
  check('forged token is refused (403)', fakeToken.status === 403);
  const noExport = await call('GET', '/api/admin/growth/leads/export.csv');
  check('CSV export without a token is refused', noExport.status === 401);
  const hocNoToken = await call('GET', '/api/admin/growth/hour-of-code');
  check('Hour of Code list without a token is refused (401)', hocNoToken.status === 401);
  const publicFile = await call('GET', '/data/leads.json');
  check('data files are not served publicly', publicFile.status === 404);

  const login = await call('POST', '/api/auth/login', { body: { email: env.ADMIN_EMAIL, password: env.ADMIN_PASSWORD } });
  const token = login.data.token;
  check('administrator can sign in', login.status === 200 && !!token);

  const ov = await call('GET', '/api/admin/growth/overview', { token });
  check('overview counts are right', ov.status === 200 && ov.data.totalLeads === 7 && ov.data.newLeads === 7 && ov.data.totalPartnerApplications === 2 && ov.data.pendingPartnerApplications === 2, JSON.stringify(ov.data).slice(0, 200));
  const list = await call('GET', '/api/admin/growth/leads?pageSize=4&page=2', { token });
  check('lead list paginates', list.status === 200 && list.data.items.length === 3 && list.data.pages === 2 && list.data.total === 7);
  const found = await call('GET', `/api/admin/growth/leads?q=${encodeURIComponent('ortu5@')}`, { token });
  check('lead search finds by email', found.data.total === 1 && found.data.items[0].email === 'ortu5@example.com');
  const none = await call('GET', '/api/admin/growth/leads?segment=Alpha', { token });
  check('segment filter works', none.data.total === 0);

  const leadId = first.data.leadId;
  const patched = await call('PATCH', `/api/admin/growth/leads/${leadId}`, { token, body: { followUpStatus: 'Contacted', enrollmentStatus: 'Enrolled' } });
  check('follow-up and enrollment status can be updated', patched.status === 200 && patched.data.followUpStatus === 'Contacted' && patched.data.enrollmentStatus === 'Enrolled' && patched.data.leadStatus === 'Converted');
  check('the update is saved to JSON and CSV', readJson('leads.json').find((l) => l.leadId === leadId).enrollmentStatus === 'Enrolled' && fs.readFileSync(path.join(env.GROWTH_DATA_DIR, 'leads.csv'), 'utf8').includes('Enrolled'));
  const badPatch = await call('PATCH', `/api/admin/growth/leads/${leadId}`, { token, body: { followUpStatus: 'Whatever' } });
  check('invalid status value is rejected', badPatch.status === 400);
  const missing = await call('PATCH', '/api/admin/growth/leads/SPI-LEAD-1999-9999', { token, body: { followUpStatus: 'Contacted' } });
  check('unknown lead id returns 404', missing.status === 404);

  const leadCsv = await call('GET', '/api/admin/growth/leads/export.csv', { token });
  check('lead CSV export downloads as an attachment', leadCsv.status === 200 && /attachment/.test(leadCsv.res.headers.get('content-disposition')) && leadCsv.data.split(/\r?\n/).filter(Boolean).length === 8);

  const approve = await call('PATCH', `/api/admin/growth/partners/${p1.data.applicationId}`, { token, body: { approvalStatus: 'Approved', verificationStatus: 'Verified', internalNotes: 'Sudah dihubungi lewat WhatsApp.' } });
  check('approving updates approval, verification, status and notes', approve.status === 200 && approve.data.approvalStatus === 'Approved' && approve.data.applicationStatus === 'Approved' && approve.data.verificationStatus === 'Verified' && approve.data.internalNotes.includes('WhatsApp'));
  check('approving does NOT create a partner account', approve.data.accountStatus === 'Not Created');
  const reject = await call('PATCH', `/api/admin/growth/partners/${p2.data.applicationId}`, { token, body: { approvalStatus: 'Rejected' } });
  check('rejecting sets the application status to Rejected', reject.data.applicationStatus === 'Rejected');
  const reapply = await call('POST', '/api/partner-applications', { body: partner(4, { submissionId: 'second-try-submission-777' }) });
  check('a rejected applicant may apply again', reapply.status === 201);
  const filtered = await call('GET', '/api/admin/growth/partners?status=Approved', { token });
  check('partner status filter works', filtered.data.total === 1);
  const partnerCsv = await call('GET', '/api/admin/growth/partners/export.csv', { token });
  check('partner CSV export works', partnerCsv.status === 200 && partnerCsv.data.includes('SPI-PARTNER-'));

  const res = await call('GET', '/api/admin/growth/resources', { token });
  check('resource list shows six guides, each PDF and cover present on disk', res.status === 200 && res.data.resources.length === 6 && res.data.resources.every((r) => r.pdfBytes > 1000 && r.coverBytes > 100), JSON.stringify(res.data.resources?.map((r) => [r.id, r.pdfBytes])));

  const hocList = await call('GET', '/api/admin/growth/hour-of-code', { token });
  check('admin sees the Hour of Code registrations', hocList.status === 200 && hocList.data.total === 3);
  const hocCsv = await call('GET', '/api/admin/growth/hour-of-code/export.csv', { token });
  check('Hour of Code CSV export works', hocCsv.status === 200 && hocCsv.data.includes('SPI-HOC-'));

  console.log('\nRate limiting');
  let limited = 0;
  for (let i = 0; i < 15 && !limited; i += 1) {
    const r = await postLead(lead(50 + i));
    if (r.status === 429) limited = leadRequests;
  }
  check('public lead form is rate limited: the 21st request in 10 minutes gets 429', limited === 21, `first 429 at request ${limited}`);

  console.log('\nBackups');
  const backups = path.join(env.GROWTH_DATA_DIR, 'backups');
  check('a daily backup copy was made before the first change of the day', fs.existsSync(backups) && fs.readdirSync(backups).some((f) => /^leads-\d{4}-\d{2}-\d{2}\.json$/.test(f)));
  const bk = spawnSync(process.execPath, ['server/backup-data.js'], { cwd: root, env, encoding: 'utf8' });
  check('npm run backup:data copies the data files', bk.status === 0 && /leads\.json/.test(bk.stdout) && /partner_applications\.csv/.test(bk.stdout), bk.stdout + bk.stderr);
} catch (error) {
  failures.push(`unexpected error: ${error.message}`);
  console.log(error);
} finally {
  stop();
  fs.rmSync(tmp, { recursive: true, force: true });
}

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) { console.log(failures.map((f) => ` - ${f}`).join('\n')); process.exit(1); }
