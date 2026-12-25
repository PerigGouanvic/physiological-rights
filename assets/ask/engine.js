// Search by meaning over the site's own passages. Everything runs in the reader's browser.
// Model: MongoDB/mdbr-leaf-ir (Apache 2.0). Runtime: onnxruntime-web (MIT).
// Index built by scripts/ask_index.py.

const DIM = 768;
const PROMPT = 'Represent this sentence for searching relevant passages: ';
const STOP = new Set(('a about an and any are as at be been but by can could did do does for from had has have how i if in into is it its ' +
  'me my no not of on or our should so than that the their them there these they this to was we were what when where which who why will with would you your').split(' '));

// name, file, size in MB
export const FILES = [
  ['model', 'model.onnx.gz', 16.4],
  ['wasm', 'ort.wasm.gz', 3.8],
  ['vectors', 'vectors.bin', 2.1],
  ['passages', 'passages.json', 2.0],
  ['vocab', 'vocab.txt', 0.2],
];

const fold = (s) => s.toLowerCase().normalize('NFD').replace(/\p{Mn}/gu, '');

export class Tokenizer { // BERT uncased WordPiece
  constructor(text) { this.ids = new Map(text.split('\n').map((w, i) => [w, i])); }
  encode(text, max = 128) {
    const out = [];
    const words = fold(text.replace(/[\u0000\ufffd]/g, '').replace(/[\p{Cc}\p{Cf}]/gu, (c) => (/\s/.test(c) ? ' ' : '')))
      .replace(/([\p{P}$+<=>^`|~]|[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff])/gu, ' $1 ').split(/\s+/).filter(Boolean);
    for (const word of words) {
      const chars = [...word], ids = [];
      let start = 0;
      while (start < chars.length && chars.length <= 100) {
        let end = chars.length, id;
        for (; end > start; end--) {
          id = this.ids.get((start ? '##' : '') + chars.slice(start, end).join(''));
          if (id !== undefined) break;
        }
        if (id === undefined) break;
        ids.push(id);
        start = end;
      }
      if (start < chars.length) out.push(this.ids.get('[UNK]'));
      else out.push(...ids);
    }
    return [this.ids.get('[CLS]'), ...out.slice(0, max - 2), this.ids.get('[SEP]')];
  }
}

const words = (s) => (fold(s).match(/[a-z0-9]+/g) || []).filter((w) => !STOP.has(w))
  .map((w) => (w.length > 3 ? w.replace(/(?<!s)s$/, '') : w));

class Words { // BM25
  constructor(texts) {
    this.n = texts.length;
    this.index = new Map();
    this.len = texts.map((t, i) => {
      const count = new Map(), list = words(t);
      for (const w of list) count.set(w, (count.get(w) || 0) + 1);
      for (const [w, f] of count) (this.index.get(w) || this.index.set(w, []).get(w)).push([i, f]);
      return list.length;
    });
    this.mean = this.len.reduce((a, b) => a + b, 0) / this.n;
  }
  score(q) {
    const s = new Float32Array(this.n);
    for (const w of new Set(words(q))) {
      const list = this.index.get(w) || [];
      const idf = Math.log(1 + (this.n - list.length + 0.5) / (list.length + 0.5));
      for (const [i, f] of list) s[i] += idf * f * 2.2 / (f + 1.2 * (0.25 + 0.75 * this.len[i] / this.mean));
    }
    return s;
  }
}

const ranks = (s) => {
  const order = Array.from(s.keys()).sort((a, b) => s[b] - s[a]), r = new Int32Array(s.length);
  order.forEach((i, k) => { r[i] = k; });
  return r;
};

export class Engine {
  // files: {model, wasm, vectors, passages, vocab} as ArrayBuffers; ort: the onnxruntime-web module
  static async create(files, ort) {
    const e = new Engine(), text = (b) => new TextDecoder().decode(b);
    ort.env.wasm.numThreads = 1;
    ort.env.wasm.wasmBinary = files.wasm;
    e.ort = ort;
    e.session = await ort.InferenceSession.create(new Uint8Array(files.model), { executionProviders: ['wasm'] });
    e.tokenizer = new Tokenizer(text(files.vocab));
    e.passages = JSON.parse(text(files.passages)).passages;
    e.vectors = new Int8Array(files.vectors);
    if (e.vectors.length !== e.passages.length * DIM) throw new Error('index out of step');
    e.words = new Words(e.passages.map((p) => `${p.t} ${p.s} ${p.x}`));
    return e;
  }

  async embed(question) {
    const ids = this.tokenizer.encode(PROMPT + question), shape = [1, ids.length];
    const t = (f) => new this.ort.Tensor('int64', BigInt64Array.from(ids, f), shape);
    const out = await this.session.run({ input_ids: t(BigInt), attention_mask: t(() => 1n), token_type_ids: t(() => 0n) });
    const v = out.sentence_embedding.data, norm = Math.hypot(...v);
    return Float32Array.from(v, (x) => x / norm);
  }

  // Nearest passages first. closeness: 0 to 1, how near the best passage is in meaning.
  async search(question, { limit = 6, perPage = 2, skip = null, mode = 'both' } = {}) {
    const q = await this.embed(question), n = this.passages.length, near = new Float32Array(n);
    for (let i = 0, k = 0; i < n; i++) {
      let s = 0;
      for (let d = 0; d < DIM; d++) s += q[d] * this.vectors[k++];
      near[i] = s / 512;
    }
    const byWord = this.words.score(question), a = ranks(near), b = ranks(byWord);
    const score = Float32Array.from(near, (_, i) => (mode !== 'words' ? 1 / (20 + a[i]) : 0) +
      (mode !== 'meaning' && byWord[i] > 0 ? (mode === 'words' ? 1 : 0.6) / (20 + b[i]) : 0));
    const order = Array.from(score.keys()).sort((x, y) => score[y] - score[x]), seen = new Map(), hits = [];
    for (const i of order) {
      const p = this.passages[i], c = seen.get(p.u) || 0;
      if (c >= perPage || (skip && skip(p))) continue;
      seen.set(p.u, c + 1);
      hits.push({ ...p, near: near[i] });
      if (hits.length === limit) break;
    }
    return { hits, closeness: near.reduce((m, x) => Math.max(m, x), -1) };
  }
}
