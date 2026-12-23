const { seg, eo } = kit;
kit.scene('tree', {
  init(kit) { this.s = W.sheet(kit, 'tree', 'ch1', { words: '<h2 class="line">Monkeys, apes, and humans lost that ability.</h2>', src: 'Chatterjee, <i>Science</i>, 1973', mid: 1040, top: 590,
    cams: [[0, 0, 180, 130, 2.6], [2.6, 1.7, 178, 88, 2.85], [6.6, 2, 92, 582, 3.6], [9.6, 1.8, 62, 505, 7.6]], marks: [['title', .7], ['liver', 4], ['lost', 4.8, .42], ['tliv', 8.7], ['tmam', 9], ['tinc', 11.95, .45], ['tprim', 12.35, .45]] }); },
  render(t) { W.show(this.s.lines[0], eo(seg(t, .1, .6))); this.s.render(t); },
});
