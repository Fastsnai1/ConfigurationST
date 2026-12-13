function toB64Url(str) {
  return Buffer.from(str, 'utf8').toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function ink(code, label) {
  const t0 = Date.now();
  try {
    const payload = JSON.stringify({ code, mermaid: { theme: 'default' } });
    const res = await fetch(`https://mermaid.ink/img/${toB64Url(payload)}`, { signal: AbortSignal.timeout(15000) });
    const buf = Buffer.from(await res.arrayBuffer());
    console.log(`${label}: HTTP ${res.status} ${buf.length}b in ${Date.now() - t0}ms`);
  } catch (e) {
    console.log(`${label}: FAIL in ${Date.now() - t0}ms — ${e.message}`);
  }
}

async function main() {
  await ink('graph TD;A-->B', 'minimal');
  await ink('graph TD\n  A["x"] --> B["y"]', 'cyrillic-node');
  await ink('graph TD\n  subgraph S["t"]\n    A["x"]\n  end\n  A --> B', 'subgraph');
  await ink('graph TD\n  A <--> B', 'bidir');
  await ink('graph LR\n  A["a"] --> B["b"]\n  A -.-> C["c"]', 'dotted');
  process.exit(0);
}
main();
