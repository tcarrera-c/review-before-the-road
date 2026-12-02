// Mobile menu
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.querySelector('header.site nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
})();

// Side menu: highlight the section currently on screen
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('aside.toc a'));
  if (!links.length || !('IntersectionObserver' in window)) return;
  var map = {};
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        links.forEach(function (a) { a.classList.remove('active'); });
        var a = map[e.target.id];
        if (a) a.classList.add('active');
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  Object.keys(map).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) obs.observe(el);
  });
})();

// Before / after comparison sliders
(function () {
  document.querySelectorAll('.compare').forEach(function (box) {
    var top = box.querySelector('img.top');
    var handle = box.querySelector('.handle');
    var range = document.getElementById(box.getAttribute('data-range'));
    var imgs = box.querySelectorAll('img');
    var failed = 0;
    imgs.forEach(function (img) {
      img.addEventListener('error', function () { failed++; box.classList.add('no-img'); });
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) { box.classList.add('no-img'); }
    });
    function set(pct) {
      pct = Math.max(0, Math.min(100, pct));
      top.style.clipPath = 'inset(0 ' + (100 - pct) + '% 0 0)';
      handle.style.left = pct + '%';
      if (range) { range.value = pct; range.setAttribute('aria-valuetext', Math.round(pct) + '% showing the earlier image'); }
    }
    if (range) range.addEventListener('input', function () { set(+range.value); });
    var dragging = false;
    function fromEvent(e) {
      var r = box.getBoundingClientRect();
      var x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
      set(x / r.width * 100);
    }
    box.addEventListener('pointerdown', function (e) { dragging = true; box.setPointerCapture && box.setPointerCapture(e.pointerId); fromEvent(e); });
    box.addEventListener('pointermove', function (e) { if (dragging) fromEvent(e); });
    box.addEventListener('pointerup', function () { dragging = false; });
    box.addEventListener('pointercancel', function () { dragging = false; });
    set(50);
  });
})();

// Missing single images: show the placeholder instead of a broken icon
(function () {
  document.querySelectorAll('img[data-fallback]').forEach(function (img) {
    function swap() {
      var d = document.createElement('div');
      d.className = 'missing';
      d.textContent = img.getAttribute('data-fallback');
      img.replaceWith(d);
    }
    img.addEventListener('error', swap);
    if (img.complete && img.naturalWidth === 0) swap();
  });
})();
