const { seg, eo, eio } = kit;
kit.scene('lost', {
  init(kit) {
    const N = [['monkey', 70, 770, 310], ['gorilla', 400, 740, 350], ['person', 615, 610, 490]], B = N.map(([n, x, y, s], i) => W.beast(kit, 'los' + i, n, x, y, s, i + 4));
    this.D = W.draw(kit, 'lost', '<h2 class="line">Monkeys, apes, and humans lost that ability.</h2>', B.map(b => b.svg).join(''), W.lab(90, 1190, 800, 'They must eat their vitamin C.', 68)); this.B = B.map(b => b.bind(this.D.root)); this.t = this.D.root.querySelector('.tag');
  },
  render(t, kit) { W.show(this.D.lines[0], 1); this.B.forEach((b, i) => b.set(.86 * (1 - eio(seg(t, .5 + i * .35, 2.3 + i * .35))), kit.start + t)); W.show(this.t, eo(seg(t, 3, 3.5))); },
});
