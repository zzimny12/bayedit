/* REAL MOMENTS 이미지 슬라이드 */

// 리뷰 이미지 슬라이드 버튼, 키보드, 드래그 동작을 연결합니다.
function initializeRealMomentsCarousel() {
  const section = document.querySelector(".real-moments");
  if (!section) return;

  const viewport = section.querySelector("[data-real-moments-viewport]");
  const track = section.querySelector("[data-real-moments-track]");
  const slides = Array.from(track.querySelectorAll(".real-moments__slide"));
  const previousButton = section.querySelector("[data-real-moments-prev]");
  const nextButton = section.querySelector("[data-real-moments-next]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let currentIndex = 0;
  let visibleSlides = 5;
  let pointerStartX = null;
  let dragStartTranslate = 0;
  let activeTween = null;

  // CSS 반응형 변수에서 현재 화면에 보일 슬라이드 수를 읽습니다.
  function getVisibleSlides() {
    return Number.parseFloat(getComputedStyle(track).getPropertyValue("--visible-slides")) || 1;
  }

  // 마지막 슬라이드가 화면 안에 남도록 이동 가능한 끝 인덱스를 계산합니다.
  function getMaximumIndex() {
    return Math.max(0, slides.length - Math.ceil(visibleSlides));
  }

  // 이미지 한 장의 너비와 간격을 합쳐 한 칸 이동 거리를 구합니다.
  function getStepSize() {
    const slideWidth = slides[0]?.getBoundingClientRect().width || 0;
    const trackStyle = getComputedStyle(track);
    const gap = Number.parseFloat(trackStyle.columnGap || trackStyle.gap) || 0;
    return slideWidth + gap;
  }

  // 현재 위치에 맞춰 이전·다음 버튼의 활성 상태를 갱신합니다.
  function updateControls() {
    const lastIndex = getMaximumIndex();
    previousButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex >= lastIndex;
  }

  // 선택한 이미지 위치로 GSAP 슬라이드를 실행하고 상태를 갱신합니다.
  function goToSlide(index, animate = true) {
    visibleSlides = getVisibleSlides();
    currentIndex = Math.max(0, Math.min(index, getMaximumIndex()));
    const translateX = -getStepSize() * currentIndex;
    const duration = animate && !reducedMotion.matches ? 0.65 : 0;

    if (window.gsap) {
      if (activeTween) activeTween.kill();
      activeTween = gsap.to(track, { x: translateX, duration, ease: "power3.out", overwrite: true });
    } else {
      track.style.transition = duration ? "transform 0.55s ease" : "none";
      track.style.transform = `translate3d(${translateX}px, 0, 0)`;
    }

    updateControls();
  }

  // 이전 버튼을 눌렀을 때 한 장 앞으로 이동합니다.
  function showPreviousSlide() {
    goToSlide(currentIndex - 1);
  }

  // 다음 버튼을 눌렀을 때 한 장 뒤로 이동합니다.
  function showNextSlide() {
    goToSlide(currentIndex + 1);
  }

  // 키보드 좌우 방향키로 리뷰 이미지를 이동합니다.
  function handleKeydown(event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPreviousSlide();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showNextSlide();
    }
  }

  // 포인터 시작 위치와 현재 슬라이드 위치를 저장합니다.
  function handlePointerdown(event) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerStartX = event.clientX;
    dragStartTranslate = -getStepSize() * currentIndex;
    activeTween?.kill();
    viewport.setPointerCapture(event.pointerId);
  }

  // 손가락이나 마우스를 따라 트랙을 직접 움직입니다.
  function handlePointermove(event) {
    if (pointerStartX === null) return;
    const deltaX = event.clientX - pointerStartX;
    const minimum = -getStepSize() * getMaximumIndex();
    const translateX = Math.max(minimum, Math.min(0, dragStartTranslate + deltaX));
    if (window.gsap) gsap.set(track, { x: translateX });
    else track.style.transform = `translate3d(${translateX}px, 0, 0)`;
  }

  // 드래그 거리가 기준을 넘으면 한 장 이동하고 트랙을 정렬합니다.
  function handlePointerup(event) {
    if (pointerStartX === null) return;
    const deltaX = event.clientX - pointerStartX;
    const threshold = Math.max(36, viewport.clientWidth * 0.06);
    pointerStartX = null;
    if (Math.abs(deltaX) >= threshold) {
      goToSlide(currentIndex + (deltaX < 0 ? 1 : -1));
    } else {
      goToSlide(currentIndex);
    }
  }

  // 화면 폭이 바뀌면 보이는 장수와 이동 간격을 다시 계산합니다.
  function handleResize() {
    goToSlide(currentIndex, false);
  }

  previousButton.addEventListener("click", showPreviousSlide);
  nextButton.addEventListener("click", showNextSlide);
  viewport.addEventListener("keydown", handleKeydown);
  viewport.addEventListener("pointerdown", handlePointerdown);
  viewport.addEventListener("pointermove", handlePointermove);
  viewport.addEventListener("pointerup", handlePointerup);
  viewport.addEventListener("pointercancel", handlePointerup);
  window.addEventListener("resize", handleResize);
  goToSlide(0, false);
}

initializeRealMomentsCarousel();

/* SUB2 GSAP 섹션 진입 애니메이션 */

// 스크롤 진입 때 지정한 요소를 가볍게 페이드인합니다.
function revealSub2Elements(targets, trigger, options = {}) {
  // 이미 문서에서 제거된 요소는 애니메이션 대상에서 제외합니다.
  const elements = gsap.utils.toArray(targets).filter((element) => element && element.isConnected);
  if (elements.length === 0 || !document.querySelector(trigger)) return;

  const { x = 0, y = 20, stagger = 0, duration = 0.7 } = options;
  gsap.fromTo(elements, { autoAlpha: 0, x, y }, {
    autoAlpha: 1,
    x: 0,
    y: 0,
    duration,
    stagger,
    ease: "power2.out",
    scrollTrigger: {
      trigger,
      start: "top 82%",
      once: true,
    },
  });
}

// 서브2 페이지 섹션을 한 번씩 순차적으로 보여줍니다.
function setupSub2GsapAnimations() {
  if (!window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);
  const motionMedia = gsap.matchMedia();
  motionMedia.add({
    motionAllowed: "(prefers-reduced-motion: no-preference)",
    desktop: "(min-width: 1025px)",
  }, (context) => {
    const { motionAllowed, desktop } = context.conditions;
    if (!motionAllowed) return;

    const sideDistance = desktop ? 24 : 0;
    const verticalDistance = desktop ? 0 : 18;
    const heroTitle = document.querySelector(".promotion-hero__title");

    if (heroTitle) {
      gsap.fromTo(heroTitle, { autoAlpha: 0, y: 28 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        delay: 0.12,
        ease: "power2.out",
      });
    }

    // 시즌 소개 문구와 프로모션 카드를 차례로 표시합니다.
    revealSub2Elements(".promotion-season__intro > *", ".promotion-season", { y: verticalDistance || 18, stagger: 0.08 });
    revealSub2Elements(".promotion-card", ".promotion-season", { y: 24, stagger: 0.12, duration: 0.75 });

    // 멤버십 패키지와 소개 문구를 서로 마주 보며 나타나게 합니다.
    revealSub2Elements(".membership-overview__image", ".membership-overview__feature", { x: desktop ? -sideDistance : 0, y: verticalDistance });
    revealSub2Elements(".membership-overview__copy > *", ".membership-overview__feature", { x: desktop ? sideDistance : 0, y: verticalDistance, stagger: 0.08 });

    // 세 가지 멤버십 혜택 카드를 순차적으로 보여줍니다.
    revealSub2Elements(".membership-perks__eyebrow", ".membership-perks", { y: 16 });
    revealSub2Elements(".membership-perk", ".membership-perks__grid", { y: 22, stagger: 0.12, duration: 0.65 });

    // 리뷰 이벤트의 제품 이미지와 소개 글을 나눠 나타냅니다.
    revealSub2Elements(".review-event__products", ".review-event__intro", { x: desktop ? -sideDistance : 0, y: verticalDistance });
    revealSub2Elements(".review-event__copy > *", ".review-event__intro", { x: desktop ? sideDistance : 0, y: verticalDistance, stagger: 0.08 });

    // 리뷰 패널의 제목, 응모 안내, 휴대폰 목업을 순서대로 나타냅니다.
    revealSub2Elements(".review-event__banner-copy", ".review-event__details", { y: 18 });
    revealSub2Elements(".review-event__rules > div", ".review-event__details", { y: 14, stagger: 0.07, duration: 0.55 });
    revealSub2Elements(".review-event__phone", ".review-event__details", { y: 26, duration: 0.75 });
    revealSub2Elements(".review-event__button", ".review-event__details", { y: 14, duration: 0.55 });

    // 리뷰 이벤트 유의사항을 읽기 쉽게 차례로 보여줍니다.
    revealSub2Elements(".review-event__notice > *", ".review-event__notice", { y: verticalDistance || 18, stagger: 0.08 });

    // REAL MOMENTS 제목과 처음 보이는 리뷰 이미지를 순차 페이드인합니다.
    revealSub2Elements(".real-moments__heading-wrap > *", ".real-moments", { y: 16, stagger: 0.08 });
    const realMomentsTrack = document.querySelector(".real-moments__track");
    if (realMomentsTrack) {
      const visibleSlides = Number.parseFloat(getComputedStyle(realMomentsTrack).getPropertyValue("--visible-slides")) || 1;
      const firstVisibleSlides = Array.from(realMomentsTrack.children).slice(0, Math.ceil(visibleSlides));
      revealSub2Elements(firstVisibleSlides, ".real-moments", { y: 22, stagger: 0.08, duration: 0.6 });
    }
  });
}

setupSub2GsapAnimations();