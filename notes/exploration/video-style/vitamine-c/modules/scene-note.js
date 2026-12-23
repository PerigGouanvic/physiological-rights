const { seg, eo } = kit;
kit.scene('note', {
  init(kit) { this.s = W.sheet(kit, 'note', 'ch2', { words: '<h2 class="line">An animal our size makes grams of it every day.</h2>', src: 'Chatterjee, <i>Science</i>, 1973', mid: 1050,
    cams: [[0, 0, 286, 300, 1.75], [1.1, 1.8, 489, 92, 5.6], [6.6, 1.6, 489, 150, 5.6]], marks: [['calc', 2.6], ['mam', 4.5, .42], ['hyp', 8.1]] }); },
  render(t) { W.show(this.s.lines[0], eo(seg(t, .1, .6))); this.s.render(t); },
});
