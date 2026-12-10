// Scrollspy と スティッキーヘッダー

export function initScrollspy() {
  const sections = document.querySelectorAll(".section-content, .section-sub-block, .hero");
  const navLinks = document.querySelectorAll(".nav-link");
  const header = document.querySelector("#siteHeader");
  let lastActiveId = ""; // 前回のアクティブなIDを記憶

  window.addEventListener("scroll", () => {
    let currentId = "";
    const headerHeight = header ? header.offsetHeight : 80;
    const scrollPosition = window.scrollY + headerHeight + 20; // ヘッダーの実際の高さを考慮したオフセット

    // ヘッダーのスクロール時のクラス制御
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 50);
    }

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const sectionHeight = rect.height;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        // セクションのIDが hero の場合は、何もアクティブにしない（または最初のブックレット）
        if (section.id && section.id !== "top") {
          currentId = `#${section.id}`;
        }
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      const isActive = href === currentId;
      link.classList.toggle("active", isActive);

      // モバイル時にアクティブなタブが切り替わった瞬間のみ、自動スクロールで表示位置に持ってくる
      if (isActive && currentId !== lastActiveId && window.innerWidth < 900) {
        link.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    });

    lastActiveId = currentId;
  }, { passive: true });

  // スムーズスクロールイベントの紐付け（横方向のズレを防ぐため、縦方向のみスクロール）
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        const htmlStyles = window.getComputedStyle(document.documentElement);
        const scrollPaddingTop = parseInt(htmlStyles.scrollPaddingTop) || 0;
        const headerHeight = header ? header.offsetHeight : scrollPaddingTop;
        const offset = Math.max(scrollPaddingTop, headerHeight);
        const targetY = (window.scrollY || window.pageYOffset) + targetSection.getBoundingClientRect().top - offset;

        window.scrollTo({
          top: targetY,
          behavior: "smooth"
        });
      }
    });
  });
}
