(function () {
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
    });
  }
  var lb = document.getElementById('lb');
  if (!lb) return;
  var big = lb.querySelector('img');
  function close() { lb.hidden = true; big.removeAttribute('src'); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.zoom');
    if (a) { e.preventDefault(); big.src = a.getAttribute('href'); lb.hidden = false; return; }
    if (e.target === lb || e.target.tagName === 'BUTTON') close();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
