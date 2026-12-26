window.W ||= {};
W.G = { x0: 110, x1: 760, y0: 680, y1: 1190, th: 34, tx: 854, ty: 1285 };
// the pool in section, its pipe and tap, and the tube under it
W.pool = (kit, id) => {
  const G = W.G, R = kit.rng(11), { x0, x1, y0, y1, th, tx, ty } = G, ya = y1 - 96, yb = y1 - 44, bx = x1 + th + 58, PL = 'pathLength="1" ';
  let water = '', rows = []; for (let y = y0 + 8; y < y1 - 5;) { const f = (y - y0) / (y1 - y0); rows.push([y, f]); water += '<g class="' + id + '-row">' + W.stroke(W.ripple(R, x0 - 40, x1 + 40, y, 5 * (1 - f) + 1.5, 1.3 - f), (1.5 + 1.9 * f).toFixed(2), 'accent') + '</g>'; y += 15 - 6 * f; }
  let marks = ''; for (const q of [.97, .8, .62, .45, .3]) for (const s of [0, 1]) for (let k = 0; k < 3; k++) { const y = y1 - (y1 - y0 - 30) * q + k * 5, l = 40 + R() * 50; marks += W.stroke(s ? W.wob(R, x1 - l, y, x1 - 3, y, .8) : W.wob(R, x0 + 3, y, x0 + l, y, .8), 1.5, 'accent', 'class="' + id + '-mark" data-q="' + q + '"'); }
  const edge = [[x0 - th, y0, x0, y0], [x0, y0, x0, y1], [x0, y1, x1, y1], [x1, y1, x1, yb], [x1, ya, x1, y0], [x1, y0, x1 + th, y0], [x1 + th, y0, x1 + th, ya], [x1 + th, yb, x1 + th, y1 + th], [x1 + th, y1 + th, x0 - th, y1 + th], [x0 - th, y1 + th, x0 - th, y0]]
    .map(a => W.stroke(W.wob(R, ...a), 4.2, 'main', PL + 'class="' + id + '-edge"')).join('');
  let tapHatch = ''; for (let k = 0; k < 7; k++) tapHatch += W.stroke(W.wob(R, bx + 58 - k * 4, ya + 34 + k * 4, bx + 58 - k * 4, yb + 38), 1.7); for (let k = 0; k < 8; k++) tapHatch += W.stroke(W.wob(R, bx - 22 + k * 10, ya - 40, bx - 18 + k * 10, ya - 47), 1.6);
  const tap = '<g class="' + id + '-tap">' + W.stroke(W.wob(R, x1, ya, bx, ya), 4) + W.stroke(W.wob(R, x1, yb, bx - 28, yb), 4)
    + '<path d="M' + bx + ' ' + ya + 'C' + (bx + 52) + ' ' + ya + ' ' + (bx + 62) + ' ' + (ya + 30) + ' ' + (bx + 62) + ' ' + (yb + 44) + 'H' + (bx + 12) + 'C' + (bx + 12) + ' ' + (yb + 14) + ' ' + bx + ' ' + yb + ' ' + (bx - 28) + ' ' + yb + '" stroke-width="4" stroke-linejoin="round" style="fill:var(--ground);stroke:var(--main)"/>'
    + W.stroke('M' + (bx + 4) + ' ' + ya + 'V' + (ya - 40) + 'M' + (bx + 20) + ' ' + (ya + 2) + 'V' + (ya - 40), 4) + '<path d="M' + (bx - 38) + ' ' + (ya - 42) + 'q50 -26 100 0q-50 18 -100 0Z" stroke-width="4" style="fill:var(--ground);stroke:var(--main)"/>' + tapHatch + '</g>';
  const sx = bx + 19, s0 = yb + 48; let stream = ''; for (let k = 0; k < 5; k++) { const d = W.wob(R, sx + k * 9, s0, sx + k * 9 - (k - 2) * .8, ty + 180, 1.1); stream += W.stroke(d, k % 4 ? 1.4 : 2.4, 'accent', 'opacity=".55"') + W.stroke(d, k % 4 ? 2 : 3, 'accent', 'class="' + id + '-flow" data-k="' + k + '" stroke-dasharray="' + (34 + k * 7) + ' ' + (22 + k * 5) + '"'); }
  let tubeRows = ''; for (let y = ty + 40; y < ty + 186; y += 12) tubeRows += '<g class="' + id + '-trow">' + W.stroke(W.ripple(R, tx - 30, tx + 100, y, 2.6, .4), 1.9, 'accent') + '</g>';
  const tubeIn = 'M' + (tx + 3) + ' ' + ty + 'V' + (ty + 150) + 'a32 32 0 0 0 64 0V' + ty + 'Z';
  const svg = '<svg viewBox="0 0 1080 1920"><defs>'
    + '<clipPath id="' + id + '-wall"><path d="M' + (x0 - th) + ' ' + y0 + 'H' + x0 + 'V' + y1 + 'H' + x1 + 'V' + yb + 'H' + (x1 + th) + 'V' + (y1 + th) + 'H' + (x0 - th) + 'ZM' + x1 + ' ' + y0 + 'H' + (x1 + th) + 'V' + ya + 'H' + x1 + 'Z"/></clipPath>'
    + '<clipPath id="' + id + '-lv"><path class="' + id + '-lvp" d="M0 0"/></clipPath><clipPath id="' + id + '-tb"><path d="' + tubeIn + '"/></clipPath><clipPath id="' + id + '-tl"><rect class="' + id + '-tlr" x="' + tx + '" width="70" y="0" height="0"/></clipPath><clipPath id="' + id + '-st"><rect class="' + id + '-str" x="' + (sx - 12) + '" y="' + (s0 - 4) + '" width="62" height="0"/></clipPath></defs>'
    + marks + '<path class="' + id + '-tint" d="M0 0" opacity=".14" style="fill:var(--second)"/><g clip-path="url(#' + id + '-lv)">' + water + '</g><path class="' + id + '-top" d="M0 0" fill="none" stroke-width="2.6" style="stroke:var(--accent)"/>'
    + W.hatch(R, x0 - th, y0, x1 - x0 + 2 * th, y1 + th - y0, 9, 1.9, id + '-wall', PL + 'class="' + id + '-hat"') + edge + tap
    + '<g clip-path="url(#' + id + '-tb)"><g clip-path="url(#' + id + '-tl)"><rect x="' + tx + '" y="' + ty + '" width="72" height="190" opacity=".16" style="fill:var(--second)"/>' + tubeRows + '</g></g><g clip-path="url(#' + id + '-st)">' + stream + '</g>'
    + '<g class="' + id + '-tube">' + W.stroke('M' + (tx - 8) + ' ' + ty + 'H' + (tx + 78) + 'M' + tx + ' ' + ty + 'V' + (ty + 150) + 'a35 35 0 0 0 70 0V' + ty, 4) + '</g></svg>';
  const root = kit.h('<div class="art">' + svg + '</div>'), all = c => [...root.querySelectorAll('.' + id + '-' + c)], one = c => all(c)[0];
  const E = { row: all('row'), mark: all('mark'), edge: all('edge'), hat: all('hat'), flow: all('flow'), trow: all('trow'), lvp: one('lvp'), tint: one('tint'), top: one('top'), tap: one('tap'), tube: one('tube'), tlr: one('tlr'), str: one('str') };
  const { clamp01, seg, eio } = kit;
  // draw: how much of the engraving is there; level and tube: how full; flow: the stream, 0 to 1; T: the film's seconds
  const set = ({ T, draw = 1, level = 1, tube = 1, flow = 1, high = level }) => {
    E.edge.forEach((e, i) => W.ink(e, eio(seg(draw, i * .05, i * .05 + .3)))); const n = E.hat.length; E.hat.forEach((e, i) => W.ink(e, seg(draw, .4 + .4 * i / n, .5 + .4 * i / n)));
    E.tap.style.opacity = seg(draw, .62, .82); E.tube.style.opacity = seg(draw, .8, 1);
    const y = y1 - (y1 - y0 - 30) * level, w = x => y + (Math.sin(x * .021 + T * 1.7) * 3.2 + Math.sin(x * .047 - T * 2.3) * 1.6) * Math.min(1, level * 8); let d = 'M' + (x0 + 2) + ' ' + w(x0).toFixed(1); for (let x = x0 + 25; x < x1; x += 25) d += 'L' + x + ' ' + w(x).toFixed(1); d += 'L' + (x1 - 2) + ' ' + w(x1).toFixed(1);
    const pipe = y < yb ? 'M' + (x1 - 4) + ' ' + Math.max(y, ya + 3).toFixed(1) + 'H' + (bx + 4) + 'V' + (yb - 2) + 'H' + (x1 - 4) + 'Z' : '', area = d + 'V' + y1 + 'H' + (x0 + 2) + 'Z' + pipe;
    E.top.setAttribute('d', d); E.tint.setAttribute('d', area); E.lvp.setAttribute('d', area); const wet = level > .002 ? 1 : 0; E.top.style.opacity = wet; E.tint.style.opacity = wet * .14;
    E.row.forEach((g, i) => g.setAttribute('transform', 'translate(' + (Math.sin(T * (.5 + (i % 5) * .09) + i * 1.7) * 13).toFixed(2) + ' 0)'));
    E.mark.forEach(m => { const q = +m.dataset.q; m.style.opacity = high >= q - .02 ? .75 * clamp01((q - level) * 14) : 0; });
    const yt = ty + 186 - 132 * tube; E.tlr.setAttribute('y', yt.toFixed(1)); E.tlr.setAttribute('height', Math.max(0, ty + 190 - yt).toFixed(1)); E.trow.forEach((g, i) => g.setAttribute('transform', 'translate(' + (Math.sin(T * 1.3 + i * 1.3) * 7).toFixed(2) + ' 0)'));
    E.str.setAttribute('height', (Math.max(0, yt - s0 + 6) * flow).toFixed(1)); E.flow.forEach(f => { f.style.strokeDashoffset = (-T * (190 + f.dataset.k * 17)).toFixed(1); });
  };
  return { root, set, tag(html, cls, style) { const e = kit.h('<div class="tag ' + cls + '" style="' + style + '">' + html + '</div>'); root.append(e); return e; }, surface: l => y1 - (y1 - y0 - 30) * l,
    look(cx, cy, z, px, py) { root.style.transform = 'translate(' + (px - cx * z).toFixed(2) + 'px,' + (py - cy * z).toFixed(2) + 'px) scale(' + z.toFixed(4) + ')'; } };
};
// the names on the water; each fades to a trace once the water has left it
W.names = (P) => [['bones', 800], ['muscles', 912], ['cells', 1024]].map(([w, y]) => ({ y, el: P.tag(w, 'chip', 'left:435px;top:' + (y - 36) + 'px') }));
W.nameAt = (n, P, level, p = 1) => { const dry = Math.max(0, Math.min(1, (P.surface(level) - n.y + 40) / 60)); n.el.style.opacity = p * (1 - .62 * dry); n.el.style.transform = 'translateX(-50%) translateY(' + ((1 - p) * 14).toFixed(1) + 'px)'; };
W.scene = (kit, id, words) => { kit.stage.append(kit.h(W.paper(kit, id))); const P = W.pool(kit, id); kit.stage.append(P.root); const w = kit.h('<div class="words">' + words + '</div>'); kit.stage.append(w); P.lines = [...w.children]; return P; };
