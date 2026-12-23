const { seg, eo, eio, ei, lerp } = kit;
kit.scene('enzyme', {
  init(kit) {
    const R = kit.rng(5); let belt = W.stroke(W.wob(R, -20, 1385, 1100, 1385), 4) + W.stroke(W.wob(R, -20, 1405, 1100, 1405), 4), it = ''; for (let i = 0; i < 7; i++) it += '<g class="enz-i"><rect class="enz-q" x="-38" y="-76" width="76" height="76" stroke-width="4" style="fill:var(--card);stroke:var(--main)"/><g class="enz-o"><circle cy="-42" r="42" stroke-width="4" style="fill:var(--second);stroke:var(--main)"/><circle cy="-42" r="28" fill="none" stroke-width="2.4" style="stroke:var(--card)"/></g></g>';
    this.D = W.draw(kit, 'enzyme', '', belt + it + '<g class="enz-w">' + W.gear(kit, 'enz-g', 270, 14, 4) + '</g>' + W.token('enz-t', 94), '<div class="tag chip enz-n" style="left:660px;top:640px;font-size:60px;color:var(--accent)">magnesium</div>');
    Object.assign(this, { i: this.D.q('enz-i'), q: this.D.q('enz-q'), o: this.D.q('enz-o'), w: this.D.q('enz-w')[0], t: this.D.q('enz-t')[0], n: this.D.q('enz-n')[0] });
    this.s = W.say(kit, [['These machines are enzymes. They keep you alive.', .1, 4.2], ['Many cannot work on their own.', 4.4, 8], ['They need a small partner: a cofactor.', 8.2, 12.2], ['And somebody had to eat it.', 12.4]]);
  },
  render(t) {
    this.s(t); // running time of the wheel: runs, coasts to a stop at 5.6, starts again at 10.4
    const run = Math.min(t, 4.7) + (t > 4.7 ? .45 * eo(seg(t, 4.7, 5.6)) : 0) + Math.max(0, t - 10.4), ang = run * 46; W.at(this.w, 510, 1010, ang);
    const out = eio(seg(t, 4.5, 5.3)), back = eio(seg(t, 9, 10.3)), leave = out * (1 - back), arc = Math.sin(Math.PI * (t < 7 ? out : back)) * 40; W.at(this.t, lerp(510, 800, leave), lerp(1010, 790, leave) - (leave > 0 && leave < 1 ? arc : 0), ang + leave * 60, lerp(1, .9, leave));
    this.t.style.opacity = t < 7 ? 1 - .82 * seg(t, 5.3, 6) : .18 + .82 * seg(t, 8.3, 8.9); W.show(this.n, eo(seg(t, 8.6, 9.1)) * (t > 12.4 ? 1 : 1));
    this.i.forEach((e, i) => { const span = 1400, x = ((run * 150 + i * 200) % span) - 160; W.at(e, x, 1384); const done = seg(x, 490, 530); this.q[i].style.opacity = 1 - done; this.o[i].style.opacity = done; });
  },
});
