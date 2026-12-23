const { seg, eo, eio } = kit, Y = 1050;
kit.scene('slips', {
  init(kit) {
    const box = (id, x, n, v) => '<div style="position:absolute;left:' + (x - 230) + 'px;top:' + (Y + 6) + 'px;width:460px;height:270px;overflow:hidden"><div class="' + id + '-m">' + W.slip(id, 25, 16, 400, 'Laboratory ' + n, [['Vitamin D', v]]) + '</div></div>' + W.lab(x - 230, Y + 278, 460, 'ng/mL, mean of the ten', 42).replace('class="tag"', 'class="tag ' + id + '-u"');
    this.D = W.draw(kit, 'slips', '', [[270, 2], [750, 5]].map(([x, n]) => '<g transform="translate(' + x + ' ' + Y + ') scale(.85)">' + W.door(kit, 'sld', n, 1) + '</g>').join('') + W.stroke(W.wob(kit.rng(4), 50, Y, 970, Y), 4.5), box('sla', 270, 2, '17.1') + box('slb', 750, 5, '35.6'));
    this.f = this.D.q('sld-f'); this.m = ['sla-m', 'slb-m', 'sla-u', 'slb-u'].map(c => this.D.q(c)[0]); W.src(kit, 'Binkley and others, 2004', 1450);
    this.s = W.say(kit, [['Vitamin D, says one laboratory: 17 on average.', .1, 4.6], ['Says another: 36.', 4.8]]);
  },
  render(t) { this.s(t); [.5, 4.9].forEach((a, i) => { W.ajar(this.f[i], eio(seg(t, a, a + .7))); this.m[i].style.transform = 'translateY(' + (-270 * (1 - eio(seg(t, a + .5, a + 1.5)))).toFixed(1) + 'px)'; W.show(this.m[i + 2], eo(seg(t, a + 1.6, a + 2)), 8); }); }
});
