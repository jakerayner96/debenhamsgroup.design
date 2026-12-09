/* =====================================================================
   DEBENHAMS GROUP DECK: deck.js
   The engine. You should not need to edit this file to make a deck.

   What it does for every slide, so the slide markup stays small:
     scales the 1920 x 1080 stage to the window
     adds the footer line (group logo, footer text from <body data-footer>, section, page number)
     adds the soft glow and the ghost page number behind content slides
     numbers section dividers and carries the section name into the footer
     staggers the reveal of each piece of content

   Keys   Right, Space, Page Down, click = next     Left, Page Up = back     Home, End
          G = all slides     N = speaker notes     F = full screen     Esc = close
   Links  file.html#7 opens slide 7.   file.html?audit lists any slide whose content does not fit.
          file.html?clean#7 hides the presenter bar (for screenshots).
   PDF    Print, Save as PDF, margins None, background graphics on: one slide per page.
   ===================================================================== */
(function () {
  'use strict';
  var stage = document.querySelector('.deck-stage');
  if (!stage) return;
  var slides = [].slice.call(stage.children).filter(function (e) { return e.classList.contains('slide'); });
  if (!slides.length) return;
  var total = slides.length, i = 0;
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  /* Icons: the Debenhams Group design system icon library (assets/ds/icons/lib), copied as they are.
     24 x 24, 1px stroke that never scales. Only the stroke colour is changed (black to the button colour). */
  var ICON = {
    left: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><g transform="translate(5.8964 0.5000)"><path d="M11.7071 0.5L0.707107 11.5L11.7071 22.5" stroke="currentColor" stroke-linecap="round" stroke-width="1" vector-effect="non-scaling-stroke"/></g></svg>', /* icons-left */
    right: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><g transform="translate(5.8964 0.5000)"><path d="M0.5 22.5L11.5 11.5L0.500001 0.5" stroke="currentColor" stroke-linecap="round" stroke-width="1" vector-effect="non-scaling-stroke"/></g></svg>', /* icons-right */
    grid: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M23.5 13.5V23.5H13.5V13.5H23.5ZM10.5 13.5V23.5H0.5V13.5H10.5ZM23.5 0.5V10.5H13.5V0.5H23.5ZM10.5 0.5V10.5H0.5V0.5H10.5Z" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>' /* icons-grid */
  };

  /* ---------- 1. dress every slide ---------- */
  var STAGGER = '.hd,.bd,.bullets,.facts,.agenda,.stats,.tl,.tbl,tbody,.rm,.stack,.wall,.cover-in,.sec-in,.close-in';
  var SKIP = '.display,.notes,.glow,.ghost,.hero,.idx,.chrome,script,style';
  function targets(node, out) {
    [].forEach.call(node.children, function (c) {
      if (c.matches(SKIP)) return;
      if (c.matches(STAGGER)) targets(c, out); else out.push(c);
    });
    return out;
  }
  var sec = 0, secName = '';
  var footer = document.body.getAttribute('data-footer') || '';
  slides.forEach(function (s, n) {
    var bare = s.matches('.l-cover,.l-section,.l-close');
    if (s.matches('.l-section')) {
      sec++;
      var h = s.querySelector('.display');
      secName = s.getAttribute('data-name') || (h ? h.innerHTML.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : '');
      var idx = s.querySelector('.idx'); if (idx && !idx.textContent.trim()) idx.textContent = pad(sec);
      var eb = s.querySelector('.eyebrow'); if (eb && !eb.textContent.trim()) eb.textContent = 'Section ' + pad(sec);
    }
    if (!bare) {
      if (!s.querySelector('.ghost') && !s.hasAttribute('data-plain')) s.insertAdjacentHTML('afterbegin', '<div class="ghost" aria-hidden="true">' + pad(n + 1) + '</div>');
      if (!s.querySelector('.glow')) s.insertAdjacentHTML('afterbegin', '<div class="glow g' + (n % 4 + 1) + '"></div>');
      s.insertAdjacentHTML('beforeend', '<div class="chrome"><span class="lg" data-logo="group" role="img" aria-label="Debenhams Group"></span>' +
        (footer ? '<span>' + esc(footer) + '</span>' : '') + (sec ? '<span>' + pad(sec) + '&nbsp; ' + esc(secName) + '</span>' : '') +
        '<span><b>' + pad(n + 1) + '</b> / ' + pad(total) + '</span></div>');
    }
    /* big titles rise line by line */
    [].forEach.call(s.querySelectorAll('.display'), function (d) {
      d.innerHTML = d.innerHTML.split(/<br\s*\/?>/i).map(function (l, k) { return '<span class="ln" style="--n:' + k + '"><span>' + l.trim() + '</span></span>'; }).join('');
    });
    targets(s, []).forEach(function (e, k) { e.classList.add('rv'); e.style.setProperty('--n', Math.min(k, 22)); });
  });

  /* ---------- 2. presenter chrome ---------- */
  var prog = el('div', 'deck-progress');
  var hud = el('div', 'deck-hud',
    '<button class="ic" data-act="ov" aria-label="All slides" title="All slides (G)">' + ICON.grid + '</button>' +
    '<button data-act="notes" title="Speaker notes (N)">Notes</button>' +
    '<button data-act="full" title="Full screen (F)">Full screen</button>' +
    '<button class="ic" data-act="prev" aria-label="Previous slide">' + ICON.left + '</button>' +
    '<span class="ctr"></span>' +
    '<button class="ic" data-act="next" aria-label="Next slide">' + ICON.right + '</button>');
  var ov = el('div', 'deck-ov', '<h1>' + esc(document.title || 'All slides') + '</h1><div class="ov-grid"></div>');
  var notes = el('div', 'deck-notes');
  document.body.appendChild(prog); document.body.appendChild(hud); document.body.appendChild(ov); document.body.appendChild(notes);
  var ctr = hud.querySelector('.ctr'), ovGrid = ov.querySelector('.ov-grid');

  slides.forEach(function (s, n) {
    var item = el('div', 'ov-item'), th = el('div', 'ov-thumb'), c = s.cloneNode(true);
    c.classList.add('active', 'visible');
    [].forEach.call(c.querySelectorAll('[id]'), function (e) { e.removeAttribute('id'); });
    [].forEach.call(c.querySelectorAll('img'), function (im) { im.loading = 'lazy'; });
    th.appendChild(c); item.appendChild(th);
    item.appendChild(el('div', 'ov-cap', '<b>' + pad(n + 1) + '</b><span>' + esc(s.getAttribute('data-layout') || '') + '</span>'));
    item.addEventListener('click', function (e) { e.stopPropagation(); ov.classList.remove('on'); show(n); });
    ovGrid.appendChild(item);
  });

  /* ---------- 3. moving through the deck ---------- */
  function paint() {
    prog.style.width = ((i + 1) / total * 100) + '%';
    ctr.innerHTML = '<b>' + pad(i + 1) + '</b> / ' + pad(total);
    var nt = slides[i].querySelector('.notes');
    notes.innerHTML = nt ? nt.innerHTML : 'No notes on this slide.';
    try { history.replaceState(null, '', location.pathname + location.search + '#' + (i + 1)); } catch (e) { /* file:// in some browsers */ }
  }
  function show(n) {
    n = Math.max(0, Math.min(total - 1, n));
    slides[i].classList.remove('active', 'visible');
    i = n;
    slides[i].classList.add('active');
    paint();
    requestAnimationFrame(function () { requestAnimationFrame(function () { slides[i].classList.add('visible'); }); });
  }
  function fit() {
    var s = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.transform = 'translate(' + (innerWidth - 1920 * s) / 2 + 'px,' + (innerHeight - 1080 * s) / 2 + 'px) scale(' + s + ')';
  }
  function full() {
    var d = document, r = d.documentElement;
    if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
    else (r.requestFullscreen || r.webkitRequestFullscreen || function () {}).call(r);
  }
  var act = {
    ov: function () { ov.classList.toggle('on'); },
    notes: function () { document.body.classList.toggle('notes-on'); hud.querySelector('[data-act=notes]').classList.toggle('on'); },
    full: full,
    prev: function () { show(i - 1); },
    next: function () { show(i + 1); }
  };
  hud.addEventListener('click', function (e) { var b = e.target.closest('[data-act]'); if (b) act[b.getAttribute('data-act')](); });
  addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var k = e.key;
    if (k === 'g' || k === 'G') return act.ov();
    if (k === 'Escape') return ov.classList.remove('on');
    if (ov.classList.contains('on')) return;
    if (k === 'n' || k === 'N') return act.notes();
    if (k === 'f' || k === 'F') return full();
    if (k === 'ArrowRight' || k === ' ' || k === 'PageDown') { e.preventDefault(); show(i + 1); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); show(i - 1); }
    else if (k === 'Home') show(0);
    else if (k === 'End') show(total - 1);
  });
  addEventListener('click', function (e) {
    if (e.target.closest('a,button,.deck-hud,.deck-ov,.deck-notes,.deck-audit')) return;
    show(i + 1);
  });
  var tx = null;
  addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  addEventListener('touchend', function (e) {
    if (tx == null) return;
    var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 48) show(i + (dx < 0 ? 1 : -1));
  }, { passive: true });
  addEventListener('resize', fit);
  var idleT;
  function wake() { document.body.classList.remove('idle'); clearTimeout(idleT); idleT = setTimeout(function () { document.body.classList.add('idle'); }, 2200); }
  addEventListener('mousemove', wake); wake();
  addEventListener('beforeprint', function () { slides.forEach(function (s) { s.classList.add('visible'); }); });
  addEventListener('afterprint', function () { slides.forEach(function (s, n) { if (n !== i) s.classList.remove('visible'); }); });

  /* ---------- 4. audit: does every slide fit? ---------- */
  window.deckAudit = function () {
    var out = [];
    document.body.classList.add('auditing');
    slides.forEach(function (s, n) {
      var add = function (m) { out.push({ slide: n + 1, layout: s.getAttribute('data-layout') || '', issue: m }); };
      var box = s.getBoundingClientRect(), k = box.width / 1920;
      var t = s.querySelector('.title');
      if (t && t.scrollWidth > t.clientWidth + 1) add('Title is too long for one line (' + t.textContent.trim().length + ' characters). Shorten it.');
      var bd = s.querySelector('.bd');
      if (bd) {
        if (bd.scrollHeight > bd.clientHeight + 2) add('Content runs ' + (bd.scrollHeight - bd.clientHeight) + 'px past the bottom of the content area. Cut copy or split the slide.');
        if (bd.scrollWidth > bd.clientWidth + 2) add('Content runs ' + (bd.scrollWidth - bd.clientWidth) + 'px past the right margin.');
      }
      [].forEach.call(s.querySelectorAll('.display,.say,.cover-in,.sec-in,.close-in,.foot'), function (e) {
        var r = e.getBoundingClientRect();
        if (r.right > box.right - 95 * k) add('"' + e.textContent.trim().slice(0, 28) + '" runs into the right margin. Shorten it or break the line.');
        if (r.top < box.top + 40 * k || r.bottom > box.bottom - 40 * k) add('"' + e.textContent.trim().slice(0, 28) + '" is too tall for the slide.');
      });
      [].forEach.call(s.querySelectorAll('.rm-i'), function (e) {
        if (e.scrollWidth > e.clientWidth + 1) add('Roadmap item "' + e.textContent.trim() + '" is cut off. Shorten it or span more periods.');
      });
      [].forEach.call(s.querySelectorAll('img'), function (im) {
        if (im.complete && !im.naturalWidth) add('Picture did not load: ' + (im.getAttribute('src') || '').slice(0, 60));
      });
    });
    document.body.classList.remove('auditing');
    return out;
  };
  function auditPanel() {
    var res = window.deckAudit();
    var p = el('div', 'deck-audit', '<b>' + (res.length ? res.length + ' layout ' + (res.length === 1 ? 'issue' : 'issues') : 'Every slide fits') + '</b>' +
      (res.length ? '<ul>' + res.map(function (r) { return '<li data-n="' + (r.slide - 1) + '">Slide ' + pad(r.slide) + ', ' + esc(r.layout) + ': ' + esc(r.issue) + '</li>'; }).join('') + '</ul>' : ''));
    p.addEventListener('click', function (e) { var li = e.target.closest('li'); if (li) show(+li.getAttribute('data-n')); });
    document.body.appendChild(p);
    document.documentElement.setAttribute('data-audit', JSON.stringify(res)); /* read by build.py --look */
    console.log('DECK_AUDIT ' + JSON.stringify(res));
  }

  /* ---------- go ---------- */
  if (/[?&]clean\b/.test(location.search)) document.body.classList.add('clean');
  fit();
  var start = parseInt(location.hash.slice(1), 10);
  i = start >= 1 && start <= total ? start - 1 : 0;
  slides.forEach(function (s) { s.classList.remove('active', 'visible'); });
  show(i);
  if (/[?&]audit\b/.test(location.search)) {
    var ready = (document.fonts && document.fonts.ready) || Promise.resolve();
    ready.then(function () { setTimeout(auditPanel, 400); });
  }
})();
