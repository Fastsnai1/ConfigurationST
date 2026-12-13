const fs = require('fs');

function toB64Url(str) {
  return Buffer.from(str, 'utf8').toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function toB64(str) {
  return Buffer.from(str, 'utf8').toString('base64');
}

async function probe(label, url) {
  try {
    const res = await fetch(url);
    console.log(`${label}: HTTP ${res.status} ${res.statusText} (${res.headers.get('content-type') || ''})`);
    if (res.status >= 400 && res.status < 500) {
      const t = await res.text();
      console.log('   body: ' + t.slice(0, 200).replace(/\n/g, ' '));
    }
    return res.status;
  } catch (e) {
    console.log(`${label}: ERROR ${e.message}`);
    return 0;
  }
}

async function main() {
  const code = fs.readFileSync(process.argv[2], 'utf8');
  const json = JSON.stringify({ code, mermaid: { theme: 'default' } });

  await probe('root', 'https://mermaid.ink/');
  await probe('img raw b64', `https://mermaid.ink/img/${toB64(code)}`);
  await probe('img raw b64url', `https://mermaid.ink/img/${toB64Url(code)}`);
  await probe('img json b64url', `https://mermaid.ink/img/${toB64Url(json)}`);
  await probe('svg json b64url', `https://mermaid.ink/svg/${toB64Url(json)}`);
}

main();
