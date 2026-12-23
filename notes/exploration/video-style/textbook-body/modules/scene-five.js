const { seg, eo } = kit;
kit.scene('five', {
  init(kit) { this.h = W.hist(kit, 'fiv', [['The ordinary adult is missing five.', .1]], { col: 5, seed: 9, top: 720, svg: W.bubble('fiv-b', 200, 700, 300, 130, 590, 905), html: '<div class="tag fiv-t" style="left:238px;top:726px;font-size:60px;font-style:normal;font-weight:600">“I’m fine.”</div>' }); this.e = ['fiv-b', 'fiv-t'].map(c => this.h.D.q(c)[0]); },
  render(t) { this.h.render(t, .5); this.e.forEach(e => { e.style.opacity = eo(seg(t, 3, 3.5)); }); },
});
