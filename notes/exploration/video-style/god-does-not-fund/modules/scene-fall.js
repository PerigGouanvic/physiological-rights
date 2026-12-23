const { seg, eo, eio, lerp } = kit;
kit.scene('fall', {
  init(kit) { const c = this.c = W.chain(kit, 'fal', ['a market', ['a molecule', 'magnesium'], 'funding', 'evidence', 'access']); this.D = W.draw(kit, 'fall', '', '<rect class="fal-x" x="290" y="' + (W.CY(0) - 47) + '" width="440" height="94" rx="9" fill="none" stroke-width="4" stroke-dasharray="14 12" style="stroke:var(--dash)"/>' + c.svg); c.bind(this.D.root); this.x = this.D.q('fal-x')[0]; this.t1 = c.t(1); this.t2 = c.t(1, 'b'); this.s = W.say(kit, [['The mechanism is respectable. It works.', .1, 6.4], ['Now take magnesium.', 6.8, 11.2], ['Your body runs on it.', 11.4, 15.4], ['Nobody owns it.', 15.6]]); },
  render(t, kit) { this.s(t); const T = kit.start + t, m = eio(seg(t, 7.2, 8)), v = eio(seg(t, 16.4, 17.6)); this.t1.style.opacity = 1 - m; this.t2.style.opacity = m; this.c.g[1].style.opacity = .34 * m; this.x.style.opacity = v;
    const at = i => { const h = this.c.hang(T, i, .8); if (!i) return [h[0], h[1], h[2], 1 - v]; const a = 17.6 + (5 - Math.min(i, 5)) * .05, q = W.PILE[i], d = q[1] - h[1], dur = Math.sqrt(Math.abs(d) / 1500), k = seg(t, a, a + dur), g = k * k, b = k >= 1 ? Math.abs(Math.sin((t - a - dur) * 15)) * Math.exp(-(t - a - dur) * 6) * 16 : 0; return [lerp(h[0], q[0], g), lerp(h[1], q[1], g) - b, lerp(h[2], q[2], g), 1]; };
    this.c.set(T, at, 1 - eio(seg(t, 17.5, 18.1))); },
});
