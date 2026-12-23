const { seg, eo, eio } = kit;
kit.scene('end', {
  init(kit) { const b = this.b = W.beast(kit, 'end', 'person', 305, 1085, 410, 6); this.D = W.draw(kit, 'end', '<h2 class="line">God does not fund research.</h2><h2 class="line" style="color:var(--accent)">A right can.</h2><p class="site">physiological-rights.org</p>', W.rays(kit, 'end-y', 510, 850, 120, 600, 30, 150, 19) + W.cloud(kit, 'end-c', 510, 905, .8) + b.svg); b.bind(this.D.root); this.y = this.D.q('end-y'); this.c = this.D.q('end-c')[0]; },
  render(t, kit) { const L = this.D.lines, T = kit.start + t; W.show(L[0], eo(seg(t, .2, .7))); W.show(L[1], eo(seg(t, 2 * W.BAR, 2 * W.BAR + .6))); W.show(L[2], eo(seg(t, 6.2, 6.9))); W.shine(this.y, eo(seg(t, 2 * W.BAR, 2 * W.BAR + 2.6)), T); this.b.set(.985 * eio(seg(t, 2 * W.BAR + .6, 8.5)), T); this.c.setAttribute('transform', 'translate(' + (Math.sin(T * .45) * 12).toFixed(2) + ' 0)'); },
});
