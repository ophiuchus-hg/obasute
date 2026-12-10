// ==========================================
// エントリーポイント
// 各モジュールを import し、DOMContentLoaded で初期化を実行
// ==========================================

import { legendData } from "./data/legend.js";
import { galleries } from "./data/galleries.js";
import { renderGallery } from "./components/gallery.js";
import { renderTraining } from "./components/training.js";
import { renderPeopleAndLinks } from "./components/people.js";
import { initBooklet } from "./components/booklet.js";
import { initScrollspy } from "./components/scrollspy.js";
import { initHero, initMobileMenu } from "./components/hero.js";
import { initRevealAnimations } from "./components/reveal.js";
import { initTheme } from "./components/theme.js";
import { openLightbox } from "./components/lightbox.js";

// 伝説のテキスト描画
function renderLegend() {
  const legendBody = document.querySelector("#legendBody");
  if (!legendBody) return;
  
  legendBody.innerHTML = "";
  
  const lines = legendData.split("\n");
  lines.forEach((line) => {
    if (line.trim() === "") {
      const p = document.createElement("p");
      p.style.minHeight = "1em";
      legendBody.appendChild(p);
      return;
    }
    
    const p = document.createElement("p");
    p.textContent = line;
    legendBody.appendChild(p);
    
    // お触れの立て札シーン
    if (line.includes("［六十になったとしよりは山に捨てること］")) {
      const imgContainer = document.createElement("div");
      imgContainer.className = "legend-image-container";
      
      const img = document.createElement("img");
      img.src = "assets/legend_ofure.jpg";
      img.alt = "お触れの立て札を見る村人たち";
      img.className = "legend-image";
      img.style.cursor = "pointer";
      img.addEventListener("click", () => {
        openLightbox({ src: "assets/legend_ofure.jpg", alt: "お触れの立て札を見る村人たち" }, "legend");
      });
      imgContainer.appendChild(img);
      
      const caption = document.createElement("div");
      caption.className = "legend-image-caption";
      caption.textContent = "お触れの立て札を見る村人たち";
      imgContainer.appendChild(caption);
      
      legendBody.appendChild(imgContainer);
    }
    
    // 母親を背負って山を登るシーン
    if (line.includes("多平はたみぉおぶって、ただ黙々と山道登ってった。")) {
      const imgContainer = document.createElement("div");
      imgContainer.className = "legend-image-container";
      
      const img = document.createElement("img");
      img.src = "assets/legend_mountain.jpg";
      img.alt = "母親を背負って山を登る多平";
      img.className = "legend-image";
      img.style.cursor = "pointer";
      img.addEventListener("click", () => {
        openLightbox({ src: "assets/legend_mountain.jpg", alt: "母親を背負って山を登る多平" }, "legend");
      });
      imgContainer.appendChild(img);
      
      const caption = document.createElement("div");
      caption.className = "legend-image-caption";
      caption.textContent = "母親を背負って山を登る多平";
      imgContainer.appendChild(caption);
      
      legendBody.appendChild(imgContainer);
    }
  });
}

// 語り部写真ギャラリーの初期化
function initKataribeGallery() {
  const mainImg = document.querySelector("#kataribeMainImg");
  const subImg1 = document.querySelector("#kataribeSubImg1");
  const subImg2 = document.querySelector("#kataribeSubImg2");
  
  if (mainImg) {
    mainImg.addEventListener("click", () => {
      openLightbox({ src: "kataribe.jpg", alt: "更級かたりべの会の皆様" }, "kataribe");
    });
  }
  if (subImg1) {
    subImg1.addEventListener("click", () => {
      openLightbox({ src: "kataribe1.jpg", alt: "語り部と演奏の様子" }, "kataribe");
    });
  }
  if (subImg2) {
    subImg2.addEventListener("click", () => {
      openLightbox({ src: "kataribe2.jpg", alt: "語り部の姨捨伝説イラスト" }, "kataribe");
    });
  }
}

// 謡曲写真ギャラリーの初期化
function initNohGallery() {
  const posterImg = document.querySelector("#nohPosterImg");
  const moonImg = document.querySelector("#nohMoonImg");
  const himebotaruImg = document.querySelector("#nohHimebotaruImg");
  
  if (posterImg) {
    posterImg.addEventListener("click", () => {
      openLightbox({ src: "assets/noh_poster.jpg", alt: "謡曲「姨捨」イメージ（秋乃月とシテ）" }, "noh");
    });
  }
  if (moonImg) {
    moonImg.addEventListener("click", () => {
      openLightbox({ src: "assets/noh_moon.jpg", alt: "更級の満月と歴史的建造物（煙突と赤レンガ）" }, "noh");
    });
  }
  if (himebotaruImg) {
    himebotaruImg.addEventListener("click", () => {
      openLightbox({ src: "assets/noh_himebotaru.png", alt: "冠着山の姫ボタル（発光）" }, "noh");
    });
  }
}


// 作品紹介ギャラリーの初期化
function initWorksGallery() {
  const container = document.querySelector("#worksGallery");
  const worksSections = galleries.works || [];
  if (!container || !worksSections.length) return;

  container.replaceChildren(
    ...worksSections
      .filter((section) => section.photos && section.photos.length > 0)
      .map((section) => {
        const coverPhoto = section.photos[0];
        const totalCount = section.photos.length;

        const article = document.createElement("article");
        article.className = "work-thumb-item reveal-card";

        const heading = document.createElement("h3");
        heading.className = "work-group-title";
        heading.textContent = section.keyword;

        const card = document.createElement("div");
        card.className = "work-card";

        // 初期表示（代表サムネイル1枚）
        const coverView = document.createElement("div");
        coverView.className = "work-cover-view";

        const coverButton = document.createElement("button");
        coverButton.type = "button";
        coverButton.className = "work-thumb-button";
        coverButton.setAttribute(
          "aria-label",
          totalCount > 1
            ? `${section.keyword}（全${totalCount}点）のサムネイル一覧を表示`
            : `${section.keyword}を拡大表示`
        );
        if (totalCount > 1) {
          coverButton.setAttribute("aria-expanded", "false");
        }

        const coverFrame = document.createElement("span");
        coverFrame.className = "work-thumb-frame";

        const coverImg = document.createElement("img");
        coverImg.src = coverPhoto.src;
        coverImg.alt = coverPhoto.alt;
        coverImg.loading = "lazy";

        const coverHint = document.createElement("span");
        coverHint.className = "work-thumb-hint";
        coverHint.textContent = totalCount > 1 ? `全${totalCount}点・クリックで一覧表示` : "クリックで拡大";

        coverFrame.append(coverImg, coverHint);

        const coverCaption = document.createElement("span");
        coverCaption.className = "work-thumb-caption";
        coverCaption.textContent = coverPhoto.alt;

        coverButton.append(coverFrame, coverCaption);
        coverView.append(coverButton);
        card.append(coverView);

        // 複数作品がある場合：クリックで全サムネイルを展開し、各サムネイルクリックで拡大表示
        if (totalCount > 1) {
          const expandedView = document.createElement("div");
          expandedView.className = "work-expanded-view";
          expandedView.hidden = true;

          const expandedHeader = document.createElement("div");
          expandedHeader.className = "work-expanded-header";

          const expandedLead = document.createElement("span");
          expandedLead.className = "work-expanded-lead";
          expandedLead.textContent = `全${totalCount}点（各画像をクリックすると拡大表示されます）`;

          const collapseBtn = document.createElement("button");
          collapseBtn.type = "button";
          collapseBtn.className = "work-collapse-button";
          collapseBtn.textContent = "閉じる";
          collapseBtn.addEventListener("click", () => {
            article.classList.remove("is-expanded");
            expandedView.hidden = true;
            coverView.hidden = false;
            coverButton.setAttribute("aria-expanded", "false");
          });

          expandedHeader.append(expandedLead, collapseBtn);

          const expandedGrid = document.createElement("div");
          expandedGrid.className = "work-expanded-grid";

          section.photos.forEach((photo) => {
            const thumbBtn = document.createElement("button");
            thumbBtn.type = "button";
            thumbBtn.className = "work-thumb-button work-expanded-thumb";
            thumbBtn.setAttribute("aria-label", `${photo.alt}を拡大表示`);

            const frame = document.createElement("span");
            frame.className = "work-thumb-frame";

            const img = document.createElement("img");
            img.src = photo.src;
            img.alt = photo.alt;
            img.loading = "lazy";

            const hint = document.createElement("span");
            hint.className = "work-thumb-hint";
            hint.textContent = "クリックで拡大";

            frame.append(img, hint);

            const caption = document.createElement("span");
            caption.className = "work-thumb-caption";
            caption.textContent = photo.alt;

            thumbBtn.append(frame, caption);
            thumbBtn.addEventListener("click", () => openLightbox(photo, "works", section.photos));
            expandedGrid.append(thumbBtn);
          });

          expandedView.append(expandedHeader, expandedGrid);
          card.append(expandedView);

          coverButton.addEventListener("click", () => {
            article.classList.add("is-expanded");
            coverView.hidden = true;
            expandedView.hidden = false;
            coverButton.setAttribute("aria-expanded", "true");
          });
        } else {
          coverButton.addEventListener("click", () => openLightbox(coverPhoto, "works", section.photos));
        }

        if (section.author || section.date) {
          const meta = document.createElement("div");
          meta.className = "work-meta";

          if (section.author) {
            const author = document.createElement("p");
            author.className = "work-author";
            author.textContent = section.author;
            meta.append(author);
          }

          if (section.date) {
            const date = document.createElement("time");
            date.className = "work-date";
            date.dateTime = section.date.replace(/\//g, "-");
            date.textContent = section.date;
            meta.append(date);
          }

          card.append(meta);
        }

        article.append(heading, card);
        return article;
      })
  );
}


document.addEventListener("DOMContentLoaded", () => {
  // 0. テーマ切り替えの初期化
  initTheme();

  // 1. ヒーロー画像の初期化
  initHero();

  // 2. 姨捨伝説の描画
  renderLegend();

  // 2.5 語り部写真ギャラリーの初期化
  initKataribeGallery();

  // 2.7 謡曲写真ギャラリーの初期化
  initNohGallery();

  // 3. 里宮ギャラリーの描画
  renderGallery("shrine", "#shrineGallery");

  // 4. 修験道の描画
  renderTraining();
  renderGallery("training", "#trainingGallery", "college");

  // 5. 冠着大学ギャラリーの描画
  renderGallery("college", "#collegeGallery", "college");

  // 6. 人々の描画
  renderPeopleAndLinks();

  // 6.5 作品紹介ギャラリーの初期化
  initWorksGallery();

  // 7. ブックレットリーダーのセットアップ
  initBooklet();

  // 8. スティッキーヘッダー & Scrollspyのセットアップ
  initScrollspy();

  // 9. モバイルメニューの初期化
  initMobileMenu();

  // 10. スクロール演出の初期化
  initRevealAnimations();
});


