$(function () {
  'use strict';

  // 대표 이미지 슬라이드(시안 확인용): 스와이프·이전/다음·점으로 넘겨 봄
  if (document.querySelector('.edu-main-hero__slider')) {
    new Swiper('.edu-main-hero__slider', {
      loop: true,
      speed: 600,
      navigation: { prevEl: '.edu-main-hero__nav--prev', nextEl: '.edu-main-hero__nav--next' },
      pagination: { el: '.edu-main-hero__pagination', clickable: true },
      a11y: { paginationBulletMessage: '{{index}}번째 이미지로 이동' },
    });
  }

  $('[data-edu-main-slider]').each(function () {
    var $section = $(this);
    var slider = new Swiper($section.find('.edu-main-slider')[0], {
      slidesPerView: 'auto',
      spaceBetween: 24,
      breakpoints: { 0: { spaceBetween: 16 }, 768: { spaceBetween: 24 } },
      // 슬라이드가 ul > li 목록이므로 Swiper 기본 role="group" 대신 목록 항목으로 둡니다.
      a11y: { slideRole: 'listitem' },
    });

    $section.on('click', '[data-edu-main-filter]', function () {
      var filter = $(this).data('edu-main-filter');
      var $slides = $section.find('.swiper-slide');
      $section.find('[data-edu-main-filter]').removeClass('is-active').attr('aria-pressed', 'false');
      $(this).addClass('is-active').attr('aria-pressed', 'true');
      $slides.each(function () {
        this.hidden = filter !== 'all' && $(this).data('category') !== filter;
      });
      $section.find('.edu-main-empty').prop('hidden', $slides.filter(':not([hidden])').length > 0);
      slider.update();
      slider.slideTo(0, 0);
    });
  });
});
