(function () {
  var buttons = document.querySelectorAll('[data-cn-filter]');
  var rows = document.querySelectorAll('[data-cn-row]');
  var search = document.getElementById('cn-search');
  var count = document.getElementById('cn-count');
  var active = 'all';

  function apply() {
    var q = (search && search.value ? search.value : '').trim().toLowerCase();
    var visible = 0;
    rows.forEach(function (row) {
      var cat = row.getAttribute('data-cn-row');
      var text = row.getAttribute('data-cn-text') || '';
      var show = (active === 'all' || cat === active) && (!q || text.indexOf(q) !== -1);
      row.style.display = show ? '' : 'none';
      if (show) visible += 1;
    });
    if (count) count.textContent = visible + ' of ' + rows.length + ' notes shown';
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      active = btn.getAttribute('data-cn-filter');
      apply();
    });
  });
  if (search) search.addEventListener('input', apply);
  apply();
})();
