// the water touches the soil on the first beat of the next scene, where the violin comes in (2:50.9)
const { seg, eo, eio } = kit;
kit.scene('quest', {
  init(kit) { this.p = W.plant(kit, 'qup', 5); this.g = W.glass(kit, 'qug', 1.15); this.w = W.stream('quw'); this.D = W.draw(kit, 'quest', '', W.floor(kit, 1378) + this.w.svg + this.p.svg + this.g.svg); for (const o of [this.p, this.g, this.w]) o.bind(this.D.root); this.s = W.say(kit, [['Turn the question around.', .1, 3.3]]); const w = kit.h('<div class="words" style="gap:10px"><h2 class="line">What is your evidence</h2><h2 class="line">that you can deny a body</h2><h2 class="line" style="color:var(--accent)">what it needs?</h2></div>'); kit.stage.append(w); this.l = [...w.children]; },
  render(t, kit) { this.s(t); const T = kit.start + t; this.l.forEach((e, i) => W.show(e, eo(seg(t, 3.56 + i * 1.78, 4.2 + i * 1.78)))); const lip = this.g.set(820, 820 + 6 * Math.sin(T * 1.2) * (1 - seg(t, 12, 13)), -60 * eio(seg(t, 12.6, 13.9)), 1); this.w.set(T, lip, 455, 1130, seg(t, 13.75, 14.22), 0); this.p.set(T, { x: 430, y: 1160, s: 1.24, d: 1, wet: .04, sap: .05 }); },
});
