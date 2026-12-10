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
