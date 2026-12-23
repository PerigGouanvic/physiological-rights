const { seg, eo, ei, lerp } = kit;
kit.scene('normal', {
  init(kit) { const P = this.P = W.scene(kit, 'normal', '<h2 class="line">You can be profoundly deficient and still test normal.</h2>'); this.n = W.names(P);
    this.s = P.tag('NORMAL', '', 'left:330px;top:1316px;font-size:84px;font-style:normal;font-weight:600;letter-spacing:9px;color:var(--accent);padding:14px 28px 22px 37px;border:6px solid var(--accent);outline:2px solid var(--accent);outline-offset:-16px'); },
  render(t, kit) { const P = this.P, p = ei(seg(t, 1.9, 2.15)); P.set({ T: kit.start + t, level: .17, high: 1 }); W.show(P.lines[0], eo(seg(t, .05, .5))); this.n.forEach(n => W.nameAt(n, P, .17));
    this.s.style.opacity = seg(t, 1.9, 2.05); this.s.style.transform = 'rotate(-6deg) scale(' + lerp(1.5, 1, p).toFixed(3) + ')'; },
});
