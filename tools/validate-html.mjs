// Runs html-validate on every page the build generated (listed in tools/generated-files.json).
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const pages = JSON.parse(readFileSync(join(ROOT, 'tools/generated-files.json'), 'utf8')).filter((f) => f.endsWith('.html'));
const bin = join(ROOT, 'node_modules/.bin', process.platform === 'win32' ? 'html-validate.cmd' : 'html-validate');
const r = spawnSync(bin, pages, { cwd: ROOT, stdio: 'inherit', shell: process.platform === 'win32' });
process.exit(r.status ?? 1);
