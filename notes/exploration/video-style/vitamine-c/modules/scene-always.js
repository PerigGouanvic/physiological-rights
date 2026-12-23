kit.scene('always', {
  init(kit) { this.s = W.sheet(kit, 'always', 'mi5', { words: '<h2 class="line">They eat it leaf by leaf, so it is always in their body.</h2>', src: 'Milton, <i>Nutrition</i>, 1999', mid: 1050, cams: [[0, 0, 433, 590, 3], [.2, 1.4, 433, 632, 3.75]], marks: [['cont', 1.6, .42]], pace: 1.5 }); },
  render(t) { W.show(this.s.lines[0], 1); this.s.render(t); },
});
