const fs = require('fs');
const path = require('path');

const docks = 'C:/test/school/Diplom/docks';
const imgDir = path.join(docks, 'img');
const files = ['Глава 1.md', 'Глава 2.md', 'Глава 3.md'];

const re = /\*\*Рисунок (\d+\.\d+)[^*]*\*\*\s*```mermaid\s*\n([\s\S]*?)```/g;

let total = 0;
for (const f of files) {
  const text = fs.readFileSync(path.join(docks, f), 'utf8');
  let m;
  while ((m = re.exec(text)) !== null) {
    const num = m[1];
    const code = m[2].trim() + '\n';
    const out = path.join(imgDir, `fig-${num.replace('.', '-')}.mmd`);
    fs.writeFileSync(out, code, 'utf8');
    console.log(`extracted ${num} -> ${path.basename(out)} (${code.length} chars)`);
    total++;
  }
}
console.log(`TOTAL: ${total}`);
