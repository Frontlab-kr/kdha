/* 메인 레이어 팝업(대표 메인·교육원 메인)
 * [data-layer-popup="키"]마다 "오늘 하루 열지 않기"를 누르면 그날(자정까지)은 다시 열지 않습니다(localStorage).
 * 확인용: 주소에 ?popup 을 붙이면 저장값과 관계없이 엽니다. Esc·닫기로 닫힙니다.
 */
(function () {
  var popups = document.querySelectorAll('[data-layer-popup]');
  if (!popups.length) return;

  var force = /[?&]popup\b/.test(location.search);
  var today = new Date();
  var todayKey = [today.getFullYear(), today.getMonth() + 1, today.getDate()].join('-');

  function storageKey(popup) {
    return 'kdha-layer-popup:' + popup.getAttribute('data-layer-popup');
  }
  function read(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }
  function write(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      // 저장이 막힌 환경(사생활 보호 모드 등)에서는 이번 방문에만 닫힘
    }
  }
  // <dialog>(대표 메인)는 배경을 어둡게 덮는 모달로, 그 외(교육원 메인)는 화면 위쪽 레이어로 엽니다.
  function open(popup) {
    if (popup.showModal) {
      popup.showModal();
      popup.focus(); // 열리자마자 닫기 버튼에 초점 테두리가 보이지 않도록 팝업 자체에 초점
    } else {
      popup.hidden = false;
    }
    initSlider(popup);
  }
  // 팝업 슬라이드: 열린 뒤에 만들어야 크기를 바르게 잼(닫힌 dialog는 크기가 0).
  // 4초 자동 넘김, 정지/재생 버튼(KWCAG 2.2.2), 마우스를 올리거나 키보드 초점이 들어오면 일시정지, 드래그·스와이프·키보드로도 넘김
  function initSlider(popup) {
    var el = popup.querySelector('[data-layer-popup-slider]');
    if (!el || el.swiper || typeof Swiper === 'undefined') return;
    var current = el.querySelector('[data-layer-popup-current]');
    var total = el.querySelector('[data-layer-popup-total]');
    var pad = function (n) {
      return (n < 10 ? '0' : '') + n;
    };
    var toggle = el.querySelector('[data-layer-popup-toggle]');
    var stopped = false;
    var swiper = new Swiper(el, {
      loop: true,
      speed: 500,
      autoplay: { delay: 4000, disableOnInteraction: false },
      grabCursor: true,
      keyboard: { enabled: true },
      a11y: { enabled: false }, // 슬라이드에 role·aria-label을 마크업으로 직접 지정
      on: {
        init: function (swiper) {
          if (total) total.textContent = pad(swiper.slides.length);
        },
        slideChange: function (swiper) {
          if (current) current.textContent = pad(swiper.realIndex + 1);
        },
      },
    });
    function hold() {
      swiper.autoplay.stop();
    }
    function release() {
      if (!stopped && popup.open !== false) swiper.autoplay.start();
    }
    if (toggle) {
      toggle.addEventListener('click', function () {
        stopped = !stopped;
        if (stopped) swiper.autoplay.stop();
        else swiper.autoplay.start();
        toggle.setAttribute('aria-label', '팝업 자동 넘김 ' + (stopped ? '재생' : '정지'));
        toggle.querySelector('.material-symbols-rounded').textContent = stopped ? 'play_arrow' : 'pause';
      });
    }
    el.addEventListener('mouseenter', hold);
    el.addEventListener('mouseleave', function () {
      if (!el.contains(document.activeElement)) release();
    });
    el.addEventListener('focusin', hold);
    el.addEventListener('focusout', function (event) {
      if (!el.contains(event.relatedTarget) && !el.matches(':hover')) release();
    });
  }
  function close(popup) {
    if (popup.showModal) popup.close();
    else popup.hidden = true;
  }

  popups.forEach(function (popup) {
    if (force || read(storageKey(popup)) !== todayKey) open(popup);

    popup.addEventListener('click', function (event) {
      if (event.target.closest('[data-layer-popup-today]')) {
        write(storageKey(popup), todayKey);
        close(popup);
      } else if (event.target.closest('[data-layer-popup-close]')) {
        close(popup);
      }
    });
    popup.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') close(popup);
    });
  });
})();
