/* Kashmir Winter Holidays – minimal progressive-enhancement script.
   The page is fully usable without JavaScript. */

(function () {
  'use strict';

  var toc = document.getElementById('toc');
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('#toc-nav a'));
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.header-nav a'));

  /* 1. Collapse the table of contents by default on small screens. */
  var mobile = window.matchMedia('(max-width: 800px)');
  function syncToc() {
    if (toc) toc.open = !mobile.matches;
  }
  syncToc();
  if (mobile.addEventListener) mobile.addEventListener('change', syncToc);

  /* 2. Collapse the contents again after choosing a link on small screens. */
  tocLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (mobile.matches && toc) toc.open = false;
    });
  });

  /* 3. Highlight the section currently being read in the contents list. */
  var sectionIds = tocLinks.map(function (a) { return a.getAttribute('href').slice(1); });
  var sections = sectionIds
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  function setCurrent(id) {
    tocLinks.forEach(function (a) {
      var active = a.getAttribute('href') === '#' + id;
      a.classList.toggle('is-current', active);
      if (active) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }

  function onScroll() {
    var offset = 110;
    var current = sections.length ? sections[0].id : '';
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top - offset <= 0) current = sections[i].id;
    }
    // Sub-sections (3.1, 3.2) also belong to the "problem" section highlight.
    if (current) setCurrent(current);
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      onScroll();
      ticking = false;
    });
  }, { passive: true });
  onScroll();

  /* 4. Header tabs: mark the active one without altering the page layout. */
  function syncTabs() {
    var hash = window.location.hash;
    tabs.forEach(function (t) {
      var active = (t.getAttribute('href') === hash) || (!hash && t.getAttribute('href') === '#top');
      t.classList.toggle('is-active', active);
    });
  }
  window.addEventListener('hashchange', syncTabs);
  syncTabs();
})();
