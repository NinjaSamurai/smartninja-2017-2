import { build } from 'esbuild';
await build({ entryPoints: ['vendor-entry.mjs'], bundle: true, minify: true, format: 'iife', target: ['chrome80'], outfile: '../www/vendor/three.bundle.js', legalComments: 'eof' });
console.log('vendor bundle written');
