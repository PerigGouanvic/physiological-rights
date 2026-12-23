const { seg, eo, eio } = kit;
// le rat, son foie dans un médaillon et le cadran ; o : { dial, mark }
W.lab54 = (kit, id, seed, marks) => {
  const b = W.beast(kit, id + 'r', 'rat', 20, 930, 560, seed), v = W.valve(kit, id + 'v'), d = marks && W.dial(kit, id + 'd', 180, 250, 25, marks), X = 690, Y = 850, DY = 1300;
  return { svg: '<g class="' + id + '-t">' + W.stroke(W.wob(kit.rng(3), 262, 1150, 520, 716, 1), 2.6) + W.stroke(W.wob(kit.rng(4), 262, 1190, 590, 1040, 1), 2.6) + '</g>' + b.svg + '<g class="' + id + '-z" transform="translate(' + X + ' ' + Y + ')">' + v.svg + '</g>' + (d ? '<g class="' + id + '-y" transform="translate(' + X + ' ' + DY + ')">' + d.svg + '</g>' : ''),
    num: '<div class="tag ' + id + '-u" style="left:490px;top:' + (DY + 14) + 'px;width:400px;text-align:center;font-size:84px;font-style:normal;font-weight:600"><span class="' + id + '-o">0</span></div><div class="tag ' + id + '-u" style="left:490px;top:' + (DY + 104) + 'px;width:400px;text-align:center;font-size:42px">mg per kg, per day</div>',
    bind(D) { this.b = b.bind(D.root); this.v = v.bind(D.root); this.D = d && d.bind(D.root); this.z = [...D.q(id + '-t'), ...D.q(id + '-z')]; this.y = [...D.q(id + '-y'), ...D.q(id + '-u')]; this.o = D.q(id + '-o')[0]; return this; },
    set(T, open, val, lv = .9, bl = .3) { this.b.set(lv, T); this.v.set(T, open, bl); if (this.D) { this.D.needle(val); this.o.textContent = Math.round(val); } } };
};
kit.scene('makes', {
  init(kit) { const a = this.a = W.lab54(kit, 'mk', 2); this.D = W.draw(kit, 'makes', '', a.svg, ''); a.bind(this.D); this.s = W.say(kit, [['A rat makes its own vitamin C.', .1]]); },
  render(t, kit) { this.s(t); this.a.set(kit.start + t, .1 * eio(seg(t, 1.7, 2.6)), 0, .25 + .6 * eio(seg(t, 2.2, 4.8)), .06 + .24 * eio(seg(t, 2.2, 4.8))); this.a.z.forEach((e, i) => { e.style.opacity = eo(seg(t, .9 + i * .15, 1.4 + i * .15)); }); }
});
