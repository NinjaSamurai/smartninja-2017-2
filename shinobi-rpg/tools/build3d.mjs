// bundles src3d/ into one classic script: node tools/build3d.mjs [--dev]
import { build } from 'esbuild'; import { fileURLToPath } from 'url'; import path from 'path'; import fs from 'fs';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), out = path.join(root, 'www/js/r3d.js');
await build({ entryPoints: [path.join(root, 'src3d/main.js')], bundle: true, format: 'iife', outfile: out, minify: !process.argv.includes('--dev'), target: 'es2020', nodePaths: [path.join(root, 'tools/node_modules')], logLevel: 'error', define: { 'import.meta.url': 'document.baseURI' } });
console.log('r3d.js', (fs.statSync(out).size / 1024 | 0) + ' KB');
