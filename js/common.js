"use strict";

// 헤더
// 공통 헤더를 문서에 추가하고 모바일 메뉴 버튼을 연결합니다.
function createSiteHeader() {
  let header = document.querySelector(".site-header");
  if (!header) {
    header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML = `
      <div class="site-header__inner">
        <button class="site-header__menu-button" type="button" aria-label="메뉴 열기" aria-expanded="false" aria-controls="site-primary-nav"></button>
        <nav class="site-header__nav site-header__nav--primary" id="site-primary-nav" aria-label="주요 메뉴">
          <a class="site-header__link" href="sub1.html">Shop</a>
          <a class="site-header__link" href="sub2.html">Promotion</a>
          <a class="site-header__link" href="sub3.html">About</a>
        </nav>
        <a class="site-header__logo" href="index.html" aria-label="BAY EDIT 홈"><span class="site-header__logo-mark" aria-hidden="true">◒</span>BAY EDIT</a>
        <nav class="site-header__nav site-header__nav--utility" aria-label="계정 및 쇼핑 메뉴">
          <a class="site-header__link" href="#account">Account</a>
          <a class="site-header__link" href="#search">Search</a>
          <a class="site-header__link" href="#cart">Cart</a>
        </nav>
      </div>`;
    document.body.prepend(header);
  }

  const menuButton = header.querySelector(".site-header__menu-button");
  const primaryNav = header.querySelector(".site-header__nav--primary");
  if (!menuButton || !primaryNav || menuButton.dataset.menuReady) return;
  menuButton.dataset.menuReady = "true";

  const menuItems = Array.from(primaryNav.querySelectorAll(".site-header__item"));
  // 현재 화면이 햄버거 메뉴를 사용하는 크기인지 확인합니다.
  const isCompactMenu = () => window.matchMedia("(max-width: 800px)").matches;

  // 모바일 메뉴에서 선택된 탭과 하위 메뉴를 표시합니다.
  function setActiveMenuItem(activeItem) {
    menuItems.forEach((item) => {
      const isActive = item === activeItem;
      item.classList.toggle("is-active", isActive);
      item.querySelector(":scope > .site-header__link")?.setAttribute("aria-expanded", String(isActive));
    });
  }

  // 태블릿과 모바일 메뉴를 닫고 선택 상태를 초기화합니다.
  function closeCompactMenu() {
    primaryNav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "메뉴 열기");
    setActiveMenuItem(null);
  }

  menuItems.forEach((item) => {
    const tab = item.querySelector(":scope > .site-header__link");
    if (!tab) return;
    tab.setAttribute("aria-haspopup", "true");
    tab.setAttribute("aria-expanded", "false");
    tab.addEventListener("click", (event) => {
      if (!isCompactMenu() || !primaryNav.classList.contains("is-open")) return;
      if (item.classList.contains("is-active")) return;
      event.preventDefault();
      setActiveMenuItem(item);
    });
  });

  menuButton.addEventListener("click", () => {
    const isOpen = !primaryNav.classList.contains("is-open");
    if (isOpen) {
      primaryNav.classList.add("is-open");
      menuButton.setAttribute("aria-expanded", "true");
      menuButton.setAttribute("aria-label", "메뉴 닫기");
      if (isCompactMenu()) setActiveMenuItem(menuItems[0] || null);
    } else {
      closeCompactMenu();
    }
  });

  primaryNav.querySelectorAll(".site-header__submenu a").forEach((link) => {
    link.addEventListener("click", () => {
      if (isCompactMenu()) closeCompactMenu();
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !primaryNav.classList.contains("is-open")) return;
    closeCompactMenu();
    menuButton.focus();
  });
}

// 푸터의 매장 링크를 방문 안내 영역으로 이동시킵니다.
function setupFooterStoreLink() {
  const storeLink = document.querySelector(".site-footer a[href='#visit-us']");
  const visitSection = document.querySelector("#visit-us");
  if (!storeLink || !visitSection) return;

  storeLink.addEventListener("click", (event) => {
    event.preventDefault();
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    visitSection.scrollIntoView({ behavior, block: "start" });
  });
}

// 본문에 있는 BAY EDIT 텍스트를 Ysabeau 폰트로 감쌉니다.
function wrapBodyBrandNames(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const textNodes = [];

  while (walker.nextNode()) {
    const textNode = walker.currentNode;
    if (!textNode.nodeValue.includes("BAY EDIT")) continue;
    if (textNode.parentElement?.closest(".brand-edit-ysabeau, .review-tile--story")) continue;
    textNodes.push(textNode);
  }

  textNodes.forEach((textNode) => {
    const fragment = document.createDocumentFragment();
    textNode.nodeValue.split(/(BAY EDIT)/g).forEach((part) => {
      if (part === "BAY EDIT") {
        const brandName = document.createElement("span");
        brandName.className = "brand-edit-ysabeau";
        brandName.textContent = part;
        fragment.append(brandName);
      } else {
        fragment.append(document.createTextNode(part));
      }
    });
    textNode.replaceWith(fragment);
  });
}

// 본문과 동적으로 갱신되는 본문 텍스트에 Ysabeau 스타일을 적용합니다.
function setupBodyBrandTypography() {
  const mainContent = document.querySelector("main");
  if (!mainContent) return;

  // 브랜드명이 포함된 본문 텍스트 노드를 감쌉니다.
  function applyBrandTypography() {
    wrapBodyBrandNames(mainContent);
  }

  applyBrandTypography();

  // 본문 변경 후 새로 추가된 브랜드명에도 스타일을 적용합니다.
  const observer = new MutationObserver(applyBrandTypography);
  observer.observe(mainContent, { childList: true, subtree: true });
}

// DOM 준비 후 공통 헤더와 푸터 링크를 연결합니다.
document.addEventListener("DOMContentLoaded", () => {
  createSiteHeader();
  setupFooterStoreLink();
  setupBodyBrandTypography();
});
