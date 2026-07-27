/* Yildiz Kids — interactions. transform/opacity only, reduced-motion aware. */
(function () {
  'use strict';

  var reduced = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  /* ---------- sticky header condense + mobile CTA bar ---------- */
  var hdr = document.getElementById('hdr');
  var bar = document.getElementById('bar');
  var ticking = false;

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (hdr) hdr.classList.toggle('is-stuck', y > 24);
    if (bar) bar.classList.toggle('is-on', y > 340);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  var burger = document.getElementById('burger');
  var mnav = document.getElementById('mnav');

  function setMenu(open) {
    if (!burger || !mnav) return;
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
    mnav.hidden = !open;
  }
  if (burger && mnav) {
    setMenu(false);
    burger.addEventListener('click', function () {
      setMenu(burger.getAttribute('aria-expanded') !== 'true');
    });
    mnav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
  }

  /* ---------- scroll reveal ---------- */
  var items = document.querySelectorAll('.reveal');
  function showAll() {
    for (var i = 0; i < items.length; i++) items[i].classList.add('is-in');
  }

  if (reduced || !('IntersectionObserver' in window)) {
    showAll();
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    for (var j = 0; j < items.length; j++) io.observe(items[j]);
  }

  /* ---------- today's row + open/closed, in Amman local time ---------- */
  /* Hours are a fact from the listing: Sun–Thu 08:00–17:00, Fri & Sat closed. */
  try {
    var fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Amman', weekday: 'short', hour: 'numeric',
      minute: 'numeric', hour12: false
    });
    var parts = {};
    fmt.formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });

    var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    var day = map[parts.weekday];
    var mins = parseInt(parts.hour, 10) * 60 + parseInt(parts.minute, 10);

    if (day !== undefined) {
      var row = document.querySelector('.tbl tr[data-day="' + day + '"]');
      if (row) row.classList.add('is-today');

      var isWorkday = day <= 4;
      var open = isWorkday && mins >= 8 * 60 && mins < 17 * 60;
      var label;

      if (open) {
        label = 'مفتوح الآن · حتى ٥:٠٠ مساءً';
      } else if (isWorkday && mins < 8 * 60) {
        label = 'مغلق الآن · نفتح اليوم ٨:٠٠ صباحاً';
      } else if (day <= 3) {
        label = 'مغلق الآن · نفتح غداً ٨:٠٠ صباحاً';
      } else {
        label = 'مغلق الآن · نفتح الأحد ٨:٠٠ صباحاً';
      }

      var el = document.getElementById('status');
      if (el) {
        var txt = el.querySelector('.status__t');
        if (txt) txt.textContent = label;
        el.classList.toggle('is-open', open);
        el.hidden = false;
      }
    }
  } catch (e) { /* status pill stays hidden */ }
})();
