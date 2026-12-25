// Loads the search engine once, off the main thread, then answers questions.
import * as ort from './ort.js';
import { Engine, FILES } from './engine.js';

const version = new URL(self.location).search;
let engine = null;

async function load() {
  const total = FILES.reduce((n, f) => n + f[2], 0);
  let got = 0, shown = -1;
  const buffers = {};
  await Promise.all(FILES.map(async ([name, file]) => {
    const own = name === 'vectors' || name === 'passages' ? version : '';
    const res = await fetch(new URL(file + own, import.meta.url));
    if (!res.ok) throw new Error(`${file}: ${res.status}`);
    const parts = [], reader = res.body.getReader();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      parts.push(value);
      got += value.length;
      const percent = Math.min(99, Math.floor(got / total / 1e4));
      if (percent > shown) { shown = percent; postMessage({ percent }); }
    }
    let blob = new Blob(parts);
    const [a, b] = new Uint8Array(await blob.slice(0, 2).arrayBuffer());
    if (a === 0x1f && b === 0x8b) blob = await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).blob();
    buffers[name] = await blob.arrayBuffer();
  }));
  postMessage({ percent: 100 });
  return Engine.create(buffers, ort);
}

onmessage = async ({ data }) => {
  try {
    engine = engine || load();
    const found = await (await engine).search(data.question);
    postMessage({ id: data.id, ...found });
  } catch (e) {
    engine = null;
    postMessage({ id: data.id, error: String(e) });
  }
};
