// node enc.mjs <outDir> <mode etc1s|uastc|auto> files...   PNG/WEBP (decoded by python to .raw: u32 w,u32 h,rgba) -> ktx2
import fs from 'fs'; import path from 'path';
const { encodeToKTX2 } = await import(process.env.KTX_ENC || '/home/user/ext/ktx/node_modules/ktx2-encoder/dist/node/index.js');
const [,, out, mode, ...files] = process.argv;
for (const f of files) {
  const b = fs.readFileSync(f), w = b.readUInt32LE(0), h = b.readUInt32LE(4), data = new Uint8Array(b.subarray(8)); const nrm = /_n\.raw$/.test(f); const t = Date.now();
  const u = mode === 'uastc' || (mode === 'auto' && nrm);
  const k = await encodeToKTX2(new Uint8Array([1]), { imageDecoder: async () => ({ width: w, height: h, data }), isUASTC: u, isKTX2File: true, isPerceptual: !nrm, isSetKTX2SRGBTransferFunc: false, generateMipmap: true, qualityLevel: 230, compressionLevel: 2, needSupercompression: true, enableRDO: u, rdoQualityLevel: nrm ? 1.5 : 1.2, uastcLDRQualityLevel: 1 });
  fs.writeFileSync(path.join(out, path.basename(f, '.raw') + '.ktx2'), k); console.log(path.basename(f), u ? 'uastc' : 'etc1s', (k.length / 1024 | 0) + 'K', Date.now() - t + 'ms');
}
