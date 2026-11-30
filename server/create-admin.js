// Creates an administrator, or resets that administrator's password and makes sure the role is admin.
//
//   ADMIN_EMAIL=you@example.com ADMIN_PASSWORD='a long passphrase' npm run admin:create
//
// The password is read from the environment (or .env), never from the command line history or the source code,
// and is stored only as a bcrypt hash. It must be at least 12 characters.
import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { get, run } from './db.js';

const email = String(process.env.ADMIN_EMAIL || '').trim().toLowerCase();
const password = String(process.env.ADMIN_PASSWORD || '');

if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error('Set ADMIN_EMAIL to a valid email address.');
  process.exit(1);
}
if (password.length < 12) {
  console.error('Set ADMIN_PASSWORD to at least 12 characters.');
  process.exit(1);
}

// db.js creates its tables asynchronously on first open; give it a moment.
await new Promise((resolve) => setTimeout(resolve, 800));

const hash = await bcrypt.hash(password, 12);
const existing = await get('SELECT id FROM users WHERE email = ?', [email]);
if (existing) {
  await run("UPDATE users SET password_hash = ?, role = 'admin' WHERE id = ?", [hash, existing.id]);
  console.log(`Updated administrator ${email}.`);
} else {
  await run("INSERT INTO users (email, password_hash, role) VALUES (?, ?, 'admin')", [email, hash]);
  console.log(`Created administrator ${email}.`);
}
process.exit(0);
