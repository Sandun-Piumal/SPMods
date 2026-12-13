(function () {
  var b = document.body;
  var t = document.querySelector('.nav-toggle');
  var n = document.getElementById('site-nav');
  if (t && n) {
    function set(open) {
      b.classList.toggle('nav-open', open);
      t.setAttribute('aria-expanded', open ? 'true' : 'false');
      t.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    t.addEventListener('click', function () { set(!b.classList.contains('nav-open')); });
    n.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1024) set(false); });
  }
  var up = document.querySelector('.to-top');
  if (up) {
    var f = function () { up.classList.toggle('show', window.scrollY > 600); };
    window.addEventListener('scroll', f, { passive: true }); f();
  }
})();
