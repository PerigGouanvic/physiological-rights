const { seg, eo, eio } = kit;
kit.scene('one', {
  init(kit) { const [x, y] = W.P25(W.ONE); this.K = W.k25(kit, 'one', 'one', [['The blood test caught one.', .4]], '<path class="on-o" pathLength="1" d="M' + (x - 10) + ' ' + (y - 146) + 'C' + (x + 74) + ' ' + (y - 150) + ' ' + (x + 80) + ' ' + (y + 10) + ' ' + (x + 4) + ' ' + (y + 14) + 'C' + (x - 82) + ' ' + (y + 14) + ' ' + (x - 78) + ' ' + (y - 142) + ' ' + (x + 16) + ' ' + (y - 152) + '" fill="none" stroke-width="9" stroke-linecap="round" style="stroke:var(--accent)"/>'); this.o = this.K.D.q('on-o')[0]; },
  render(t) { this.K.s(t); this.K.set(i => W.LOW.includes(i) ? .22 : .92, i => 1 - .7 * eio(seg(t, 2.2, 3.2)) * (i === W.ONE ? 0 : 1) * (W.LOW.includes(i) ? .35 : 1)); W.ink(this.o, eio(seg(t, 1.2, 2.2))); }
});
