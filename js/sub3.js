/* SUB3 GSAP 섹션 진입 애니메이션과 매장 층 전환 */

// 스크롤 진입 시 지정한 요소를 부드럽게 페이드인한다.
function revealSub3Elements(targets, trigger, options = {}) {
  const elements = gsap.utils.toArray(targets).filter((element) => element && element.isConnected);
  const triggerElement = typeof trigger === 'string' ? document.querySelector(trigger) : trigger;
  if (elements.length === 0 || !triggerElement) return;

  const { x = 0, y = 18, stagger = 0, duration = 0.7 } = options;
  gsap.fromTo(elements, { autoAlpha: 0, x, y }, {
    autoAlpha: 1,
    x: 0,
    y: 0,
    duration,
    stagger,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: triggerElement,
      start: 'top 82%',
      once: true
    }
  });
}

// 서브3의 브랜드, 작가, 매장 영역에 서브2와 같은 진입 효과를 설정한다.
function setupSub3GsapAnimations() {
  if (!window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);
  const motionMedia = gsap.matchMedia();

  motionMedia.add({
    motionAllowed: '(prefers-reduced-motion: no-preference)',
    desktop: '(min-width: 1025px)'
  }, (context) => {
    const { motionAllowed, desktop } = context.conditions;
    if (!motionAllowed) return;

    const sideDistance = desktop ? 24 : 0;
    const verticalDistance = desktop ? 0 : 18;
    const heroTitle = document.querySelector('.story-hero h1');

    if (heroTitle) {
      gsap.fromTo(heroTitle, { autoAlpha: 0, y: 28 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        delay: 0.12,
        ease: 'power2.out'
      });
    }

    // 브랜드 스토리의 글과 이미지를 좌우에서 차례로 보여준다.
    gsap.utils.toArray('.story-origin__row').forEach((row) => {
      const copy = row.querySelector('.story-origin__copy');
      const image = row.querySelector('.story-origin__image');
      const copyFromX = row.classList.contains('story-origin__row--philosophy') ? sideDistance : -sideDistance;
      const imageFromX = -copyFromX;

      revealSub3Elements(copy, row, { x: copyFromX, y: verticalDistance || 18 });
      revealSub3Elements(image, row, { x: imageFromX, y: verticalDistance || 18 });
    });

    // 작가 프로필을 제목, 공정 이미지, 소개 글, 작가 사진 순서로 보여준다.
    gsap.utils.toArray('.artist-profile').forEach((profile) => {
      const items = [
        profile.querySelector('.artist-profile__title'),
        profile.querySelector('.artist-profile__detail'),
        profile.querySelector('.artist-profile__voice'),
        profile.querySelector('.artist-profile__portrait')
      ].filter(Boolean);

      revealSub3Elements(items, profile, {
        x: 0,
        y: verticalDistance || 18,
        stagger: 0.08
      });
    });

    // 매장 섹션 소개와 갤러리를 순서대로 페이드인한다.
    gsap.utils.toArray('.story-store__floor-content').forEach((panel) => {
      if (panel.hidden) return;
      revealSub3Elements(panel.querySelector('.story-store__heading-row'), panel, { y: verticalDistance || 18 });
      revealSub3Elements(panel.querySelectorAll('.story-store__floor-content > p'), panel, { y: verticalDistance || 18, stagger: 0.08 });
      revealSub3Elements(panel.querySelectorAll('.story-store__gallery img'), panel, { y: 22, stagger: 0.08, duration: 0.6 });
    });
  });
}

// 선택한 층에 맞춰 매장 하단 콘텐츠를 페이드 전환한다.
function initStoreFloorTabs() {
  const tabs = document.querySelectorAll('[data-store-floor]');
  const panels = document.querySelectorAll('[data-store-panel]');
  let activePanel = Array.from(panels).find((panel) => !panel.hidden);
  let pinnedFloor = null;
  const motionAllowed = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 고정된 층의 버튼 상태를 접근성 속성에 반영한다.
  function updatePinnedState() {
    tabs.forEach((item) => {
      item.setAttribute('aria-pressed', String(item.dataset.storeFloor === pinnedFloor));
    });
  }

  // 선택된 매장 층의 콘텐츠와 이미지를 차례로 나타낸다.
  function showFloor(tab) {
    const selectedFloor = tab.dataset.storeFloor;
    const nextPanel = Array.from(panels).find((panel) => panel.dataset.storePanel === selectedFloor);
    if (!nextPanel || activePanel === nextPanel) return;

    activePanel.hidden = true;
    activePanel = nextPanel;
    nextPanel.hidden = false;

    if (!motionAllowed || !window.gsap) return;

    const { gsap } = window;
    const verticalDistance = window.matchMedia('(min-width: 1025px)').matches ? 0 : 18;
    const content = [
      nextPanel.querySelector('.story-store__heading-row'),
      ...nextPanel.querySelectorAll(':scope > p'),
      ...nextPanel.querySelectorAll('.story-store__gallery img')
    ].filter(Boolean);

    gsap.fromTo(content, { autoAlpha: 0, y: verticalDistance || 18 }, {
      autoAlpha: 1,
      y: 0,
      duration: 0.7,
      stagger: 0.08,
      ease: 'power2.out'
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('pointerenter', () => {
      if (!pinnedFloor) showFloor(tab);
    });
    tab.addEventListener('focus', () => {
      if (!pinnedFloor) showFloor(tab);
    });
    tab.addEventListener('click', () => {
      if (pinnedFloor === tab.dataset.storeFloor) {
        pinnedFloor = null;
      } else {
        pinnedFloor = tab.dataset.storeFloor;
        showFloor(tab);
      }
      updatePinnedState();
    });
  });
}
setupSub3GsapAnimations();
initStoreFloorTabs();

