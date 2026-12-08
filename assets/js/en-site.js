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
  // 닫은 뒤 트리거로 포커스를 돌려줄 때 focus 이벤트로 메뉴가 다시 열리지 않게 막음
  let returningFocus = false;
  // Enter는 키를 누를 때, Space는 키를 뗄 때 클릭되므로 키가 눌린 상태인지 기억
  let keyHeld = false;
  document.addEventListener('keydown', () => (keyHeld = true), true);
  document.addEventListener('keyup', () => (keyHeld = false), true);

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
    if (!returnFocus) return;
    // Enter로 닫을 때 같은 키 입력이 포커스를 받은 링크까지 눌러 이동하지 않도록 키를 뗀 뒤에 포커스를 돌려줌
    const target = mobile.matches ? toggle : triggers[0];
    const focusBack = () => {
      returningFocus = true;
      target?.focus();
      returningFocus = false;
    };
    if (keyHeld) document.addEventListener('keyup', focusBack, { once: true });
    else focusBack();
  };

  // PC: About KDHA · Job Information · Education에 마우스를 올리거나 포커스하면 전체 하위 메뉴 표시
  triggers.forEach((trigger) => {
    trigger.addEventListener('mouseenter', () => !mobile.matches && open());
    trigger.addEventListener('focus', () => !mobile.matches && !returningFocus && open());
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
