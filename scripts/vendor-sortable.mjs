/* Copies Sortable from node_modules into vendor/ so the page can load it with a
   plain <script src> — no CDN, and no bundler needed. Runs on postinstall and build. */
import { copyFile, mkdir, readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const source = join(root, 'node_modules', 'sortablejs', 'Sortable.min.js');
const destDir = join(root, 'vendor');
const dest = join(destDir, 'sortable.min.js');

let pkg;
try {
  pkg = JSON.parse(await readFile(join(root, 'node_modules', 'sortablejs', 'package.json'), 'utf8'));
} catch {
  console.error('sortablejs is not installed — run `pnpm install` first.');
  process.exit(1);
}

await mkdir(destDir, { recursive: true });
await copyFile(source, dest);

const { size } = await stat(dest);
console.log(`vendored sortablejs ${pkg.version} → vendor/sortable.min.js (${(size / 1024).toFixed(1)} KB)`);
