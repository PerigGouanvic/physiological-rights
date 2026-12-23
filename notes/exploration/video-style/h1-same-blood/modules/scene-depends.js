const { seg, eo, eio, lerp } = kit, Y = 1230, X = [270, 750];
kit.scene('depends', {
  init(kit) {
    this.T = W.tube(kit, 'dpt', 84, 250); this.D = W.draw(kit, 'depends', '', X.map((x, i) => '<g transform="translate(' + x + ' ' + Y + ') scale(.95)">' + W.door(kit, 'dpd', [2, 5][i], 0) + '</g>').join('') + W.floor(kit, Y + 34) + '<g class="dp-g">' + this.T.svg + '</g>',
      ['low', 'normal'].map((w, i) => W.lab(X[i] - 200, Y + 82, 400, w, 100, 'font-weight:600;line-height:1').replace('class="tag"', 'class="tag dp-w"')).join(''));
    this.T.bind(this.D.root); this.g = this.D.q('dp-g')[0]; this.w = this.D.q('dp-w'); W.src(kit, 'Binkley and others, 2004', 1470);
    this.s = W.say(kit, [['Whether you are found low or normal', .1, 3.9], ['“is a function of the laboratory used.”', 4.1]]);
  },
  render(t) { this.s(t); this.T.level(.7); const go = [[1.9, 2.8], [4.3, 5.2], [6.3, 7.2]], p = eio(seg(t, ...go[0])) - eio(seg(t, ...go[1])) + eio(seg(t, ...go[2])), x = lerp(X[0], X[1], p); W.at(this.g, x, Y - 212 - 46 * Math.sin(Math.PI * p) * 1, 0);
    const a = Math.max(0, 1 - p * 3.4), b = Math.max(0, (p - .7) / .3), s0 = eo(seg(t, .6, 1)); W.show(this.w[0], s0 * (.16 + .84 * a), 0); W.show(this.w[1], Math.max(seg(t, 2.8, 2.9) * .16, b), 0); this.g.style.opacity = eo(seg(t, .1, .5)); }
});
