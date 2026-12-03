"use strict";

// 메인 배너 동작
// 배너 슬라이더를 초기화해 자동 재생과 좌우 스와이프를 연결합니다.
function setupMainBanner() {
  const banner = document.querySelector(".main-banner");
  if (!banner) return;

  const track = banner.querySelector(".main-banner__track");
  const originalSlides = Array.from(track.querySelectorAll("[data-banner-slide]"));
  const pagination = banner.querySelector(".main-banner__pagination");
  if (originalSlides.length < 2 || !pagination) return;

  const slides = originalSlides.map((slide) => slide.cloneNode(true));
  const lastClone = slides[slides.length - 1].cloneNode(true);
  const firstClone = slides[0].cloneNode(true);
  lastClone.removeAttribute("data-banner-slide");
  firstClone.removeAttribute("data-banner-slide");
  track.replaceChildren(lastClone, ...slides, firstClone);

  const trackSlides = Array.from(track.children);
  const slideCount = slides.length;
  const step = 100 / trackSlides.length;
  let position = 1;
  let timer;
  let isMoving = false;

  track.style.width = `${trackSlides.length * 100}%`;
  trackSlides.forEach((slide) => {
    slide.style.flexBasis = `${100 / trackSlides.length}%`;
  });

  slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.className = "main-banner__dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `${index + 1}번 배너 보기`);
    dot.setAttribute("aria-current", String(index === 0));
    dot.addEventListener("click", () => moveTo(index + 1));
    pagination.append(dot);
  });

  // 현재 배너 위치와 페이지 표시를 갱신합니다.
  function updatePosition(animate = true) {
    track.style.transition = animate ? "" : "none";
    track.style.transform = `translateX(-${position * step}%)`;
    const activeIndex = (position - 1 + slideCount) % slideCount;
    pagination.querySelectorAll(".main-banner__dot").forEach((dot, index) => {
      dot.setAttribute("aria-current", String(index === activeIndex));
    });
  }

  // 지정한 배너 위치로 이동합니다.
  function moveTo(nextPosition) {
    if (isMoving) return;
    position = nextPosition;
    isMoving = true;
    updatePosition();
  }

  // 5초마다 다음 배너로 자동 이동합니다.
  function startAutoplay() {
    window.clearInterval(timer);
    timer = window.setInterval(() => moveTo(position + 1), 5000);
  }

  track.addEventListener("transitionend", (event) => {
    if (event.target !== track || event.propertyName !== "transform") return;
    if (position === slideCount + 1) {
      position = 1;
      updatePosition(false);
    } else if (position === 0) {
      position = slideCount;
      updatePosition(false);
    }
    isMoving = false;
  });

  const viewport = banner.querySelector(".main-banner__viewport");
  let touchStart = null;
  let pointerStart = null;
  let suppressClick = false;
  viewport.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    pointerStart = { x: event.clientX, y: event.clientY };
    suppressClick = false;
  });
  window.addEventListener("pointerup", (event) => {
    if (!pointerStart || event.pointerType !== "mouse") return;
    const deltaX = event.clientX - pointerStart.x;
    const deltaY = event.clientY - pointerStart.y;
    pointerStart = null;
    if (Math.abs(deltaX) < 35 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    suppressClick = true;
    moveTo(position + (deltaX < 0 ? 1 : -1));
  });
  viewport.addEventListener("click", (event) => {
    if (!suppressClick) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClick = false;
  }, true);
  window.addEventListener("pointercancel", () => { pointerStart = null; });
  viewport.addEventListener("dragstart", (event) => event.preventDefault());
  viewport.addEventListener("touchstart", (event) => {
    const touch = event.changedTouches[0];
    touchStart = { x: touch.clientX, y: touch.clientY };
  }, { passive: true });
  viewport.addEventListener("touchend", (event) => {
    if (!touchStart) return;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStart.x;
    const deltaY = touch.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(deltaX) < 45 || Math.abs(deltaX) < Math.abs(deltaY)) return;
    moveTo(position + (deltaX < 0 ? 1 : -1));
  }, { passive: true });
  banner.addEventListener("mouseenter", () => window.clearInterval(timer));
  banner.addEventListener("mouseleave", startAutoplay);

  updatePosition(false);
  startAutoplay();
}

// 브랜드 공간 탭을 실제 텍스트와 이미지 슬라이드로 전환합니다.
function setupBrandSpaceTabs() {
  const section = document.querySelector(".brand-space-section");
  const tabs = section ? Array.from(section.querySelectorAll(".brand-space__tab")) : [];
  const track = section?.querySelector(".brand-space__image-track");
  const images = track ? Array.from(track.querySelectorAll(".brand-space__image")) : [];
  const imageWrap = section?.querySelector(".brand-space__image-wrap");
  const controls = section ? Array.from(section.querySelectorAll("[data-brand-tab]")) : [];
  const label = section?.querySelector(".brand-space__store-label");
  const tagline = section?.querySelector(".brand-space__tagline");
  const heading = section?.querySelector(".brand-space__intro-copy h2");
  const description = section?.querySelector(".brand-space__description");
  const details = section?.querySelector(".brand-space__details");
  const actions = section ? Array.from(section.querySelectorAll(".brand-space__explore")) : [];
  const visitTab = tabs.find((tab) => tab.dataset.spacePanel === "visit");
  const storeImageCount = 8;
  const desktopHover = window.matchMedia("(min-width: 1025px) and (hover: hover)");
  if (!section || !track || !imageWrap || !label || !tagline || !heading || !description || !details || !visitTab || images.length < storeImageCount + 3) return;

  let selectedTab = visitTab;
  let touchStart = null;

  // 지정한 번호의 사진으로 가로 슬라이드 트랙을 이동합니다.
  function showImage(index, fade = false) {
    if (fade) {
      track.classList.add("is-tab-transition");
      window.requestAnimationFrame(() => {
        track.style.transform = `translate3d(-${index * 100}%, 0, 0)`;
        window.requestAnimationFrame(() => track.classList.remove("is-tab-transition"));
      });
      return;
    }
    track.style.transform = `translate3d(-${index * 100}%, 0, 0)`;
  }

  // 파이프 기호로 분리한 문장을 줄바꿈과 함께 출력합니다.
  function renderLines(element, value) {
    const lines = value.split("|");
    element.replaceChildren(...lines.flatMap((line, index) => {
      const nodes = index ? [document.createElement("br")] : [];
      nodes.push(document.createTextNode(line));
      return nodes;
    }));
  }

  // 선택한 탭의 실제 문구와 이미지로 패널을 전환합니다.
  function activateTab(tab) {
    tabs.forEach((item) => {
      item.classList.toggle("brand-space__tab--active", item === tab);
      if (item === tab) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    });

    const panel = tab.dataset.spacePanel;
    section.dataset.activePanel = panel;
    section.classList.toggle("is-store", panel === "visit");
    section.classList.add("is-copy-changing");
    label.textContent = tab.dataset.spaceLabel;
    tagline.textContent = tab.dataset.spaceTagline;
    tagline.hidden = !tab.dataset.spaceTagline;
    renderLines(heading, tab.dataset.spaceHeading);
    renderLines(description, tab.dataset.spaceDescription);
    actions.forEach((action) => {
      const arrow = action.querySelector("span");
      action.firstChild.textContent = `${tab.dataset.spaceCta} `;
      if (arrow) action.append(arrow);
    });

    if (panel === "visit") showImage(0, true);
    else showImage(storeImageCount + tabs.indexOf(tab), true);
    window.requestAnimationFrame(() => section.classList.remove("is-copy-changing"));
  }

  // 화살표 방향에 따라 이전 또는 다음 브랜드 탭으로 이동합니다.
  function moveBrandSpaceTab(direction) {
    const currentTab = tabs.find((tab) => tab.dataset.spacePanel === section.dataset.activePanel) || visitTab;
    const currentIndex = tabs.indexOf(currentTab);
    const nextTab = tabs[(currentIndex + direction + tabs.length) % tabs.length];
    selectedTab = nextTab;
    activateTab(nextTab);
  }

  // 사진 영역의 가로 스와이프를 브랜드 탭 이동으로 연결합니다.
  function handleTouchEnd(event) {
    if (!touchStart || section.dataset.activePanel !== "visit") return;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStart.x;
    const deltaY = touch.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(deltaX) < 45 || Math.abs(deltaX) < Math.abs(deltaY)) return;
    moveBrandSpaceTab(deltaX < 0 ? 1 : -1);
  }

  controls.forEach((button) => {
    button.addEventListener("click", () => moveBrandSpaceTab(button.dataset.brandTab === "next" ? 1 : -1));
  });
  imageWrap.addEventListener("touchstart", (event) => {
    if (section.dataset.activePanel !== "visit") return;
    const touch = event.touches[0];
    touchStart = { x: touch.clientX, y: touch.clientY };
  }, { passive: true });
  imageWrap.addEventListener("touchend", handleTouchEnd, { passive: true });

  tabs.forEach((tab) => {
    tab.addEventListener("mouseenter", () => {
      if (desktopHover.matches) activateTab(tab);
    });
    tab.addEventListener("focus", () => activateTab(tab));
    tab.addEventListener("click", () => {
      selectedTab = tab;
      activateTab(tab);
    });
  });
  section.addEventListener("mouseleave", () => activateTab(selectedTab));
  section.addEventListener("focusout", (event) => {
    if (!section.contains(event.relatedTarget)) activateTab(selectedTab);
  });
}

// 메인 페이지의 콘텐츠를 섹션 진입과 화면 크기에 맞춰 자연스럽게 나타냅니다.
function setupGsapAnimations() {
  if (!window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);
  const motionMedia = gsap.matchMedia();

  motionMedia.add({
    motionAllowed: "(prefers-reduced-motion: no-preference)",
    desktop: "(min-width: 1025px)",
  }, (context) => {
    const { motionAllowed, desktop } = context.conditions;
    if (!motionAllowed) return;

    // 지정 요소를 스크롤 진입에 맞춰 한 번만 드러냅니다.
    function reveal(targets, trigger, options = {}) {
      if (!document.querySelector(trigger)) return;
      const { x = 0, y = 22, stagger = 0, duration = 0.75, delay = 0 } = options;

      gsap.fromTo(targets, { opacity: 0, x, y }, {
        opacity: 1,
        x: 0,
        y: 0,
        duration,
        delay,
        stagger,
        ease: "power2.out",
        scrollTrigger: {
          trigger,
          start: "top 82%",
          once: true,
        },
      });
    }

    // 첫 화면 배너 문구를 차례로 보여줍니다.
    const firstBannerCopy = document.querySelector(".main-banner__track > .main-banner__slide:nth-child(2) .main-banner__copy");
    if (firstBannerCopy) {
      gsap.fromTo(firstBannerCopy.children, { opacity: 0, y: 16 }, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.12,
        delay: 0.2,
        ease: "power2.out",
      });
    }

    reveal(".category-section__top > *", ".category-section", { y: 18, stagger: 0.08 });
    reveal(".category-section__card", ".category-section__list", { y: 24, stagger: 0.1 });
    reveal(".making-section__intro > *", ".making-section__panel", { y: 20, stagger: 0.08 });
    reveal(".making-section__step", ".making-section__steps", { y: 22, stagger: 0.1 });
    reveal(".making-section__inspiration > h2", ".making-section__inspiration", { y: 18 });
    reveal(".making-section__inspiration-card", ".making-section__inspiration-list", { y: 22, stagger: 0.12 });

    const collections = [
      { section: ".soft-shore-section", image: ".soft-shore__hero-image", copy: ".soft-shore__intro-copy", story: ".soft-shore__story-copy", products: ".soft-shore__product-card", imageX: -24, copyX: 24 },
      { section: ".sunlit-table-section", image: ".sunlit-table__hero-image", copy: ".sunlit-table__intro-copy", story: ".sunlit-table__story-copy", products: ".sunlit-table__products a", imageX: 24, copyX: -24 },
      { section: ".deep-blue-section", image: ".deep-blue__hero-image", copy: ".deep-blue__intro-copy", story: ".deep-blue__story-copy", products: ".deep-blue__products a", imageX: -24, copyX: 24 },
    ];

    collections.forEach((collection) => {
      reveal(collection.image, collection.section, { x: desktop ? collection.imageX : 0, y: desktop ? 0 : 22, duration: 0.85 });
      reveal(collection.copy, collection.section, { x: desktop ? collection.copyX : 0, y: desktop ? 0 : 22, stagger: 0.06 });
      reveal(collection.story, `${collection.section} .${collection.story.slice(1).split(" ")[0]}`, { y: 20 });
      const productTrigger = `${collection.section} ${collection.products}`;
      reveal(collection.products, productTrigger, { y: 18, stagger: 0.1, duration: 0.65 });
    });

    reveal(".brand-space__content > *", ".brand-space__content", {
      x: desktop ? -20 : 0,
      y: desktop ? 0 : 18,
      stagger: 0.12,
    });
    reveal(".review-section__bar", ".review-section", { y: 18 });
    reveal(".review-tile", ".review-section__grid", { y: 20, stagger: 0.07, duration: 0.65 });
  });
}

// VIEW MORE를 누르면 리뷰 이미지 영역으로 이동합니다.
function setupReviewMoreLink() {
  const link = document.querySelector(".review-section__bar > a");
  const gallery = document.querySelector("#review-gallery");
  if (!link || !gallery) return;

  link.addEventListener("click", (event) => {
    event.preventDefault();
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    gallery.scrollIntoView({ behavior, block: "start" });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupMainBanner();
  setupBrandSpaceTabs();
  setupGsapAnimations();
  setupReviewMoreLink();
});
