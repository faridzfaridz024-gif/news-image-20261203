// news-image-20261203 entrypoint: place the finished poster in the output dir.
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? 'output';
mkdirSync(out, { recursive: true });
copyFileSync(join(root, 'entry.png'), join(out, 'entry.png'));
console.log('wrote', join(out, 'entry.png'));
