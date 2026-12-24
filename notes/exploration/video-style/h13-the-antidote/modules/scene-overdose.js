const { seg, eo, eio } = kit;
kit.scene('overdose', {
  init(kit) { const b = this.b = W.beast(kit, 'ovl', 'liver', 190, 640, 640, 3), tab = '<g class="ov-t"><ellipse cx="0" cy="8" rx="46" ry="22" stroke-width="4" style="fill:var(--card);stroke:var(--main)"/><path d="M-46 0V8M46 0V8" stroke-width="4" style="stroke:var(--main)"/><ellipse cx="0" cy="-2" rx="46" ry="22" stroke-width="4" style="fill:var(--card);stroke:var(--main)"/><path d="M-26 -10L26 6" stroke-width="3" style="stroke:var(--main)"/></g>';
    this.D = W.draw(kit, 'overdose', '', b.svg + W.floor(kit, 1408) + tab.repeat(2), W.lab(80, 1480, 860, 'acetaminophen, also called paracetamol', 46, 'text-align:left')); b.bind(this.D.root); this.D.q('ov-t').forEach((e, i) => W.at(e, [400, 620][i], 1384)); this.s = W.say(kit, [['An overdose of acetaminophen can destroy a liver.', .1]]); },
  render(t, kit) { this.s(t); this.b.set(.97 - .87 * eio(seg(t, 1.6, 5.4)), kit.start + t); }
});
