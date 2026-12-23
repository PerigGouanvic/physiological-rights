const { seg, eo } = kit;
W.slipK = (id, y) => W.slip(id, 80, y, 840, 'Blood test', [['Sodium', '140', 'mmol/L'], ['Potassium', '4.2', 'mmol/L']], 128, 68);
kit.scene('normal', {
  init(kit) { this.D = W.draw(kit, 'normal', '', '', W.slipK('nr', 720) + '<svg viewBox="0 0 1080 1920">' + W.stamp('nr-n', 'NORMAL', 470, 100) + '</svg>'); this.r = this.D.q('nr-r'); this.n = this.D.q('nr-n')[0]; this.s = W.say(kit, [['Potassium, 4.2.', .1, 2.4], ['The report says normal.', 2.6]]); },
  render(t) { this.s(t); this.r.forEach((e, i) => W.show(e, eo(seg(t, .2 + i * .35, .7 + i * .35)))); W.thud(this.n, 640, 1190, seg(t, 2.6, 2.9)); }
});
