const { seg, eo, eio, lerp } = kit;
kit.scene('test', {
  init(kit) { const P = this.P = W.scene(kit, 'test', '<h2 class="line">The standard test only measures the water from the tap.</h2>'), G = W.G, R = kit.rng(3), a = G.tx - 34, b = G.tx + 104, c = G.ty - 26, d = G.ty + 212;
    P.root.append(kit.h('<svg viewBox="0 0 1080 1920">' + [[a, c, b, c], [b, c, b, d], [b, d, a, d], [a, d, a, c]].map(l => W.stroke(W.wob(R, ...l, 1), 3.4, 'accent', 'pathLength="1" class="test-f"')).join('') + '</svg>'));
    this.f = [...kit.stage.querySelectorAll('.test-f')]; this.lab = P.tag('serum magnesium', '', 'right:276px;top:1372px;font-size:32px;font-weight:600;color:var(--accent)');
    this.veil = kit.h('<div style="position:absolute;left:0;top:0;width:1080px;height:760px;background:linear-gradient(var(--ground) 82%, transparent)"></div>'); P.root.after(this.veil); },
  render(t, kit) { const P = this.P, z = eio(seg(t, .5, 2.2)); P.set({ T: kit.start + t }); W.show(P.lines[0], eo(seg(t, .05, .5)));
    P.look(lerp(540, 770, z), lerp(960, 1330, z), lerp(1, 2, z), 540, lerp(960, 1160, z)); this.veil.style.opacity = seg(t, .45, .9);
    this.f.forEach((e, i) => W.ink(e, seg(t, 1.9 + i * .18, 2.1 + i * .18))); W.show(this.lab, eo(seg(t, 2.6, 3)), 8); },
});
