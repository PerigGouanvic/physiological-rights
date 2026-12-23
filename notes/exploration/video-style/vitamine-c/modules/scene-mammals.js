const { seg, eo, eio } = kit;
kit.scene('mammals', {
  init(kit) {
    const N = ['goat', 'rabbit', 'cat', 'dog', 'rat', 'squirrel'], B = N.map((n, i) => W.beast(kit, 'mam' + i, n, 110 + (i % 2) * 420, 610 + Math.floor(i / 2) * 295, 270, i + 2));
    const D = W.draw(kit, 'mammals', '<h2 class="line">Almost every mammal makes its own vitamin C.</h2>', B.map((b, i) => '<g class="mam-g">' + b.svg + '</g>').join('')); this.D = D; this.B = B.map(b => b.bind(D.root)); this.g = [...D.root.querySelectorAll('.mam-g')];
  },
  render(t, kit) { W.show(this.D.lines[0], eo(seg(t, .1, .6))); this.B.forEach((b, i) => { this.g[i].style.opacity = eo(seg(t, .5 + i * .14, 1 + i * .14)); b.set(.86 * eio(seg(t, 1.7 + i * .3, 3.7 + i * .3)), kit.start + t); }); },
});
