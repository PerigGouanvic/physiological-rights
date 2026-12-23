kit.scene('single', {
  init(kit) { this.h = W.hist(kit, 'sin', [['Missing just one: 1 adult in 5,000.', .1, 4.4], ['That is the patient our trials are built around.', 4.6]], { col: 1, seed: 7 }); },
  render(t) { this.h.render(t, .4); },
});
