const fs = require('fs');

function toB64Url(str) {
  return Buffer.from(str, 'utf8').toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function render(mmdPath, outPath, type = 'img') {
  const code = fs.readFileSync(mmdPath, 'utf8');
  const payload = JSON.stringify({ code, mermaid: { theme: 'default', themeVariables: { fontSize: '16px' } } });
  const url = `https://mermaid.ink/${type}/${toB64Url(payload)}`;
  const res = await fetch(url);
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`HTTP ${res.status} ${res.statusText}: ${body.slice(0, 500)}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(outPath, buf);
  console.log(`OK ${outPath} (${buf.length} bytes, ${res.headers.get('content-type')})`);
}

const [, , mmdPath, outPath, type] = process.argv;
if (!mmdPath || !outPath) {
  console.error('Usage: node render-diagrams.js <in.mmd> <out> [img|svg]');
  process.exit(1);
}
render(mmdPath, outPath, type || 'img')
  .then(() => process.exit(0))
  .catch((e) => {
    console.error('FAIL: ' + e.message);
    process.exit(1);
  });
