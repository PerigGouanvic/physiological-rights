const { seg, eo, eio } = kit, Q = ['which ones?', 'how much?', 'any missing?'];
kit.scene('ask', {
  init(kit) { const n = this.n = W.note(kit, 'as', 90, 700), L = W.wide(W.TRIED[2], n.S), b = n.by(2); this.D = W.draw(kit, 'ask', '', '<g transform="rotate(-2 370 1080)">' + n.svg + '<ellipse class="as-o" pathLength="1" cx="' + (n.x + 60 + L / 2) + '" cy="' + (b - 26) + '" rx="' + (L / 2 + 62) + '" ry="78" fill="none" stroke-width="9" stroke-linecap="round" style="stroke:var(--second)"/></g>' + Q.map((q, i) => W.ital(q, 676, 1090 + i * 100, 62, 'class="as-q"', 'accent')).join('')); n.bind(this.D.root); this.o = this.D.q('as-o')[0]; this.q = this.D.q('as-q');
    this.s = W.say(kit, [['Next time someone tells you they have tried everything,', .1, 4], ['ask which vitamins, and whether anyone checked what was missing.', 4.2]]); },
  render(t) { this.s(t); W.TRIED.forEach((_, i) => { this.n.write(i, 1); this.n.strike(i, i === 2 ? 1 - eio(seg(t, 4.4, 5.1)) : 1); }); W.ink(this.o, eio(seg(t, 5, 5.7))); this.q.forEach((e, i) => { e.style.opacity = eo(seg(t, 5.7 + i * .55, 6.1 + i * .55)); }); }
});
