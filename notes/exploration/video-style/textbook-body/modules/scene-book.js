kit.scene('book', {
  init(kit) { const b = this.b = W.book(kit, 'boo'); this.D = W.draw(kit, 'book', '', b.svg, b.html); b.bind(this.D.root); this.s = W.say(kit, [['We picture the body in the textbook.', .1, 3.6], ['There, every machine runs.', 3.6]]); },
  render(t, kit) { this.s(t); this.b.set((kit.start + t) * 38); },
});
