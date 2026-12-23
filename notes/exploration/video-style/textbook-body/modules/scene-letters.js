const { seg, eo, eio, lerp } = kit;
kit.scene('letters', {
  init(kit) {
    const R = kit.rng(2), L = this.L = [...'HEALTHY'], x = i => 92 + i * 120; let s = ''; L.forEach((_, i) => { s += W.stroke(W.wob(R, x(i), 1060, x(i) + 98, 1060), 4.5); });
    this.D = W.draw(kit, 'letters', '', s, L.map((l, i) => '<div class="tag let-l" style="left:' + x(i) + 'px;top:905px;width:98px;text-align:center;font-size:150px;font-style:normal;font-weight:600">' + l + '</div>').join('') + W.lab(80, 1160, 860, 'the trial gives back one', 60) + W.lab(80, 1160, 860, 'the verdict: “it does not work”', 60, 'color:var(--accent)')); this.l = this.D.q('let-l'); [this.a, this.b] = this.D.q('tag').slice(-2); this.keep = [1, 5]; this.back = 3;
    this.s = W.say(kit, [['Picture the seven as the letters of a word.', .1, 3.6], ['Five are missing.', 3.8, 6.4], ['Give back just one.', 6.6, 9.8], ['The word still cannot be read.', 10]]);
  },
  render(t) { this.s(t); let n = 0; this.l.forEach((e, i) => { const k = this.keep.includes(i), a = 3.9 + (k ? 0 : n++) * .25, g = k ? 0 : eio(seg(t, a, a + .6)), r = i === this.back ? eio(seg(t, 7, 7.8)) : 0, o = Math.max(1 - g, r); e.style.opacity = eo(seg(t, .5 + i * .12, .9 + i * .12)) * o; e.style.transform = 'translateY(' + (r > 0 ? lerp(-190, 0, r) : 130 * g).toFixed(1) + 'px)'; e.style.color = r > 0 ? 'var(--second)' : 'var(--main)'; }); W.show(this.a, eo(seg(t, 7.2, 7.7)) * (1 - seg(t, 9.6, 9.9))); W.show(this.b, eo(seg(t, 11, 11.5))); },
});
