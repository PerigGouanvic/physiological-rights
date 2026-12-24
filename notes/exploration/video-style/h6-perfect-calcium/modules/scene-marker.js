const { seg, eo, eio, lerp } = kit;
kit.scene('marker', {
  init(kit) { const b = this.b = W.bone(kit, 'mab'); this.D = W.draw(kit, 'marker', '', '<g transform="translate(760 1050) scale(.8)">' + b.svg + '</g>', W.CA('mas', 80, 860, 480, 'Blood test', 130, 52) + '<svg viewBox="0 0 1080 1920"><g class="ma-l">' + W.lens('ma-z') + '</g></svg>'); this.D.q('mas-v')[0].style.right = '104px'; this.D.q('mas-r')[0].children[1].style.fontSize = '34px'; b.bind(this.D.root); b.set(1); this.l = this.D.q('ma-l')[0]; W.src(kit, 'Rana and others, 2022', 1480);
    this.s = W.say(kit, [['This test “cannot be interpreted as a marker”', .1, 4.4], ['of how much calcium you have.', 4.6]]); },
  render(t) { this.s(t); const a = eio(seg(t, .4, 1.4)), p = eio(seg(t, 4.4, 5.6)); W.at(this.l, lerp(lerp(200, 380, a), 760, p) + 8 * Math.sin(t), lerp(lerp(1300, 1032, a), 1050, p) + 60 * Math.sin((t - 5.6) * 1.1) * seg(t, 5.6, 6.4), 0, 1); this.l.style.opacity = eo(seg(t, .3, .7)); }
});
