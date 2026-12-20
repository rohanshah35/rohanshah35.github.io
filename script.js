// Photo carousel: the names under the photo jump to a photo, and the
// highlighted name follows the swipe/scroll position.
(function () {
  var scroller = document.querySelector('.scroller');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  if (!scroller || !tabs.length) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function highlight(index) {
    tabs.forEach(function (tab, i) {
      tab.setAttribute('aria-current', i === index ? 'true' : 'false');
    });
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () {
      scroller.scrollTo({
        left: i * scroller.clientWidth,
        behavior: reduce.matches ? 'auto' : 'smooth'
      });
      highlight(i);
    });
  });

  var frame;
  scroller.addEventListener('scroll', function () {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(function () {
      var i = Math.round(scroller.scrollLeft / (scroller.clientWidth || 1));
      highlight(Math.max(0, Math.min(tabs.length - 1, i)));
    });
  }, { passive: true });
})();
