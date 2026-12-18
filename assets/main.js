(function () {
  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Count-up stats (home)
  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-target'), 10);
    if (reduce) { el.textContent = target; return; }
    var start = performance.now(), duration = 1500;
    (function tick(now) {
      var p = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor((1 - Math.pow(1 - p, 3)) * target);
      if (p < 1) requestAnimationFrame(tick); else el.textContent = target;
    })(start);
  }
  var counters = document.querySelectorAll('.stat-number');
  // Fill bars (newsletter)
  var bars = document.querySelectorAll('[data-width]');

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        if (el.classList.contains('stat-number')) animateCounter(el);
        else el.style.width = el.getAttribute('data-width');
        io.unobserve(el);
      });
    }, { threshold: 0.3 });
    counters.forEach(function (c) { io.observe(c); });
    bars.forEach(function (b) { io.observe(b); });
  } else {
    counters.forEach(function (c) { c.textContent = c.getAttribute('data-target'); });
    bars.forEach(function (b) { b.style.width = b.getAttribute('data-width'); });
  }
})();
