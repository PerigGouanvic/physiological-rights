kit.scene('times', {
  init(kit) { this.s = W.sheet(kit, 'times', 'ch2', { words: '<h2 class="line">Our recommended intake is 75 to 90 milligrams.</h2>', src: 'Pauling, cited in <i>Science</i>, 1973', mid: 1040, top: 590, cams: [[0, 0, 286, 400, 1.75], [.3, 1.7, 136, 470, 5.2], [5.3, 1.3, 136, 500, 5.2]], marks: [['paul', 2], ['times', 4.7, .45]] }); },
  render(t) { W.show(this.s.lines[0], 1); this.s.render(t); },
});
