kit.score(function (S, T) {
  S.tempo(80);
  // felt piano: an even ripple through slowly changing chords, over faint low roots
  const CH = [[56, 61, 63, 65], [58, 61, 65, 68], [58, 61, 66, 68], [56, 61, 63, 68]], ROOT = [49, 46, 42, 44], WAY = [0, 1, 2, 3, 2, 1, 2, 1];
  S.scene(T.report, n => {
    for (let b = 0; b < 18; b++) {
      const c = CH[b % 4], at = b * 4, thin = b >= 10 && b < 13, touch = b < 2 ? .4 : b < 8 ? .5 : b < 10 ? .44 : thin ? .4 : .52;
      n('bass', at, 4, ROOT[b % 4], .2, 'felt');
      if (thin) c.forEach((m, i) => n('keys', at + i * .12, 4, m, touch, 'felt'));
      else WAY.forEach((k, i) => n('keys', at + i * .5, 1.5, c[k], touch * (i % 4 ? .78 : 1), 'felt'));
    }
    [49, 56, 61, 65, 68].forEach((m, i) => n(i ? 'keys' : 'bass', 72 + i * .14, 4, m, i ? .5 : .25, 'felt'));
  });
  S.scene(T.pool, (n, at) => n('fx', at(3.6), .5, 73, .3, 'drop'));
  S.scene(T.normal, (n, at) => n('fx', at(2.12), .5, null, .5, 'thump'));
  S.scene(T.study, (n, at) => n('fx', at(.25), .5, null, .3, 'page'));
  S.master({ fadeOut: 1.5, loudness: -18 });
});
