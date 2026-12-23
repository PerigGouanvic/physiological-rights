const { seg, eo, eio } = kit;
kit.scene('adapt', {
  init(kit) { const b = this.b = W.beast(kit, 'ada', 'person', 60, 820, 610, 6); this.D = W.draw(kit, 'adapt', '', b.svg + W.bubbleL('ada-b', 530, 850, 390, 160, 440, 915), '<div class="tag ada-t" style="left:582px;top:886px;font-size:74px;font-style:normal;font-weight:600">“I’m fine.”</div>'); b.bind(this.D.root); this.s = W.say(kit, [['Feeling fine is not evidence of adequacy.', .1, 4.4], ['It is evidence of adaptation.', 4.6]]); },
  render(t, kit) { this.s(t); this.b.set(1 - .7 * eio(seg(t, .8, 3.4)), kit.start + t); },
});
