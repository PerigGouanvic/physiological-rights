const { seg, eo } = kit;
kit.scene('ancestors', {
  init(kit) { this.s = W.sheet(kit, 'ancestors', 'mi5', { words: '<h2 class="line">or what our ancestors ate,</h2>', src: 'Milton, <i>Nutrition</i>, 1999', mid: 980, top: 500, cams: [[0, 0, 306, 600, 1.75], [.2, 1.6, 180, 700, 3.75]], marks: [['anc', 1.9, .45]], pace: 1.5 }); },
  render(t) { W.show(this.s.lines[0], eo(seg(t, .1, .6))); this.s.render(t); },
});
