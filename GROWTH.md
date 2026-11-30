# SPI Growth Platform: Free Resources and Freelance Marketing Partner

Two systems inside the existing website, sharing the existing Express server (`server/`) and admin login.

| System | Public route | Stores to |
| --- | --- | --- |
| Free Resources (lead magnet) | `/free-resources` | `data/leads.json` + `data/leads.csv` |
| Freelance Marketing Partner | `/careers/freelance-marketing-partner` | `data/partner_applications.json` + `data/partner_applications.csv` |
| Admin (SPI Growth Management) | `/admin/growth`, `/admin/leads`, `/admin/partners`, `/admin/resources` | reads the files above |

## Start it

```bash
npm install
npm run dev          # frontend on :3000 and API on :3001
```

The features are on in development. A static host (the current Vercel deployment) has no API, so in a production
build they stay hidden unless `VITE_GROWTH_ENABLED=true` is set at build time. Do not set it until the persistence
points under "Before public deployment" are settled.

## Admin access

Admin accounts live in the existing SQLite `users` table (`role = 'admin'`), with bcrypt hashes and 24 hour tokens.

```bash
ADMIN_EMAIL=you@example.com ADMIN_PASSWORD='at least 12 characters' npm run admin:create
```

Then open `/admin` and sign in. The same command resets the password. Set `JWT_SECRET` in `.env` (see `.env.example`).
All `/api/admin/growth/*` routes require an admin token. Tokens travel in the `Authorization` header, not in cookies,
so cross-site request forgery does not apply. Login is throttled and the admin API is rate limited.

## Data files

`data/` is outside `public/`, gitignored, and never served. JSON is the source of truth; the CSV is rebuilt from it
after every change. Writes are queued per file and replace the file atomically, ids never repeat, and a damaged JSON
file stops writes instead of being overwritten. Strings that start with `= + - @` are prefixed with `'` in the CSV so a
spreadsheet cannot run them as formulas. Override the folder with `GROWTH_DATA_DIR`.

Lead ids: `SPI-LEAD-2026-0001`. Application ids: `SPI-PARTNER-2026-0001`.

**Backups:** the first change each day copies the JSON file to `data/backups/`. `npm run backup:data` copies every file.
**Corrections and deletions:** edit the JSON file while the server is stopped, then start it again (the CSV is rebuilt on
the next write), and keep a copy from `data/backups/` first.

## Replace the placeholder PDFs

Copy the official PDF over the file in `public/resources/pdfs/` using the **same filename** (for example
`scratch-guide.pdf`). No code change or restart. Titles, filenames and categories live in `src/data/resources.json`.
`npm run resources:generate` recreates placeholders and covers, and never overwrites an existing PDF without `--force`.

## WhatsApp confirmation number

Partner confirmations use `SPI_CONFIG.PARTNER_WHATSAPP_NUMBER` (`src/constants/config.ts`), which defaults to SPI's
verified number. Set `VITE_PARTNER_WHATSAPP_NUMBER` to use another one. If it is empty or invalid, the confirmation
screen shows an explanation instead of a broken link.

## Partner approval workflow

1. Applicant submits the form (status `Pending Confirmation`) and confirms through WhatsApp.
2. Admin opens `/admin/partners`, contacts the applicant, sets status and verification, and adds internal notes.
3. Management decides: **Approve** or **Reject**. Approval does not create an account and does not promise commission.
4. Accounts are created manually by an administrator (`accountStatus` stays `Not Created`). The partner portal
   (`/partner/dashboard`) is not built.

## Tests

```bash
npm run test:growth   # starts the server on a throwaway database and data folder; 57 checks
npm run lint && npm run check:i18n && npm run build
```

## Needs management approval before going public

- The partner Terms and Conditions are **Draft 1.0**. No commission amount, percentage, schedule, minimum payout, refund
  rule, attribution rule or tax treatment is stated anywhere; finance must decide these.
- Review against Indonesian personal data protection rules (UU PDP): privacy notices, retention, correction and deletion.
- Real PDF guides to replace the placeholders.

## Before public deployment

Local files are not safe on an ephemeral or serverless host (Vercel keeps no files between requests). Before enabling
these features publicly: choose persistent storage and backups, run the API on a host with HTTPS, set `CORS_ORIGINS` and
`JWT_SECRET`, and review concurrent-write needs (the file queue serialises writes in one process only).

## Not implemented

Partner portal and dashboard, automatic account provisioning, email or WhatsApp sending from the server, Chinese
translations of the new page text (nav labels and SEO are trilingual; page copy is Indonesian/English), sitemap entries
for the two new pages (add them when the features go live).
