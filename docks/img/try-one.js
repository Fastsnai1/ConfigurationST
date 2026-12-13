const fs = require('fs');

function toB64Url(str) {
  return Buffer.from(str, 'utf8').toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function main() {
  const code = fs.readFileSync(process.argv[2], 'utf8');
  const payload = JSON.stringify({ code, mermaid: { theme: 'default', themeVariables: { fontSize: '16px' } } });

  let t0 = Date.now();
  try {
    const res = await fetch(`https://mermaid.ink/img/${toB64Url(payload)}`, { signal: AbortSignal.timeout(90000) });
    const buf = Buffer.from(await res.arrayBuffer());
    console.log(`ink: HTTP ${res.status} ${res.headers.get('content-type')} ${buf.length} bytes in ${Date.now() - t0}ms`);
    if (res.ok && buf.length > 500) fs.writeFileSync(process.argv[3], buf);
  } catch (e) {
    console.log(`ink: FAIL in ${Date.now() - t0}ms — ${e.message}`);
  }

  t0 = Date.now();
  try {
    const res = await fetch('https://kroki.io/mermaid/png', {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: code,
      signal: AbortSignal.timeout(90000),
    });
    const buf = Buffer.from(await res.arrayBuffer());
    console.log(`kroki: HTTP ${res.status} ${buf.length} bytes in ${Date.now() - t0}ms`);
    if (res.ok && buf.length > 500 && !fs.existsSync(process.argv[3])) fs.writeFileSync(process.argv[3], buf);
  } catch (e) {
    console.log(`kroki: FAIL in ${Date.now() - t0}ms — ${e.message}`);
  }
  process.exit(0);
}
main();
