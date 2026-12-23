const { seg, eo } = kit;
kit.scene('zero', {
  init(kit) { this.h = W.hist(kit, 'zer', [['Missing none: the body in the textbook.', .1, 4], ['One adult in several hundred thousand.', 4.2]], { col: 0, html: W.lab(75, 1215, 106, '0', 1, 'opacity:0') }); },
  render(t) { this.h.render(t); },
});
