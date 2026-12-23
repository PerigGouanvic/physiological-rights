kit.scene('ironb', {
  init(kit) { this.s = W.sheet(kit, 'ironb', 'va', { words: '<h2 class="line">Fatigue fell by 48% with iron, by 29% with a placebo.</h2>', src: 'Vaucher and others, <i>CMAJ</i>, 2012', mid: 1040, top: 600, cams: [[0, 0, 339, 300, 3.6], [.2, 1.4, 339, 290, 4.4]], marks: [['res', 1.4, .42]], pace: 1.3 }); this.y = W.say(kit, []); },
  render(t) { this.s.lines.forEach((e, i) => W.show(e, kit.eo(kit.seg(t, .05 + i * 1.6, .55 + i * 1.6)))); this.s.render(t); this.y(t); },
});
