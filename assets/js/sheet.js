// Sheets: glossary entries (a.term -> /glossary/<id>/) and page notes
// (a.sheet-link -> <section class="page-sheet" id="...">) open in the same
// pop-up as the sources. Without JavaScript, a.term leads to the glossary page
// and a.sheet-link jumps to the section, which stays visible at the foot of
// the page.
(function () {
  if (typeof HTMLDialogElement === 'undefined') return;
  document.documentElement.classList.add('js-sheets');

  var cache = {};
  function load(url) {
    if (!cache[url]) {
      cache[url] = fetch(url, { credentials: 'same-origin' })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
        .then(function (html) {
          var doc = new DOMParser().parseFromString(html, 'text/html');
          var card = doc.querySelector('.term-card');
          if (!card) throw new Error('no card');
          return card;
        });
      cache[url].catch(function () { delete cache[url]; });
    }
    return cache[url];
  }

  var dlg = null, body = null, label = null, opener = null;
  function ensureDialog() {
    if (dlg) return;
    dlg = document.createElement('dialog');
    dlg.className = 'cite-dialog sheet-dialog';
    dlg.setAttribute('aria-labelledby', 'sheet-dialog-title');
    dlg.innerHTML =
      '<div class="cd-bar"><span class="cd-num" id="sheet-dialog-title"></span>' +
      '<button type="button" class="cd-close" aria-label="Close">×</button></div>' +
      '<div class="cd-body"></div>';
    document.body.appendChild(dlg);
    body = dlg.querySelector('.cd-body');
    label = dlg.querySelector('.cd-num');
    dlg.querySelector('.cd-close').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', function () {
      if (!document.querySelector('dialog[open]')) document.documentElement.classList.remove('cite-open');
      if (opener) opener.focus();
    });
  }

  function show(title) {
    ensureDialog();
    label.textContent = title;
    document.documentElement.classList.add('cite-open');
    if (!dlg.open) dlg.showModal();
  }

  function openTerm(link) {
    opener = link;
    var url = link.href.split('#')[0];
    show('Glossary');
    body.innerHTML = '<p class="cd-loading">Loading…</p>';
    load(url).then(function (card) {
      var c = card.cloneNode(true);
      var h = c.querySelector('h1');
      if (h) { var p = document.createElement('p'); p.className = h.className; p.innerHTML = h.innerHTML; h.replaceWith(p); }
      var k = c.querySelector('.tc-kicker');
      if (k) { label.textContent = k.textContent; k.remove(); }
      body.innerHTML = '';
      body.appendChild(c);
      body.scrollTop = 0;
    }, function () {
      body.innerHTML = '<p class="cd-loading">This entry could not be loaded. <a href="' + url + '">Open it</a>.</p>';
    });
  }

  function openLocal(link) {
    var sec = document.getElementById(link.getAttribute('data-sheet'));
    if (!sec) return false;
    opener = link;
    show(sec.getAttribute('data-title') || 'Note');
    var c = document.createElement('div');
    c.className = 'term-card sheet-card';
    c.innerHTML = sec.innerHTML;
    var k = c.querySelector('.sheet-kicker');
    if (k) k.remove();
    body.innerHTML = '';
    body.appendChild(c);
    body.scrollTop = 0;
    return true;
  }

  // Concentration values. A page that names a reference entry in its front
  // matter (levels: <glossary id>) gets every value in that entry's units
  // linked to it, so no value can be left out by hand. Headings, links, code,
  // diagrams and anything inside .no-level are left alone.
  (function linkLevels() {
    var data = document.getElementById('levels-data');
    var root = document.querySelector('main.content');
    if (!data || !root) return;
    var cfg;
    try { cfg = JSON.parse(data.textContent); } catch (e) { return; }
    if (!cfg || !cfg.units || !cfg.units.length) return;
    var esc = function (t) { return t.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&'); };
    // French decimals (35,8 ng/mL) are matched too: a comma followed by one or
    // two digits is a decimal, by three digits a thousands separator.
    var NUM = '\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?|\\d+,\\d{1,2}(?!\\d)|\\d+(?:\\.\\d+)?';
    var re = new RegExp('(^|[^\\w.,])((?:' + NUM + ')(?:\\s?(?:–|-|±|to|and|à|et)\\s?(?:' + NUM + '))?\\s?(?:' +
      cfg.units.map(esc).join('|') + '))(?![A-Za-z])', 'gi');
    var SKIP = 'a, h1, h2, h3, h4, h5, h6, code, pre, script, style, svg, button, .no-level';
    var nodes = [];
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    while (w.nextNode()) {
      var n = w.currentNode;
      if (/\d/.test(n.nodeValue) && !n.parentElement.closest(SKIP)) nodes.push(n);
    }
    nodes.forEach(function (n) {
      var s = n.nodeValue, last = 0, m, frag = null;
      re.lastIndex = 0;
      while ((m = re.exec(s))) {
        frag = frag || document.createDocumentFragment();
        var start = m.index + m[1].length;
        frag.appendChild(document.createTextNode(s.slice(last, start)));
        var a = document.createElement('a');
        a.className = 'term level';
        a.href = cfg.url;
        a.setAttribute('data-term', cfg.id);
        a.setAttribute('aria-haspopup', 'dialog');
        a.title = cfg.title;
        a.textContent = m[2];
        frag.appendChild(a);
        last = start + m[2].length;
      }
      if (frag) {
        frag.appendChild(document.createTextNode(s.slice(last)));
        n.parentNode.replaceChild(frag, n);
      }
    });
  })();

  // Glossary terms. Every entry lists in its front matter how the term is
  // written (match:). The first occurrence of each term on a page opens the
  // entry; a term already linked by hand is skipped, and so is the page's own
  // entry. Headings, links, code, diagrams and .no-term are left alone.
  (function linkTerms() {
    var root = document.querySelector('main.content');
    if (!root || !window.fetch) return;
    var src = document.querySelector('script[data-glossary]');
    var url = src ? src.getAttribute('data-glossary') : '/assets/glossary.json';
    fetch(url, { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.json() : []; }).then(function (list) {
      var self = root.querySelector('.term-card[data-term]');
      var skipIds = {};
      if (self) skipIds[self.getAttribute('data-term')] = true;
      root.querySelectorAll('a.term[data-term]').forEach(function (a) {
        if (!a.classList.contains('level')) skipIds[a.getAttribute('data-term')] = true;
      });
      var terms = [];
      list.forEach(function (g) {
        if (skipIds[g.id] || !g.match || !g.match.length) return;
        try {
          terms.push({ g: g, re: new RegExp('(^|[^\\w-])(' + g.match.join('|') + ')(?![\\w-])', 'i') });
        } catch (e) { /* bad pattern: skip this entry */ }
      });
      if (!terms.length) return;
      var SKIP = 'a, h1, h2, h3, h4, h5, h6, code, pre, script, style, svg, button, th, .no-term, .sheet-links, .tc-links, .page-genre';
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      var nodes = [];
      while (w.nextNode()) {
        var n = w.currentNode;
        if (n.nodeValue.trim() && !n.parentElement.closest(SKIP)) nodes.push(n);
      }
      for (var i = 0; i < nodes.length && terms.length; i++) {
        var node = nodes[i];
        var guard = 0;
        while (node && terms.length && guard++ < 20) {
          var best = null;
          for (var j = 0; j < terms.length; j++) {
            var m = terms[j].re.exec(node.nodeValue);
            if (m && (!best || m.index + m[1].length < best.at)) best = { j: j, at: m.index + m[1].length, len: m[2].length };
          }
          if (!best) break;
          var t = terms.splice(best.j, 1)[0];
          var rest = node.splitText(best.at);
          var after = rest.splitText(best.len);
          var a = document.createElement('a');
          a.className = 'term auto';
          a.href = t.g.url;
          a.setAttribute('data-term', t.g.id);
          a.setAttribute('aria-haspopup', 'dialog');
          a.title = t.g.title;
          a.textContent = rest.nodeValue;
          rest.parentNode.replaceChild(a, rest);
          node = after;
        }
      }
    }).catch(function () {});
  })();

  document.addEventListener('click', function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1 || !e.target.closest) return;
    var t = e.target.closest('a.term[data-term]');
    if (t) { e.preventDefault(); openTerm(t); return; }
    var s = e.target.closest('a.sheet-link[data-sheet]');
    if (s && openLocal(s)) e.preventDefault();
  });
  var pre = function (e) {
    var t = e.target && e.target.closest ? e.target.closest('a.term[data-term]') : null;
    if (t) load(t.href.split('#')[0]).catch(function () {});
  };
  document.addEventListener('pointerover', pre);
  document.addEventListener('focusin', pre);
})();
