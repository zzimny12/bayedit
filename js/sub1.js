"use strict";

// 상품 카드 데이터와 대표 색상별 이미지 경로
const shopProducts = [
  { collection: "SOFT SHORE", name: "페탈 볼", regular: "35,000", price: "28,000", family: "soft", files: ["flat_bowl_blue", "flat_bowl_white"], colors: ["blue", "white"] },
  { collection: "SOFT SHORE", name: "디너 플레이트", regular: "45,000", price: "36,000", family: "soft", files: ["dinner_plate_blue", "dinner_plate_white"], colors: ["blue", "white"] },
  { collection: "SOFT SHORE", name: "머그 420ml", regular: "35,000", price: "28,000", family: "soft", files: ["mug_blue", "mug_white"], colors: ["blue", "white"] },
  { collection: "SOFT SHORE", name: "사이드 플레이트", regular: "40,000", price: "32,000", family: "soft", files: ["side_plate_blue", "side_plate_white"], colors: ["blue", "white"] },
  { collection: "SOFT SHORE", name: "소스볼", regular: "25,000", price: "20,000", family: "soft", files: ["sauce_bowl_blue", "sauce_bowl_white"], colors: ["blue", "white"] },
  { collection: "SOFT SHORE", name: "수저 받침", regular: "15,000", price: "12,000", family: "soft", files: ["spoon_rest_blue", "spoon_rest_white"], colors: ["blue", "white"] },
  { collection: "SOFT SHORE", name: "요거트볼", regular: "30,000", price: "24,000", family: "soft", files: ["yogurt_bowl_blue", "yogurt_bowl_white"], colors: ["blue", "white"] },
  { collection: "SOFT SHORE", name: "사이드 플레이트", regular: "45,000", price: "36,000", family: "soft", files: ["side_plate_blue", "side_plate_white"], colors: ["blue", "white"] },
  { collection: "SUNLIT TABLE", name: "디너 플레이트", regular: "45,000", price: "36,000", family: "sunlit", files: ["dinner_plate_blue", "dinner_plate_white", "dinner_plate_yellow"], colors: ["blue", "white", "yellow"] },
  { collection: "SUNLIT TABLE", name: "3구 나눔 플레이트", regular: "50,000", price: "40,000", family: "sunlit", files: ["three_section_plate_blue", "three_section_plate_white", "three_section_plate_yellow"], colors: ["blue", "white", "yellow"] },
  { collection: "SUNLIT TABLE", name: "머그컵 330ml", regular: "30,000", price: "24,000", family: "sunlit", files: ["mug_blue", "mug_white", "mug_yellow"], colors: ["blue", "white", "yellow"] },
  { collection: "SUNLIT TABLE", name: "시리얼 볼", regular: "35,000", price: "28,000", family: "sunlit", files: ["bowl_blue", "bowl_white", "bowl_yellow"], colors: ["blue", "white", "yellow"] },
  { collection: "SUNLIT TABLE", name: "소스볼", regular: "25,000", price: "20,000", family: "sunlit", files: ["sauce_bowl_blue", "sauce_bowl_white", "sauce_bowl_yellow"], colors: ["blue", "white", "yellow"] },
  { collection: "SUNLIT TABLE", name: "오발 플레이트", regular: "50,000", price: "40,000", family: "sunlit", files: ["oval_plate_blue", "oval_plate_white", "oval_plate_yellow"], colors: ["blue", "white", "yellow"] },
  { collection: "SUNLIT TABLE", name: "핸들리스 컵 175ml", regular: "27,000", price: "21,000", family: "sunlit", files: ["cup_blue", "cup_white", "cup_yellow"], colors: ["blue", "white", "yellow"] },
  { collection: "SUNLIT TABLE", name: "사이드 플레이트", regular: "45,000", price: "36,000", family: "sunlit", files: ["side_plate_blue", "side_plate_white", "side_plate_yellow"], colors: ["blue", "white", "yellow"] },
  { collection: "DEEP BLUE LINE", name: "디너 플레이트", regular: "45,000", price: "36,000", family: "deep_blue", files: ["dinner_plate_blue", "dinner_plate_white"], colors: ["navy", "white"] },
  { collection: "DEEP BLUE LINE", name: "면기", regular: "50,000", price: "40,000", family: "deep_blue", files: ["cereal_bowl_blue", "cereal_bowl_white"], colors: ["navy", "white"] },
  { collection: "DEEP BLUE LINE", name: "머그컵 330ml", regular: "70,000", price: "56,000", family: "deep_blue", files: ["coffee_cup_blue", "coffee_cup_white"], colors: ["navy", "white"] },
  { collection: "DEEP BLUE LINE", name: "티 포트", regular: "85,000", price: "68,000", family: "deep_blue", files: ["teapot_blue", "teapot_white"], colors: ["navy", "white"] },
  { collection: "DEEP BLUE LINE", name: "파스타 볼", regular: "45,000", price: "36,000", family: "deep_blue", files: ["pasta_bowl_blue", "pasta_bowl_white"], colors: ["navy", "white"] },
  { collection: "DEEP BLUE LINE", name: "사각 플레이트", regular: "39,000", price: "35,000", family: "deep_blue", files: ["square_plate_blue", "square_plate_white"], colors: ["navy", "white"] },
  { collection: "DEEP BLUE LINE", name: "오발 플레이트", regular: "45,000", price: "41,000", family: "deep_blue", files: ["oval_plate_blue", "oval_plate_white"], colors: ["navy", "white"] },
  { collection: "DEEP BLUE LINE", name: "머그 컵", regular: "35,000", price: "31,000", family: "deep_blue", files: ["mug_blue", "mug_white"], colors: ["navy", "white"] },
  { collection: "DEEP BLUE LINE", name: "한식 & 양식 커트러리 세트", regular: "65,000", price: "52,000", family: "cutlery", files: ["cutlery_1"], colors: ["blue"] },
  { collection: "DEEP BLUE LINE", name: "클래식 디너 커트러리 세트", regular: "55,000", price: "44,000", family: "cutlery", files: ["cutlery_2"], colors: ["yellow"] },
  { collection: "DEEP BLUE LINE", name: "스틸 포크 & 나이프 세트", regular: "45,000", price: "36,000", family: "cutlery", files: ["cutlery_3"], colors: ["white"] },
  { collection: "DEEP BLUE LINE", name: "디저트 커트러리 세트", regular: "35,000", price: "28,000", family: "cutlery", files: ["cutlery_4"], colors: ["white"] }
];

// 상품 색상에 맞는 이미지 파일 경로를 만듭니다.
function getProductImagePath(product, file) {
  if (product.family === "cutlery") return `bayedit_images/cutlery/${file}.jpg`;
  if (product.family === "soft") return `bayedit_images/soft_shore/soft_shore_${file}.jpg`;
  if (product.family === "sunlit") return `bayedit_images/sunlit_table/sunlit_table_${file}.jpg`;
  return `bayedit_images/deep_blue_line/deep_blue_${file}.jpg`;
}

// 상품명과 종류를 기준으로 카테고리를 정합니다.
function getProductCategory(product) {
  if (product.family === "cutlery") return "cutlery";
  if (/볼|면기/.test(product.name)) return "bowls";
  if (/플레이트/.test(product.name)) return "plates";
  if (/머그|컵/.test(product.name)) return "cups";
  return "other";
}

// 선택한 카테고리와 정렬 순서를 상품 목록에 반영합니다.
function updateShopCatalog() {
  const productList = document.querySelector("[data-shop-products]");
  if (!productList) return;

  const activeFilter = document.querySelector("[data-category-filter][aria-pressed='true']")?.dataset.categoryFilter || "all";
  const sortMode = document.querySelector("[data-shop-sort]")?.value || "featured";
  const cards = Array.from(productList.querySelectorAll("[data-product-card]"));

  cards.forEach((card) => {
    card.hidden = activeFilter !== "all" && card.dataset.category !== activeFilter;
  });

  if (sortMode === "featured") {
    cards.sort((first, second) => Number(first.dataset.order) - Number(second.dataset.order));
  } else {
    cards.sort((first, second) => {
      if (sortMode === "price-asc") return Number(first.dataset.price) - Number(second.dataset.price);
      if (sortMode === "price-desc") return Number(second.dataset.price) - Number(first.dataset.price);
      return first.querySelector(".shop-product__name").textContent.localeCompare(second.querySelector(".shop-product__name").textContent, "ko");
    });
  }
  cards.forEach((card) => productList.append(card));
}

// URL에 포함된 카테고리 ID로 해당 상품 필터를 선택합니다.
function activateShopCategoryFromHash() {
  const targetId = decodeURIComponent(window.location.hash.slice(1));
  const hashCategories = { all: "all", bowls: "bowls", plates: "plates", cups: "cups", mugs: "cups", cutlery: "cutlery" };
  const category = hashCategories[targetId];
  if (category) {
    setShopCategory(category);
    return;
  }

  if (targetId === "tableware" || targetId === "all-pieces") {
    setShopCategory("all");
  }
}

// 지정한 상품 카테고리를 선택하고 해당 상품만 표시합니다.
function setShopCategory(category) {
  document.querySelectorAll("[data-category-filter]").forEach((button) => {
    const isActive = button.dataset.categoryFilter === category;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  updateShopCatalog();
}

// 누른 카테고리에 맞춰 상품을 필터링합니다.
function handleCategoryFilter(event) {
  setShopCategory(event.currentTarget.dataset.categoryFilter);
}
// 상품 정보를 카드와 색상 선택 버튼으로 출력합니다.
function renderShopProducts() {
  const productList = document.querySelector("[data-shop-products]");
  if (!productList) return;

  productList.innerHTML = shopProducts.map((product, index) => {
    const variantImages = product.files.map((file) => getProductImagePath(product, file));
    const firstImage = variantImages[0];
    const productCategory = getProductCategory(product);
    const productPrice = Number(product.price.replace(/,/g, ""));
    const swatches = product.colors.map((color, index) => `
      <button class="shop-product__swatch shop-product__swatch--${color}" type="button" data-image="${variantImages[index]}" aria-label="${product.name} ${color} 색상 보기" aria-pressed="${index === 0}"${index === 0 ? ' data-default="true"' : ""}></button>
    `).join("");

    return `
      <li class="shop-product" data-product-card data-category="${productCategory}" data-price="${productPrice}" data-order="${index}">
        <a class="shop-product__image-link" href="#product-${product.family}-${product.name}" aria-label="${product.name} 상품 보기">
          <img class="shop-product__image" src="${firstImage}" alt="${product.collection} ${product.name}" loading="lazy">
        </a>
        <div class="shop-product__swatches" role="group" aria-label="${product.name} 색상">
          ${swatches}
        </div>
        <p class="shop-product__collection">${product.collection}</p>
        <h3 class="shop-product__name">${product.name}</h3>
        <p class="shop-product__price"><span class="shop-product__regular-price">정상가 ${product.regular}원</span><span class="shop-product__sale-price">판매가 ${product.price}원</span></p>
      </li>
    `;
  }).join("");

  document.querySelectorAll("[data-category-filter]").forEach((button) => {
    button.addEventListener("click", handleCategoryFilter);
  });
  document.querySelector("[data-shop-sort]")?.addEventListener("change", updateShopCatalog);
  productList.addEventListener("pointerover", handleProductSwatchHover);
  productList.addEventListener("focusin", handleProductSwatchHover);
  productList.addEventListener("pointerout", resetProductImage);
  productList.addEventListener("focusout", resetProductImage);
  updateShopCatalog();
  activateShopCategoryFromHash();
}

// 가리키거나 포커스한 색상 이미지로 해당 상품 사진을 바꿉니다.
function handleProductSwatchHover(event) {
  const swatch = event.target.closest(".shop-product__swatch");
  if (!swatch) return;

  const card = swatch.closest("[data-product-card]");
  const image = card.querySelector(".shop-product__image");
  animateProductImage(image, swatch.dataset.image);
  card.querySelectorAll(".shop-product__swatch").forEach((button) => {
    button.setAttribute("aria-pressed", String(button === swatch));
  });
}

// 색상 변경 시 새 이미지를 준비한 뒤 짧게 페이드 전환합니다.
function animateProductImage(image, imagePath) {
  if (image.getAttribute("src") === imagePath) return;
  if (!window.gsap || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    image.src = imagePath;
    return;
  }

  image.dataset.requestedImage = imagePath;
  window.gsap.killTweensOf(image);
  window.gsap.to(image, {
    autoAlpha: 0.35,
    duration: 0.12,
    onComplete: () => {
      const preloadedImage = new Image();
      let didShowImage = false;
      const showImage = () => {
        if (didShowImage || image.dataset.requestedImage !== imagePath) return;
        didShowImage = true;
        image.src = imagePath;
        window.gsap.to(image, { autoAlpha: 1, duration: 0.22, ease: "power1.out" });
      };
      preloadedImage.onload = showImage;
      preloadedImage.onerror = showImage;
      preloadedImage.src = imagePath;
      if (preloadedImage.complete) showImage();
    }
  });
}

// 색상 선택 영역에서 벗어나면 상품 기본 이미지로 되돌립니다.
function resetProductImage(event) {
  const card = event.target.closest("[data-product-card]");
  if (!card) return;
  if ((event.type === "focusout" || event.type === "pointerout") && card.contains(event.relatedTarget)) return;

  const defaultSwatch = card.querySelector('[data-default="true"]');
  if (!defaultSwatch) return;
  animateProductImage(card.querySelector(".shop-product__image"), defaultSwatch.dataset.image);
  card.querySelectorAll(".shop-product__swatch").forEach((button) => {
    button.setAttribute("aria-pressed", String(button === defaultSwatch));
  });
}

// 페이지 진입과 스크롤 위치에 맞춰 Shop 요소를 부드럽게 나타냅니다.
function setupShopAnimations() {
  if (!window.gsap || !window.ScrollTrigger || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);
  const motionDistance = window.matchMedia("(max-width: 600px)").matches ? 12 : 24;

  gsap.fromTo(".shop-hero__title",
    { autoAlpha: 0, y: motionDistance },
    { autoAlpha: 1, y: 0, duration: 0.9, ease: "power2.out", delay: 0.12 }
  );

  gsap.fromTo([".shop-intro__heading", ".shop-intro__description"],
    { autoAlpha: 0, y: motionDistance * 0.8 },
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.7,
      stagger: 0.14,
      ease: "power2.out",
      scrollTrigger: { trigger: ".shop-intro", start: "top 82%", once: true }
    }
  );

  gsap.fromTo(".shop-product",
    { autoAlpha: 0, y: motionDistance * 0.8 },
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.65,
      stagger: 0.045,
      ease: "power2.out",
      scrollTrigger: { trigger: ".shop-products", start: "top 86%", once: true }
    }
  );

  gsap.fromTo(".shop-feature__image",
    { autoAlpha: 0, x: -motionDistance },
    {
      autoAlpha: 1,
      x: 0,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: { trigger: ".shop-feature", start: "top 78%", once: true }
    }
  );
  gsap.fromTo(".shop-feature__copy",
    { autoAlpha: 0, x: motionDistance },
    {
      autoAlpha: 1,
      x: 0,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: { trigger: ".shop-feature", start: "top 78%", once: true }
    }
  );
}

document.addEventListener("DOMContentLoaded", () => {
  renderShopProducts();
  window.addEventListener("hashchange", activateShopCategoryFromHash);
  setupShopAnimations();
});







