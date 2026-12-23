const { seg, eo, eio, lerp } = kit;
kit.scene('sort', {
  init(kit) { const c = this.c = W.crowd(kit, 'sor'), a = W.axis(kit, 'sor'); this.D = W.draw(kit, 'sort', '', a.svg + c.svg, a.html + W.lab(70, 1480, 860, 'Computed as if the shortfalls were independent.', 38)); c.bind(this.D.root); this.ax = this.D.q('sor-ax')[0]; this.n = this.D.q('sor-n'); this.z = this.D.q('tag').at(-1); this.s = W.say(kit, [['Line them up by how many they are missing.', .1]]); },
  render(t) { this.s(t); this.ax.style.opacity = eo(seg(t, 2, 2.6)); this.n.forEach((e, i) => { e.style.opacity = eo(seg(t, 2.5 + i * .12, 2.9 + i * .12)); }); W.show(this.z, eo(seg(t, 6.5, 7)));
    for (let i = 0; i < 100; i++) { const [x0, y0] = W.grid(i), [x1, y1] = W.slot[i], k = W.count[i], a = 1 + (9 - Math.floor(i / 10)) * .36 + (i % 10) * .05, p = eio(seg(t, a, a + 1.3)); this.c.set(i, lerp(x0, x1, p), lerp(y0, y1, p) - Math.sin(Math.PI * p) * 40, lerp(68, 49, p), (7 - k) / 7); } },
});
