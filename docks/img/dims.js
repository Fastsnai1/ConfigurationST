const fs = require('fs');
const path = require('path');
const imgDir = 'C:/test/school/Diplom/docks/img';
for (const f of fs.readdirSync(imgDir).filter((x) => x.startsWith('fig-') && x.endsWith('.png')).sort()) {
  const b = fs.readFileSync(path.join(imgDir, f));
  const w = b.readUInt32BE(16);
  const h = b.readUInt32BE(20);
  console.log(`${f}: ${w}x${h} (ratio ${(w / h).toFixed(2)}) ${b.length} bytes`);
}
