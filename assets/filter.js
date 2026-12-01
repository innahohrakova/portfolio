(function () {
  var tabs = document.querySelectorAll('.year-tab');
  var grid = document.getElementById('collection');
  if (!tabs.length || !grid) return;
  var cards = grid.querySelectorAll('.doc');
  var empty = document.querySelector('.filter-empty');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('is-active'); });
      tab.classList.add('is-active');
      var f = tab.getAttribute('data-filter');
      var shown = 0;
      cards.forEach(function (c) {
        var ok = f === 'all' || c.getAttribute('data-year') === f;
        c.hidden = !ok;
        if (ok) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    });
  });
})();
