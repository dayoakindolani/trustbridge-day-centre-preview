import { cpSync, mkdirSync } from 'node:fs';
mkdirSync('dist', { recursive: true });
for (const entry of ['index.html', 'assets', 'our-services', 'robots.txt']) {
  cpSync(entry, `dist/${entry}`, { recursive: true });
}
console.log('Built standalone review into dist/. No deployment performed.');
