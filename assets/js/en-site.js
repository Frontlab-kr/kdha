// 영문 사이트 공통: 하위 메뉴 열기·닫기, 현재 메뉴 표시
(function () {
  const header = document.querySelector('.en-header');
  if (!header) return;

  const menu = header.querySelector('[data-en-menu]');
  const toggle = header.querySelector('[data-en-menu-toggle]');
  const closeButton = header.querySelector('[data-en-menu-close]');
  const triggers = header.querySelectorAll('[data-en-menu-trigger]');
  const mobile = window.matchMedia('(max-width: 1199px)');
  let closeTimer = null;

  const open = () => {
    clearTimeout(closeTimer);
    menu.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    if (mobile.matches) document.documentElement.style.overflow = 'hidden';
  };

  const close = (returnFocus) => {
    clearTimeout(closeTimer);
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    document.documentElement.style.overflow = '';
    if (returnFocus) (mobile.matches ? toggle : triggers[0])?.focus();
  };

  // PC: About KDHA · Job Information · Education에 마우스를 올리거나 포커스하면 전체 하위 메뉴 표시
  triggers.forEach((trigger) => {
    trigger.addEventListener('mouseenter', () => !mobile.matches && open());
    trigger.addEventListener('focus', () => !mobile.matches && open());
  });
  header.addEventListener('mouseleave', () => {
    if (mobile.matches) return;
    closeTimer = setTimeout(() => close(false), 150);
  });
  header.addEventListener('mouseenter', () => clearTimeout(closeTimer));
  header.addEventListener('focusout', (event) => {
    if (!mobile.matches && !header.contains(event.relatedTarget)) close(false);
  });

  toggle.addEventListener('click', () => {
    if (menu.hidden) {
      open();
      closeButton.focus();
    } else {
      close(true);
    }
  });
  closeButton.addEventListener('click', () => close(true));
  menu.addEventListener('click', (event) => {
    if (event.target === menu) close(true);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) close(true);
  });
  mobile.addEventListener('change', () => close(false));

  // 현재 페이지 표시(GNB·하위 메뉴)
  const path = location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/');
  header.querySelectorAll('.en-menu a[href^="/kdha/en/"]').forEach((link) => {
    if (link.getAttribute('href') === path) link.setAttribute('aria-current', 'page');
  });
  const section = path.split('/')[2];
  const sectionMap = { about: 0, project: 1, job: 2, education: 3, news: 4 };
  if (section in sectionMap) {
    header.querySelectorAll('.en-gnb a')[sectionMap[section]]?.setAttribute('aria-current', 'true');
  }
})();
