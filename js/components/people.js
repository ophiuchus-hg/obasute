// 人々とリンクの描画

import { peopleData, linksData } from "../data/people.js";
import { openLightbox } from "./lightbox.js";

function setupImageLightbox(img, src, alt) {
  img.style.cursor = "zoom-in";
  img.addEventListener("click", (e) => {
    e.stopPropagation();
    e.preventDefault();
    openLightbox({ src, alt }, "people");
  });
}

let articleModalInitialized = false;

function openArticleModal(detail) {
  const modal = document.querySelector("#articleModal");
  const titleEl = document.querySelector("#articleModalTitle");
  const bodyEl = document.querySelector("#articleModalBody");
  const closeBtn = document.querySelector("#articleModalClose");
  if (!modal || !titleEl || !bodyEl) return;

  if (!articleModalInitialized) {
    articleModalInitialized = true;
    if (closeBtn) {
      closeBtn.addEventListener("click", () => modal.close());
    }
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.close();
    });
    modal.addEventListener("close", () => {
      document.body.style.overflow = "";
    });
  }

  if (detail.title) {
    titleEl.textContent = detail.title;
    titleEl.hidden = false;
    modal.setAttribute("aria-labelledby", "articleModalTitle");
    modal.removeAttribute("aria-label");
  } else {
    titleEl.textContent = "";
    titleEl.hidden = true;
    modal.removeAttribute("aria-labelledby");
    modal.setAttribute("aria-label", detail.introHeading || "詳細情報");
  }
  bodyEl.replaceChildren();

  if ((detail.introHeading || (detail.intro && detail.intro.length))) {
    const introSection = document.createElement("section");
    introSection.className = "article-modal-section";

    if (detail.introHeading) {
      const h4 = document.createElement("h4");
      h4.textContent = detail.introHeading;
      introSection.append(h4);
    }

    if (detail.intro && detail.intro.length) {
      const introDiv = document.createElement("div");
      introDiv.className = "article-modal-intro";
      detail.intro.forEach((line) => {
        const p = document.createElement("p");
        p.textContent = line;
        introDiv.append(p);
      });
      introSection.append(introDiv);
    }

    bodyEl.append(introSection);
  }

  if (detail.sections && detail.sections.length) {
    detail.sections.forEach((sec) => {
      const sectionEl = document.createElement("section");
      sectionEl.className = "article-modal-section";

      const h4 = document.createElement("h4");
      h4.textContent = sec.heading;
      sectionEl.append(h4);

      if (sec.items && sec.items.length) {
        const ul = document.createElement("ul");
        ul.className = "article-modal-list";
        sec.items.forEach((text) => {
          const li = document.createElement("li");
          li.textContent = text;
          ul.append(li);
        });
        sectionEl.append(ul);
      }

      bodyEl.append(sectionEl);
    });
  }

  if (detail.images && detail.images.length) {
    const galleryDiv = document.createElement("div");
    galleryDiv.className = "article-modal-images";
    detail.images.forEach((imgData) => {
      const figure = document.createElement("figure");
      figure.className = "article-modal-figure";

      const img = document.createElement("img");
      img.src = imgData.src;
      img.alt = imgData.caption || detail.title || "";
      img.loading = "lazy";

      const caption = document.createElement("figcaption");
      caption.textContent = imgData.caption || "";

      figure.append(img, caption);
      galleryDiv.append(figure);
    });
    bodyEl.append(galleryDiv);
  }

  bodyEl.scrollTop = 0;
  modal.showModal();
  document.body.style.overflow = "hidden";
}

export function renderPeopleAndLinks() {
  const peopleContainer = document.querySelector("#peopleItems");
  const linksContainer = document.querySelector("#linksItems");

  if (peopleContainer) {
    peopleContainer.replaceChildren(
      ...peopleData.map((item) => {
        const li = document.createElement("li");
        li.className = "related-link-item";

        const container = item.url ? document.createElement("a") : document.createElement("div");
        if (item.url) {
          container.href = item.url;
          container.target = "_blank";
          container.rel = "noopener noreferrer";
        } else {
          container.className = "related-link-static";
        }

        const title = document.createElement("strong");
        title.textContent = item.title;
        container.append(title);

        if (item.img) {
          const img = document.createElement("img");
          img.src = item.img;
          img.alt = (item.imgAlts && item.imgAlts[0]) || `${item.title}`;
          img.className = "related-link-img";
          if (item.detailModal) {
            img.style.cursor = "pointer";
            img.setAttribute("role", "button");
            img.setAttribute("tabindex", "0");
            img.setAttribute("aria-label", `${item.title}の詳しい紹介を表示`);
            img.addEventListener("click", (e) => {
              e.stopPropagation();
              e.preventDefault();
              openArticleModal(item.detailModal);
            });
            img.addEventListener("keydown", (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openArticleModal(item.detailModal);
              }
            });
          } else {
            setupImageLightbox(img, item.img, img.alt);
          }
          container.append(img);
        } else if (item.imgs && item.imgs.length >= 2) {
          if (item.title.includes("ずくなし農園")) {
            const logoContainer = document.createElement("div");
            logoContainer.className = "zukunashi-logo-container";

            const sara2Img = document.createElement("img");
            sara2Img.src = item.imgs[1];
            sara2Img.alt = "さらしなの里";
            sara2Img.className = "sara2-img";

            const sara1Img = document.createElement("img");
            sara1Img.src = item.imgs[0];
            sara1Img.alt = "Zukunashi Farm";
            sara1Img.className = "sara1-img";

            logoContainer.append(sara2Img, sara1Img);
            container.append(logoContainer);
          } else if (item.title.includes("金井農園")) {
            const logoContainer = document.createElement("div");
            logoContainer.className = "kanai-logo-container";

            const flowerImg = document.createElement("img");
            flowerImg.src = item.imgs[0];
            flowerImg.alt = "リンゴの花";
            flowerImg.className = "kanai-flower-img";

            const logoImg = document.createElement("img");
            logoImg.src = item.imgs[1];
            logoImg.alt = "金井農園";
            logoImg.className = "kanai-logo-img";

            logoContainer.append(flowerImg, logoImg);
            container.append(logoContainer);
          } else {
            const img1 = document.createElement("img");
            img1.src = item.imgs[0];
            img1.alt = (item.imgAlts && item.imgAlts[0]) || `${item.title}`;
            img1.className = "related-link-img";
            setupImageLightbox(img1, item.imgs[0], img1.alt);
            container.append(img1);
          }
        }

        if (item.description) {
          const desc = document.createElement("span");
          const escaped = item.description
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");
          const parsed = escaped.replace(
            /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
            '<a href="$2" target="_blank" rel="noopener noreferrer" class="desc-link">$1</a>'
          );
          desc.innerHTML = parsed;
          container.append(desc);
        }

        if (item.detailModal) {
          const detailBtn = document.createElement("button");
          detailBtn.type = "button";
          detailBtn.className = "people-detail-trigger";
          detailBtn.textContent = "詳しい紹介を見る";
          detailBtn.addEventListener("click", () => openArticleModal(item.detailModal));
          container.append(detailBtn);
        }

        if (item.imgs && item.imgs.length >= 2 && !item.title.includes("ずくなし農園") && !item.title.includes("金井農園")) {
          for (let i = 1; i < item.imgs.length; i++) {
            const img = document.createElement("img");
            img.src = item.imgs[i];
            img.alt = (item.imgAlts && item.imgAlts[i]) || `${item.title} ${i + 1}`;
            img.className = "related-link-img";
            img.style.marginTop = "12px";
            setupImageLightbox(img, item.imgs[i], img.alt);
            container.append(img);
          }
        }
        li.append(container);
        return li;
      })
    );
  }

  if (linksContainer) {
    linksContainer.replaceChildren(
      ...linksData.map((item) => {
        const li = document.createElement("li");
        li.className = "related-link-item";

        const container = document.createElement("a");
        container.href = item.url;
        container.target = "_blank";
        container.rel = "noopener noreferrer";

        const title = document.createElement("strong");
        title.textContent = item.title;

        const desc = document.createElement("span");
        desc.textContent = item.description;

        container.append(title, desc);
        li.append(container);
        return li;
      })
    );
  }
}
