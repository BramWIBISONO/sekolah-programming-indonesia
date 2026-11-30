// Copies the leads and partner application files to data/backups/<timestamp>/.   npm run backup:data
import { backupAll } from './growth/store.js';

const { copied, folder } = backupAll();
if (!folder || copied.length === 0) console.log('Nothing to back up yet: no files in data/.');
else console.log(`Backed up ${copied.join(', ')} to ${folder}`);
