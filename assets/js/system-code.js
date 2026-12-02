/* 디자인 시스템: 코드 예시(.sg-example__code)에 HTML 구문 색상 적용(Prism) */
(function () {
  if (typeof Prism === 'undefined') return;
  document.querySelectorAll('.sg-example__code').forEach(function (pre) {
    pre.classList.add('language-markup');
    Prism.highlightElement(pre);
  });
})();
