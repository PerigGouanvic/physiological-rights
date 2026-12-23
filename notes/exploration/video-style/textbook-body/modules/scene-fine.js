const { seg, eo, eio } = kit;
kit.scene('fine', {
  init(kit) { const b = this.b = W.beast(kit, 'fin', 'person', 60, 760, 680, 6); this.D = W.draw(kit, 'fine', '', b.svg + W.bubble('fin-a', 520, 610, 400, 170, 485, 850) + W.bubbleL('fin-b', 545, 880, 385, 230, 478, 890), '<div class="tag fin-t" style="left:578px;top:652px;font-size:76px;font-style:normal;font-weight:600">“I’m fine.”</div><div class="tag fin-u" style="left:582px;top:910px;font-size:60px;font-style:normal;white-space:normal;width:330px;line-height:1.08">“Well, apart from my asthma.”</div>'); b.bind(this.D.root); this.s = W.say(kit, [['Ask someone how their health is.', .1]]); this.e = ['fin-a', 'fin-t', 'fin-b', 'fin-u'].map(c => this.D.q(c)[0]); },
  render(t, kit) { this.s(t); this.b.set(.97, kit.start + t); this.e.forEach((e, i) => { e.style.opacity = eo(seg(t, i < 2 ? 1.3 : 3.2, i < 2 ? 1.7 : 3.6)); }); },
});
