/* تشغيل توسيع خريطة المكان على data.json الحالي.
   المنطق نفسه في place-map.mjs، وبيتطبّق أوتوماتيك في آخر refresh.mjs. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { applyPlaceMap } from './place-map.mjs';

const HERE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = path.join(HERE, 'data.json');
const d = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const r = applyPlaceMap(d);
fs.writeFileSync(FILE, JSON.stringify(d));
console.log(JSON.stringify(r, null, 1));
