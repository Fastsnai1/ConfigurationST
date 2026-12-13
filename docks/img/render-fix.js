const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const imgDir = 'C:/test/school/Diplom/docks/img';
const files = ['fig-1-5', 'fig-1-7', 'fig-1-9', 'fig-2-1', 'fig-2-2', 'fig-3-1'];

let fail = 0;
for (const name of files) {
  const out = path.join(imgDir, name + '.png');
  if (fs.existsSync(out)) fs.unlinkSync(out);
  try {
    execFileSync(
      'npx.cmd',
      ['-y', '@mermaid-js/mermaid-cli@11', '-i', path.join(imgDir, name + '.mmd'), '-o', out, '-w', '1600', '-s', '2', '-b', 'white'],
      { stdio: ['ignore', 'pipe', 'pipe'], shell: true, timeout: 120000, encoding: 'utf8' }
    );
    const b = fs.readFileSync(out);
    const w = b.readUInt32BE(16);
    const h = b.readUInt32BE(20);
    const font = (16 * 468 / w).toFixed(1);
    console.log(`OK ${name}: ${w}x${h} ratio ${(w / h).toFixed(2)}, font ~${font}pt at page width`);
  } catch (e) {
    console.log(`FAIL ${name}: ${(e.stderr || e.message).toString().slice(0, 200)}`);
    fail++;
  }
}
console.log(fail ? `FAILURES: ${fail}` : 'ALL OK');
process.exit(fail ? 2 : 0);
