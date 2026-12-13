function toB64Url(str) {
  return Buffer.from(str, 'utf8').toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function ink(code, label) {
  const t0 = Date.now();
  try {
    const payload = JSON.stringify({ code, mermaid: { theme: 'default' } });
    const res = await fetch(`https://mermaid.ink/img/${toB64Url(payload)}`, { signal: AbortSignal.timeout(10000) });
    const buf = Buffer.from(await res.arrayBuffer());
    console.log(`${label}: OK ${res.status} ${buf.length}b ${Date.now() - t0}ms`);
  } catch (e) {
    console.log(`${label}: FAIL ${Date.now() - t0}ms ${e.message}`);
  }
}

async function main() {
  // subgraph title variants
  await ink('graph TD\n  subgraph S["ПРОЕКТ"]\n    A["x"]\n  end', 'sub-cyr');
  await ink('graph TD\n  subgraph S["TEST «X»"]\n    A["x"]\n  end', 'sub-guil-ascii');
  await ink('graph TD\n  subgraph S["ПРОЕКТ «КОНФИГУРАТОР»"]\n    A["x"]\n  end', 'sub-cyr-guil');

  // edges-only bisect
  await ink('graph TD\n  M <--> K\n  K <--> O', 'edges-2');
  await ink('graph TD\n  M <--> K\n  K <--> O\n  K <--> I', 'edges-3');
  await ink('graph TD\n  M <--> K\n  K <--> O\n  K <--> I\n  M <--> C\n  K <--> C\n  O <--> C', 'edges-6');
  await ink('graph TD\n  M --> CFG["Конфигуратор<br/>(веб-приложение)"]\n  CFG --> IPS["IPS<br/>(базовые трансформаторы)"]', 'cfg-edges');

  process.exit(0);
}
main();
