import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { peakBac, hoursToZero } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const pk = peakBac(4, 70, 0.68), tz = hoursToZero(4, 70, 0.68, 0.015);
fs.writeFileSync(path.join(root, 'results/results.csv'), ['jurisdiction,limit_pct,hours_after_4_drinks', ...data.limits_bac.map(l => `"${l.name}",${l.limit},${Math.max(0, (pk - l.limit) / 0.015).toFixed(2)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Widmark Zero-Order Ethanol Clearance Clock', '',
  `Four standard drinks (70 kg, r=0.68) peak near **${pk.toFixed(3)}%** and take **${tz.toFixed(1)} hours** to clear at 0.015%/h.`, '',
  '## What This Calculation Cannot Say',
  '- Educational model only — never legal advice or driving clearance.', ''
].join('\n'));
console.log('Wrote widmark results');
