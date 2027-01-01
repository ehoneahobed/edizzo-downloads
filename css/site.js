(function () {
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  // the visitor's own system comes first
  if (/Win/.test(navigator.platform || navigator.userAgent)) document.querySelectorAll('.get').forEach(function (g) {
    var w = g.querySelector('[data-os=windows]'), m = g.querySelector('[data-os=mac]');
    if (w && m) { w.classList.remove('alt'); m.classList.add('alt'); g.prepend(w); }
  });
  // a phone can't open the installers: it gets the page that says what to do
  if (/Android|iPhone|iPad|Mobile/.test(navigator.userAgent) && !/download/.test(location.pathname)) document.querySelectorAll('.get [data-os]').forEach(function (a) { a.href = 'download.html'; });
  // the hero's playhead
  var s = document.querySelector('.stage');
  if (s) {
    var r = s.querySelector('input'), touched = false, a = s.querySelector('.tag.l'), b = s.querySelector('.tag.r');
    var put = function (v) { s.style.setProperty('--at', v + '%'); a.style.opacity = v > 24 ? 1 : 0; b.style.opacity = v < 76 ? 1 : 0; };
    r.addEventListener('keydown', function (e) { var d = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }[e.key]; if (!d) return; e.preventDefault(); touched = true; r.value = +r.value + d; put(+r.value); });
    r.addEventListener('input', function () { touched = true; put(+r.value); });
    if (!calm) {
      var t0, run = function (t) {
        if (touched) return; t0 = t0 || t; var p = Math.min(1, (t - t0 - 500) / 2200); if (p < 0) p = 0;
        var e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2, v = 2 + e * 60; r.value = v; put(v); if (p < 1) requestAnimationFrame(run);
      };
      put(2); requestAnimationFrame(run);
    } else put(62);
  }
  // the plan: an unticked cut keeps its words
  document.querySelectorAll('.plan').forEach(function (p) {
    var sum = p.querySelector('.sum'), boxes = p.querySelectorAll('input');
    var tell = function () {
      var n = 0; boxes.forEach(function (c) { p.querySelector('#' + c.value).classList.toggle('keep', !c.checked); if (c.checked) n++; });
      sum.textContent = n === boxes.length ? 'All ' + n + ' cuts will be made.' : n ? n + ' of ' + boxes.length + ' cuts will be made. The rest stays as you said it.' : 'Nothing will be cut.';
    };
    boxes.forEach(function (c) { c.addEventListener('change', tell); }); tell();
  });
  // layouts
  document.querySelectorAll('.looks').forEach(function (l) {
    var im = l.querySelectorAll('.view img'), bt = l.querySelectorAll('button');
    bt.forEach(function (x, i) { x.addEventListener('click', function () { bt.forEach(function (y, k) { y.setAttribute('aria-pressed', k === i); im[k].classList.toggle('on', k === i); }); }); });
  });
  // films play while they are seen, unless the visitor prefers less motion or has paused them
  document.querySelectorAll('.film').forEach(function (f) {
    var v = f.querySelector('video'), b = f.querySelector('button'), off = calm;
    // on a phone, the part of the app that matters
    if (v.dataset.phone && matchMedia('(max-width:640px)').matches) { var z = v.dataset.phone.split(' '); v.width = z[0]; v.height = z[1]; v.poster = v.poster.replace('.webp', '-phone.webp'); }
    var say = function () { b.textContent = v.paused ? 'Play' : 'Pause'; };
    b.addEventListener('click', function () { off = !v.paused; v.paused ? v.play() : v.pause(); });
    v.addEventListener('play', say); v.addEventListener('pause', say); say();
    new IntersectionObserver(function (e) { if (e[0].isIntersecting) { if (!off) v.play().catch(function () {}); } else v.pause(); }, { threshold: .45 }).observe(v);
  });
})();
