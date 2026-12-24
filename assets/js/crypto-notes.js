(function () {
  var list = document.getElementById('cn-list');
  if (!list) return;
  var items = Array.prototype.slice.call(list.querySelectorAll('[data-cn-item]'));
  var buttons = document.querySelectorAll('[data-cn-filter]');
  var search = document.getElementById('cn-search');
  var relevance = document.getElementById('cn-relevance');
  var importance = document.getElementById('cn-importance');
  var sortSel = document.getElementById('cn-sort');
  var extraOnly = document.getElementById('cn-extra');
  var count = document.getElementById('cn-count');
  var empty = document.getElementById('cn-empty');
  var activeCat = 'all';

  function apply() {
    var q = (search && search.value ? search.value : '').trim().toLowerCase();
    var rel = relevance ? relevance.value : 'all';
    var minImp = importance ? parseInt(importance.value, 10) || 0 : 0;
    var onlyExtra = !!(extraOnly && extraOnly.checked);
    var visible = 0;
    items.forEach(function (item) {
      var show =
        (activeCat === 'all' || item.getAttribute('data-category') === activeCat) &&
        (rel === 'all' || item.getAttribute('data-relevance') === rel) &&
        parseInt(item.getAttribute('data-importance'), 10) >= minImp &&
        (!onlyExtra || item.getAttribute('data-extra') === 'true') &&
        (!q || item.textContent.toLowerCase().indexOf(q) !== -1);
      item.style.display = show ? '' : 'none';
      if (show) visible += 1;
    });
    if (count) count.textContent = visible + ' of ' + items.length + ' notes shown — click a note for its summary of findings and QTL importance';
    if (empty) empty.hidden = visible !== 0;
  }

  function sortItems(mode) {
    var sorted = items.slice().sort(function (a, b) {
      if (mode === 'importance') {
        var d = parseInt(b.getAttribute('data-importance'), 10) - parseInt(a.getAttribute('data-importance'), 10);
        return d !== 0 ? d : a.getAttribute('data-id').localeCompare(b.getAttribute('data-id'));
      }
      if (mode === 'title') return (a.getAttribute('data-title') || '').localeCompare(b.getAttribute('data-title') || '');
      return a.getAttribute('data-id').localeCompare(b.getAttribute('data-id'));
    });
    sorted.forEach(function (item) { list.appendChild(item); });
  }

  function reset() {
    activeCat = 'all';
    buttons.forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-cn-filter') === 'all'); });
    if (search) search.value = '';
    if (relevance) relevance.value = 'all';
    if (importance) importance.value = '0';
    if (sortSel) sortSel.value = 'number';
    if (extraOnly) extraOnly.checked = false;
    sortItems('number');
    apply();
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      activeCat = btn.getAttribute('data-cn-filter');
      apply();
    });
  });
  [search, relevance, importance, extraOnly].forEach(function (el) {
    if (el) el.addEventListener(el.type === 'checkbox' ? 'change' : 'input', apply);
    if (el && el.tagName === 'SELECT') el.addEventListener('change', apply);
  });
  if (sortSel) sortSel.addEventListener('change', function () { sortItems(sortSel.value); apply(); });
  ['cn-reset', 'cn-reset2'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('click', reset);
  });

  // Accordion: click a note header to open/close its detail panel.
  items.forEach(function (item) {
    var head = item.querySelector('[data-cn-toggle]');
    var detail = item.querySelector('.cn-detail');
    if (!head || !detail) return;
    head.addEventListener('click', function () {
      var open = detail.hidden;
      detail.hidden = !open;
      head.setAttribute('aria-expanded', open ? 'true' : 'false');
      item.classList.toggle('cn-item--open', open);
    });
  });

  apply();
})();
