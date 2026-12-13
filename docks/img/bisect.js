const fs = require('fs');

function toB64Url(str) {
  return Buffer.from(str, 'utf8').toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function ink(code, label) {
  const t0 = Date.now();
  try {
    const payload = JSON.stringify({ code, mermaid: { theme: 'default' } });
    const res = await fetch(`https://mermaid.ink/img/${toB64Url(payload)}`, { signal: AbortSignal.timeout(12000) });
    const buf = Buffer.from(await res.arrayBuffer());
    console.log(`${label}: HTTP ${res.status} ${buf.length}b in ${Date.now() - t0}ms`);
    return res.ok;
  } catch (e) {
    console.log(`${label}: FAIL in ${Date.now() - t0}ms — ${e.message}`);
    return false;
  }
}

async function main() {
  const full = fs.readFileSync('C:/test/school/Diplom/docks/img/fig-1-2.mmd', 'utf8');
  const lines = full.split(/\r?\n/);

  // 1) subgraph block only (lines until 'end')
  const endIdx = lines.findIndex((l) => l.trim() === 'end');
  const subOnly = lines.slice(0, endIdx + 1).join('\n');
  await ink(subOnly, 'subgraph-only');

  // 2) edges only (after 'end')
  const edgesOnly = 'graph TD\n' + lines.slice(endIdx + 1).filter((l) => l.trim()).join('\n');
  await ink(edgesOnly, 'edges-only');

  // 3) single label with em-dash
  await ink('graph TD\n  A["IPS — конструкторская система"] --> B["x"]', 'emdash-label');

  // 4) single label with parens
  await ink('graph TD\n  A["Менеджеры по продажам<br/>(основной заказчик)"] --> B["x"]', 'parens-label');

  // 5) subgraph with cyrillic + guillemets title
  await ink('graph TD\n  subgraph PROJ["ПРОЕКТ «КОНФИГУРАТОР»"]\n    A["x"]\n  end', 'cyr-subgraph-title');

  process.exit(0);
}
main();
