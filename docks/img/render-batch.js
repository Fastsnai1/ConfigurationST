const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const imgDir = 'C:/test/school/Diplom/docks/img';
const mmds = fs.readdirSync(imgDir).filter((f) => f.startsWith('fig-') && f.endsWith('.mmd')).sort();

let ok = 0;
let fail = 0;
for (const f of mmds) {
  const out = path.join(imgDir, f.replace(/\.mmd$/, '.png'));
  if (fs.existsSync(out) && fs.statSync(out).size > 5000) {
    console.log(`SKIP ${path.basename(out)}`);
    ok++;
    continue;
  }
  try {
    execFileSync(
      'npx.cmd',
      ['-y', '@mermaid-js/mermaid-cli@11', '-i', path.join(imgDir, f), '-o', out, '-w', '1600', '-s', '2', '-b', 'white'],
      { stdio: ['ignore', 'pipe', 'pipe'], shell: true, timeout: 120000, encoding: 'utf8' }
    );
    const size = fs.existsSync(out) ? fs.statSync(out).size : 0;
    if (size > 5000) {
      console.log(`OK ${path.basename(out)} (${size} bytes)`);
      ok++;
    } else {
      console.log(`FAIL ${path.basename(out)}: empty output`);
      fail++;
    }
  } catch (e) {
    const msg = (e.stderr || e.message || '').toString().slice(0, 300);
    console.log(`FAIL ${path.basename(out)}: ${msg}`);
    fail++;
  }
}
console.log(`DONE ok=${ok} fail=${fail}`);
process.exit(fail > 0 ? 2 : 0);
