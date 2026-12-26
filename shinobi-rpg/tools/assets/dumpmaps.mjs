import fs from 'fs'; import vm from 'vm'; import path from 'path'; const d = path.dirname(new URL(import.meta.url).pathname);
const c = vm.createContext({}); vm.runInContext(fs.readFileSync(d + '/../../www/js/maps.js', 'utf8') + ';globalThis.OUT=JSON.stringify(MAPS)', c); fs.writeFileSync(process.argv[2], c.OUT);
