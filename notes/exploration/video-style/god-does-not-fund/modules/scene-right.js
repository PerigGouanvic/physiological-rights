const { seg, eo, eio, lerp } = kit;
kit.scene('right', {
  init(kit) { const c = this.c = W.chain(kit, 'rig', ['a right', 'magnesium', 'funding', 'evidence', 'access']); this.D = W.draw(kit, 'right', '', W.rays(kit, 'rig-y', 510, W.CY(0), 236, 520, -6, 186, 25) + '<rect class="rig-x" x="290" y="' + (W.CY(0) - 47) + '" width="440" height="94" rx="9" fill="none" stroke-width="4" stroke-dasharray="14 12" style="stroke:var(--dash)"/>' + c.svg); c.bind(this.D.root); this.y = this.D.q('rig-y'); this.x = this.D.q('rig-x')[0]; this.k = 6 * W.BAR; this.f = c.f[0];
    this.s = W.say(kit, [['Now hang the chain from something else.', .1, 4.8], ['Put the right first.', 5, this.k + 3.1], ['The right will fund the research.', this.k + 3.3, this.k + 7], ['The research will produce the evidence.', this.k + 7.2, this.k + 10.8], ['The evidence will justify the access.', this.k + 11]]); },
  render(t, kit) { this.s(t); const T = kit.start + t, k = this.k, lock = t - k, d = eio(seg(t, 5.4, k)); this.x.style.opacity = 1 - seg(t, k - .3, k); W.shine(this.y, eo(seg(t, k - .05, k + 1.2)) * (1 - .55 * seg(t, k + 3, k + 5)), T);
    const jolt = lock > 0 ? Math.sin(lock * 16) * Math.exp(-lock * 5) * 9 : 0;
    this.c.set(T, i => { const h = this.c.hang(T, i, .8 * seg(t, k + 1, k + 3)); if (!i) return [510 + (h[0] - 510), h[1] - (1 - d) * 210 + jolt, h[2], eo(seg(t, 5.2, 7))]; const a = k + (i - 1) * W.BEAT, p = eo(seg(t, a, a + .75)), q = W.PILE[i]; return [lerp(q[0], h[0], p), lerp(q[1], h[1], p) + jolt * p, lerp(q[2], h[2], p), 1]; }, eio(seg(t, k + 11.4, k + 13)));
    this.c.g[1].style.opacity = .34; [[0, k], [2, k + 3.5], [3, k + 7.4], [4, k + 11.2]].forEach(([i, a]) => { this.c.g[i].style.opacity = .34 * eo(seg(t, a, a + .5)); }); },
});
