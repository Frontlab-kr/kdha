/* 웹접근성 검수 결과(/client/accessibility/) 화면별 결과 필터: 사이트 · 적합 아닌 화면 · 화면명/URL 검색 */
(function () {
  var box = document.querySelector('[data-a11y-filter]');
  if (!box) return;
  var rows = Array.prototype.slice.call(document.querySelectorAll('.a11y-table--pages tbody tr'));
  var site = '';
  var issue = box.querySelector('[data-issue-filter]');
  var search = box.querySelector('[data-search-filter]');
  var count = box.querySelector('[data-filter-count]');

  function apply() {
    var q = search.value.trim().toLowerCase();
    var shown = 0;
    rows.forEach(function (row) {
      var ok =
        (!site || row.getAttribute('data-site') === site) &&
        (!issue.checked || row.hasAttribute('data-issue')) &&
        (!q || row.textContent.toLowerCase().indexOf(q) > -1);
      row.hidden = !ok;
      if (ok) shown += 1;
    });
    count.textContent = '전체 ' + rows.length + '개 중 ' + shown + '개';
  }

  box.addEventListener('click', function (event) {
    var button = event.target.closest('[data-site-filter]');
    if (!button) return;
    site = button.getAttribute('data-site-filter');
    box.querySelectorAll('[data-site-filter]').forEach(function (item) {
      item.setAttribute('aria-pressed', String(item === button));
    });
    apply();
  });
  issue.addEventListener('change', apply);
  search.addEventListener('input', apply);
  apply();
})();
