async function probe(label, url, opts = {}) {
  const t0 = Date.now();
  try {
    const res = await fetch(url, { ...opts, signal: AbortSignal.timeout(10000) });
    console.log(`${label}: HTTP ${res.status} in ${Date.now() - t0}ms`);
  } catch (e) {
    console.log(`${label}: FAIL in ${Date.now() - t0}ms — ${e.message}`);
  }
}

async function main() {
  await probe('example.com', 'https://example.com/');
  await probe('mermaid.ink root', 'https://mermaid.ink/');
  await probe('kroki root', 'https://kroki.io/');
  await probe('google', 'https://www.google.com/');
  process.exit(0);
}
main();
