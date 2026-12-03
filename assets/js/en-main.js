// 영문 메인 활동 갤러리(KDHA IN ACTION) 01–04 탭 전환
(function () {
  document.querySelectorAll('[data-en-gallery]').forEach(function (gallery) {
    var tabs = Array.prototype.slice.call(gallery.querySelectorAll('[role="tab"]'));
    var panel = gallery.querySelector('[role="tabpanel"]');
    var image = gallery.querySelector('[data-en-gallery-image]');
    var title = gallery.querySelector('[data-en-gallery-title]');
    var current = gallery.querySelector('[data-en-gallery-current]');

    function select(index, focus) {
      var tab = tabs[index];
      tabs.forEach(function (item, i) {
        var active = i === index;
        item.setAttribute('aria-selected', active ? 'true' : 'false');
        item.tabIndex = active ? 0 : -1;
      });
      image.src = tab.dataset.src;
      image.width = Number(tab.dataset.width);
      image.height = Number(tab.dataset.height);
      image.alt = tab.dataset.alt;
      title.textContent = tab.querySelector('.en-home__gallery-label').textContent;
      current.textContent = String(index + 1).padStart(2, '0');
      panel.setAttribute('aria-labelledby', tab.id);
      if (focus) tab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        select(index, false);
      });
      tab.addEventListener('keydown', function (event) {
        var next = null;
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = tabs.length - 1;
        if (next === null) return;
        event.preventDefault();
        select(next, true);
      });
    });
  });
})();
