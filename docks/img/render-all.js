const fs = require('fs');
const path = require('path');

function toB64Url(str) {
  return Buffer.from(str, 'utf8').toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function tryInk(code) {
  const payload = JSON.stringify({ code, mermaid: { theme: 'default', themeVariables: { fontSize: '16px' } } });
  const res = await fetch(`https://mermaid.ink/img/${toB64Url(payload)}`, { signal: AbortSignal.timeout(10000) });
  if (!res.ok) throw new Error(`ink ${res.status}`);
  const ct = res.headers.get('content-type') || '';
  if (!ct.startsWith('image/')) throw new Error(`ink ct ${ct}`);
  return Buffer.from(await res.arrayBuffer());
}

async function tryKroki(code) {
  const res = await fetch('https://kroki.io/mermaid/png', {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain' },
    body: code,
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`kroki ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

async function renderOne(mmdPath, outPath) {
  const code = fs.readFileSync(mmdPath, 'utf8');
  const errors = [];
  for (let round = 1; round <= 6; round++) {
    const attempts = round % 2 === 1 ? [['ink', tryInk], ['kroki', tryKroki]] : [['kroki', tryKroki], ['ink', tryInk]];
    for (const [name, fn] of attempts) {
      try {
        const buf = await fn(code);
        if (buf.length < 500) throw new Error('too small');
        fs.writeFileSync(outPath, buf);
        return `OK ${path.basename(outPath)} via ${name} round ${round} (${buf.length} bytes)`;
      } catch (e) {
        errors.push(`${name}#${round}:${e.message}`);
      }
      await sleep(1200);
    }
    await sleep(2500);
  }
  return `FAIL ${path.basename(outPath)}: ${errors.slice(-4).join(' | ')}`;
}

async function main() {
  const imgDir = 'C:/test/school/Diplom/docks/img';
  const only = process.argv[2] || '';
  let mmds = fs.readdirSync(imgDir).filter((f) => f.startsWith('fig-') && f.endsWith('.mmd')).sort();
  if (only) mmds = mmds.filter((f) => f.includes(only));
  console.log(`rendering ${mmds.length} diagrams`);
  let ok = 0;
  let fail = 0;
  const failed = [];
  for (const f of mmds) {
    const out = path.join(imgDir, f.replace(/\.mmd$/, '.jpg'));
    if (fs.existsSync(out) && fs.statSync(out).size > 1000 && !only) {
      console.log(`SKIP ${path.basename(out)}`);
      ok++;
      continue;
    }
    const result = await renderOne(path.join(imgDir, f), out);
    console.log(result);
    if (result.startsWith('OK')) ok++;
    else {
      fail++;
      failed.push(f);
    }
    await sleep(600);
  }
  console.log(`DONE ok=${ok} fail=${fail}${failed.length ? ' failed: ' + failed.join(',') : ''}`);
  process.exit(fail > 0 ? 2 : 0);
}

main();
