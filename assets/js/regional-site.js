$(function () {
  // 게시물 카테고리 필터 활성화
  $('.regional-filter button').on('click', function () {
    $(this).addClass('is-active').siblings().removeClass('is-active');
  });

  // FAQ 아코디언 열기 및 닫기
  $('.regional-faq button').on('click', function () {
    var $item = $(this).closest('article');
    $item.toggleClass('is-open').siblings().removeClass('is-open');
  });
});

// 소개 > 관련사이트: 분류 탭(전체·정부·유관단체)으로 목록 거르기, 교육기관 탭은 대학 목록으로 전환
document.querySelectorAll('[data-site-filter]').forEach(function (tabs) {
  var root = tabs.parentElement;
  var list = root.querySelector('[data-site-list]');
  var edu = root.querySelector('[data-site-edu]');
  var buttons = tabs.querySelectorAll('[data-site-filter-value]');
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var value = button.getAttribute('data-site-filter-value');
      buttons.forEach(function (item) {
        item.setAttribute('aria-pressed', String(item === button));
      });
      if (list) {
        list.hidden = value === 'edu';
        list.querySelectorAll('[data-site-group]').forEach(function (item) {
          item.hidden = value !== 'all' && item.getAttribute('data-site-group') !== value;
        });
      }
      if (edu) edu.hidden = value !== 'edu';
    });
  });
});
