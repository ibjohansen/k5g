import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const indexFile = resolve('dist/index.html');
const notFoundFile = resolve('dist/404.html');

if (!existsSync(indexFile)) {
  throw new Error('Fant ikke dist/index.html. Kjor npm run build forst.');
}

copyFileSync(indexFile, notFoundFile);
console.log('Copied dist/index.html to dist/404.html for GitHub Pages SPA fallback.');
