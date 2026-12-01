// Validates site/schemes.json the same way the app does before using it.
const fs = require('fs');
const j = JSON.parse(fs.readFileSync(process.argv[2] || 'site/schemes.json', 'utf8'));
const d = x => typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x);
const ok = j && d(j.updated) && j.fee && d(j.fee.to) && j.ltv && d(j.ltv.to) && j.ghb && d(j.ghb.to) && Array.isArray(j.ghb.r) && j.ghb.r.length === 5 && j.ghb.r.every(x => typeof x === 'number' && x > 0 && x < 20)
  && (j.extra || []).every(x => typeof x.t === 'string' && (!x.src || /^https:\/\//.test(x.src)));
if (!ok) { console.error('schemes.json is not valid'); process.exit(1); }
console.log('schemes.json ok, updated', j.updated);
