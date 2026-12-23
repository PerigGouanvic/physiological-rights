const { seg, eo } = kit;
kit.scene('one', {
  init(kit) { const P = this.P = W.scene(kit, 'one', '<h2 class="line">Less than 1% of your magnesium is in the blood.</h2>'); this.n = W.names(P); this.b = P.tag('blood', '', 'right:284px;top:1360px');
    this.big = P.tag('99%', 'chip', 'left:435px;top:838px;font-size:190px;font-style:normal;font-weight:600;padding:4px 44px 24px'); this.small = P.tag('less than 1%', '', 'right:284px;top:1350px;font-size:76px;font-weight:600;color:var(--accent)'); },
  render(t, kit) { const P = this.P, a = 1 - seg(t, .3, .7), p = eo(seg(t, .8, 1.3)), q = eo(seg(t, 1.6, 2.1)); P.set({ T: kit.start + t }); W.show(P.lines[0], eo(seg(t, .05, .5)));
    this.n.forEach(n => W.nameAt(n, P, 1, a)); this.b.style.opacity = a; this.big.style.opacity = p; this.big.style.transform = 'translateX(-50%) translateY(' + ((1 - p) * 20).toFixed(1) + 'px)'; W.show(this.small, q); },
});
