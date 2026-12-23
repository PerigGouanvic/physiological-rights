const { seg, eo, eio, lerp } = kit;
kit.scene('slip', {
  init(kit) {
    const A = this.A = W.tube(kit, 'sl-t', 120, 420); this.D = W.draw(kit, 'slip', '', '<g class="sl-g">' + A.svg + '</g>' + W.floor(kit, 1395), W.slip('sl-s', 80, 700, 560, 'Blood test', [['Sodium', '140'], ['Potassium', '4.2']]));
    A.bind(this.D.root); this.g = this.D.q('sl-g')[0]; this.v = this.D.q('sl-s-r'); this.s = W.say(kit, [['One line per idea.', .2, 3.8], ['The next one takes its place.', 4]]);
  },
  render(t) { this.s(t); W.at(this.g, 820, 960); this.A.level(lerp(.9, .15, eio(seg(t, 1, 6)))); this.v.forEach((e, i) => W.show(e, eo(seg(t, .5 + i * .5, 1 + i * .5)))); }
});
