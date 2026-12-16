
const profileName = document.getElementById("profile-name");
const profileRole = document.getElementById("profile-role");
const profileBio = document.getElementById("profile-bio");
const profileLinks = document.getElementById("profile-links");
const skillsSection = document.getElementById("skills");
const skillsList = document.getElementById("skills-list");
const historySection = document.getElementById("history");
const historyList = document.getElementById("history-list");
const aboutSection = document.getElementById("about");
const aboutList = document.getElementById("about-list");

const worksFilterStatus = document.getElementById("works-filter-status");
const sidebarWorks = document.getElementById("sidebar-works");
const listEl = document.getElementById("works-list");
const detailSection = document.getElementById("work-detail");
const detailTitle = document.getElementById("detail-title");
const detailMeta = document.getElementById("detail-meta");
const detailSummary = document.getElementById("detail-summary");
const detailOriginWrap = document.getElementById("detail-origin-wrap");
const detailOrigin = document.getElementById("detail-origin");
const detailCommitmentWrap = document.getElementById("detail-commitment-wrap");
const detailCommitment = document.getElementById("detail-commitment");
const detailRoleWrap = document.getElementById("detail-role-wrap");
const detailRole = document.getElementById("detail-role");
const detailMedia = document.getElementById("detail-media");
const detailStoryWrap = document.getElementById("detail-story-wrap");
const detailStoryTitle = document.getElementById("detail-story-title");
const detailStory = document.getElementById("detail-story");
const detailTechAreasWrap = document.getElementById("detail-tech-areas-wrap");
const detailTechAreas = document.getElementById("detail-tech-areas");
const detailChallengesWrap = document.getElementById("detail-challenges-wrap");
const detailChallenges = document.getElementById("detail-challenges");
const detailChallengesCount = document.getElementById("detail-challenges-count");
const detailHighlightsWrap = document.getElementById("detail-highlights-wrap");
const detailHighlights = document.getElementById("detail-highlights");
const detailHighlightsCount = document.getElementById("detail-highlights-count");
const detailLinksWrap = document.getElementById("detail-links-wrap");
const detailLinks = document.getElementById("detail-links");
const closeBtn = document.getElementById("close-detail");
const closeBtnTop = document.getElementById("close-detail-top");
const lightbox = document.getElementById("media-lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

/**
 * テキスト付きの段落要素を生成する
 * @param {string} text
 * @returns {HTMLParagraphElement}
 */
function createTextParagraph(text) {
  const p = document.createElement("p");
  p.textContent = text;
  return p;
}

/**
 * http(s) / mailto または安全な相対パスかどうかを判定する
 * @param {unknown} rawUrl
 * @returns {boolean}
 */
function isSafeUrl(rawUrl) {
  if (typeof rawUrl !== "string") return false;
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  if (/^(javascript|data|vbscript):/i.test(trimmed)) return false;
  if (/^(https?:\/\/|mailto:)/i.test(trimmed)) return true;
  return !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed);
}

/**
 * YouTube URL から動画 ID を抽出する（非該当時は null）
 * @param {string} url
 * @returns {string | null}
 */
function extractYouTubeId(url) {
  const match = url.trim().match(
    /^https?:\/\/(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

/**
 * 拡大表示ライトボックスを開く
 * @param {string} src
 * @param {string} alt
 * @param {string} [caption]
 */
function openLightbox(src, alt, caption) {
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = src;
  lightboxImg.alt = alt || "";
  if (lightboxCaption) {
    lightboxCaption.textContent = caption || "";
    lightboxCaption.hidden = !caption;
  }
  lightbox.hidden = false;
}

/**
 * 拡大表示ライトボックスを閉じる
 */
function closeLightbox() {
  if (!lightbox || !lightboxImg) return;
  lightbox.hidden = true;
  lightboxImg.src = "";
}

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}
if (lightbox) {
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const mobilePreviewModal = document.getElementById("mobile-preview-modal");
  if (mobilePreviewModal && !mobilePreviewModal.hidden) {
    closeMobilePreview();
    return;
  }
  if (lightbox && !lightbox.hidden) {
    closeLightbox();
    return;
  }
  if (detailSection && !detailSection.hidden) {
    closeDetail();
  }
});

/**
 * 技術タグのバッジ群を生成する（maxCount 指定時は超過分を +N で表示）
 * @param {string[] | undefined} techList
 * @param {number} [maxCount]
 * @returns {HTMLDivElement | null}
 */
function createTechBadges(techList, maxCount) {
  const items = Array.isArray(techList) ? techList.filter(Boolean) : [];
  if (items.length === 0) return null;

  const wrap = document.createElement("div");
  wrap.className = "tech-badges";

  const visible = typeof maxCount === "number" && maxCount > 0 ? items.slice(0, maxCount) : items;
  visible.forEach((tech) => {
    const badge = document.createElement("span");
    badge.className = "tech-badge";
    badge.textContent = tech;
    wrap.appendChild(badge);
  });

  if (visible.length < items.length) {
    const more = document.createElement("span");
    more.className = "tech-badge tech-badge-more";
    more.textContent = `+${items.length - visible.length}`;
    wrap.appendChild(more);
  }

  return wrap;
}

/**
 * 作品の技術配列が指定スキルと一致するか判定する
 * @param {WorkItem} work
 * @param {string} skillName
 * @returns {boolean}
 */
function doesWorkMatchSkill(work, skillName) {
  const target = skillName.trim().toLowerCase();
  if (!target || !work || !Array.isArray(work.tech)) return false;

  return work.tech.some((rawTech) => {
    const t = String(rawTech).trim().toLowerCase();
    if (t === target) return true;
    if (t.startsWith(target)) {
      const next = t.charAt(target.length);
      if (next === " " || next === "(" || next === "/" || /[0-9]/.test(next)) {
        return true;
      }
    }
    if (target === "sol2" && t.includes("sol2")) return true;
    if (target === "dear imgui" && t.includes("imgui")) return true;
    return false;
  });
}

/**
 * 指定スキルを使う登録作品が 1 件以上あるか判定する
 * @param {string} skillName
 * @returns {boolean}
 */
function hasMatchingWorks(skillName) {
  const worksList = typeof WORKS !== "undefined" && Array.isArray(WORKS) ? WORKS : [];
  return worksList.some((w) => doesWorkMatchSkill(w, skillName));
}

let activeSkillFilter = null;

/**
 * スキル選択による作品カードのハイライト状態を更新する
 * @param {string | null} skillName
 */
function setSkillFilter(skillName) {
  activeSkillFilter = skillName || null;

  document.querySelectorAll(".skill-badge.is-linkable").forEach((btn) => {
    const isPressed = activeSkillFilter !== null && btn.dataset.skillName === activeSkillFilter;
    btn.setAttribute("aria-pressed", String(isPressed));
  });

  const worksList = typeof WORKS !== "undefined" && Array.isArray(WORKS) ? WORKS : [];
  const cards = listEl.querySelectorAll(".work-item");
  cards.forEach((card, idx) => {
    const work = worksList[idx];
    if (!activeSkillFilter) {
      card.classList.remove("is-matched", "is-dimmed");
      return;
    }
    const matched = doesWorkMatchSkill(work, activeSkillFilter);
    card.classList.toggle("is-matched", matched);
    card.classList.toggle("is-dimmed", !matched);
  });

  if (!worksFilterStatus) return;
  worksFilterStatus.textContent = "";
  if (!activeSkillFilter) {
    worksFilterStatus.hidden = true;
    return;
  }

  const label = document.createElement("span");
  label.textContent = `${activeSkillFilter} を使用している作品を強調表示中`;

  const clearBtn = document.createElement("button");
  clearBtn.type = "button";
  clearBtn.className = "btn-secondary filter-clear-btn";
  clearBtn.textContent = "解除";
  clearBtn.addEventListener("click", () => setSkillFilter(null));

  worksFilterStatus.append(label, clearBtn);
  worksFilterStatus.hidden = false;
}

/**
 * 一覧カード用のサムネイル枠（代表作かつ PC 表示時は自動再生動画ビューポート）を生成する
 * @param {WorkItem} work
 * @param {boolean} [isFeatured]
 * @returns {HTMLDivElement}
 */
function createWorkThumbnail(work, isFeatured) {
  const wrap = document.createElement("div");
  wrap.className = "work-thumb";

  const showPlaceholder = () => {
    wrap.textContent = "";
    const placeholder = document.createElement("div");
    placeholder.className = "work-thumb-placeholder";
    const label = document.createElement("span");
    label.textContent = "Screenshot Coming Soon";
    placeholder.appendChild(label);
    wrap.appendChild(placeholder);
  };

  const showImageThumb = () => {
    wrap.textContent = "";
    const thumbPath = work.media && work.media.thumbnail;
    if (isSafeUrl(thumbPath)) {
      const img = document.createElement("img");
      img.src = thumbPath.trim();
      img.alt = work.title ? `${work.title} のサムネイル` : "作品サムネイル";
      img.loading = "lazy";
      img.addEventListener("error", showPlaceholder);
      wrap.appendChild(img);
    } else {
      showPlaceholder();
    }
  };

  const videoPath = work.media && work.media.video;
  const isDesktop = window.matchMedia("(min-width: 768px)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canAutoPlayVideo =
    Boolean(isFeatured) &&
    isDesktop &&
    !reduceMotion &&
    isSafeUrl(videoPath) &&
    !extractYouTubeId(videoPath);

  if (canAutoPlayVideo) {
    const video = document.createElement("video");
    video.src = videoPath.trim();
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "metadata";
    const thumbPath = work.media && work.media.thumbnail;
    if (isSafeUrl(thumbPath)) {
      video.poster = thumbPath.trim();
    }
    video.addEventListener("error", showImageThumb);
    wrap.appendChild(video);

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              video.play().catch(() => {});
            } else {
              video.pause();
            }
          });
        },
        { threshold: 0.25 }
      );
      observer.observe(video);
    } else {
      video.play().catch(() => {});
    }
    return wrap;
  }

  showImageThumb();
  return wrap;
}

/**
 * フレームタイム実測値表示を生成する
 * @param {{ before?: string, after: string, note?: string } | undefined} frameTime
 * @returns {HTMLParagraphElement | null}
 */
function createFrameTimeLine(frameTime) {
  if (!frameTime || !frameTime.after) return null;
  const p = document.createElement("p");
  p.className = "work-frame-time";

  const val = document.createElement("code");
  val.className = "frame-time-val";
  val.textContent = frameTime.before
    ? `${frameTime.before} -> ${frameTime.after}`
    : frameTime.after;
  p.appendChild(val);

  if (frameTime.note) {
    const note = document.createElement("span");
    note.className = "frame-time-note";
    note.textContent = frameTime.note;
    p.appendChild(note);
  }
  return p;
}

/**
 * 実績一覧を描画する
 */
function renderWorks() {
  listEl.textContent = "";
  if (sidebarWorks) {
    sidebarWorks.textContent = "";
    sidebarWorks.hidden = true;
  }

  const worksList = typeof WORKS !== "undefined" && Array.isArray(WORKS) ? WORKS : [];
  if (worksList.length === 0) {
    listEl.appendChild(createTextParagraph("制作実績が登録されていません。"));
    return;
  }

  if (sidebarWorks) {
    const heading = document.createElement("p");
    heading.className = "sidebar-works-label";
    heading.textContent = "Works Index";
    sidebarWorks.appendChild(heading);

    const navList = document.createElement("div");
    navList.className = "sidebar-works-list";
    worksList.forEach((work) => {
      const linkBtn = document.createElement("button");
      linkBtn.type = "button";
      linkBtn.className = "sidebar-work-btn";
      linkBtn.textContent = work.title || "無題の作品";
      linkBtn.addEventListener("click", () => showDetail(work));
      navList.appendChild(linkBtn);
    });
    sidebarWorks.appendChild(navList);
    sidebarWorks.hidden = false;
  }

  worksList.forEach((work, index) => {
    const isFeatured = index === 0;
    const item = document.createElement("div");
    item.className = isFeatured ? "work-item is-featured" : "work-item";
    item.addEventListener("pointermove", (e) => {
      const rect = item.getBoundingClientRect();
      item.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      item.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });

    const thumb = createWorkThumbnail(work, isFeatured);
    thumb.addEventListener("click", () => showDetail(work));

    const title = document.createElement("h3");
    title.className = "work-title";
    title.textContent = work.title || "無題の作品";

    const frameTimeEl = createFrameTimeLine(work.frameTime);

    const summary = createTextParagraph(work.summary || "");
    summary.className = "work-summary";

    const actions = document.createElement("div");
    actions.className = "work-card-actions";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-primary";
    btn.textContent = "詳細を見る";
    btn.addEventListener("click", () => showDetail(work));
    actions.appendChild(btn);

    const cardBody = document.createElement("div");
    cardBody.className = "work-card-body";

    if (isFeatured) {
      const featuredBadge = document.createElement("span");
      featuredBadge.className = "work-featured-label";
      featuredBadge.textContent = "代表作・注目実績";
      cardBody.appendChild(featuredBadge);
    }

    cardBody.appendChild(title);
    if (frameTimeEl) cardBody.appendChild(frameTimeEl);
    cardBody.appendChild(summary);
    cardBody.appendChild(actions);

    item.append(thumb, cardBody);
    listEl.appendChild(item);
  });
}

/**
 * クリック拡大可能な画像 figure を生成する
 * @param {string} src
 * @param {string} alt
 * @param {string} [caption]
 * @param {() => void} [onError]
 * @returns {HTMLElement}
 */
function createClickableFigure(src, alt, caption, onError) {
  const figure = document.createElement("figure");
  figure.className = "gallery-item";

  const img = document.createElement("img");
  img.src = src;
  img.alt = alt;
  img.loading = "lazy";
  img.addEventListener("click", () => openLightbox(src, alt, caption));
  img.addEventListener("error", () => {
    figure.remove();
    if (onError) onError();
  });
  figure.appendChild(img);

  if (caption) {
    const figcap = document.createElement("figcaption");
    figcap.className = "gallery-caption";
    figcap.textContent = caption;
    figure.appendChild(figcap);
  }

  return figure;
}

/**
 * Before / After 比較スライダー要素を生成する
 * @param {WorkComparisonItem} comp
 * @param {string} workTitle
 * @param {() => void} [onError]
 * @returns {HTMLElement}
 */
function createComparisonSlider(comp, workTitle, onError) {
  const figure = document.createElement("figure");
  figure.className = "compare-card";

  const box = document.createElement("div");
  box.className = "compare-box";
  box.style.setProperty("--split", "50%");

  const handleLoadError = () => {
    figure.remove();
    if (onError) onError();
  };

  const beforeImg = document.createElement("img");
  beforeImg.src = comp.before.trim();
  beforeImg.alt = comp.beforeLabel
    ? `${workTitle} (${comp.beforeLabel})`
    : `${workTitle} Before`;
  beforeImg.className = "compare-img-before";
  beforeImg.loading = "lazy";
  beforeImg.addEventListener("error", handleLoadError);

  const afterImg = document.createElement("img");
  afterImg.src = comp.after.trim();
  afterImg.alt = comp.afterLabel
    ? `${workTitle} (${comp.afterLabel})`
    : `${workTitle} After`;
  afterImg.className = "compare-img-after";
  afterImg.loading = "lazy";
  afterImg.addEventListener("error", handleLoadError);

  const leftLabel = document.createElement("span");
  leftLabel.className = "compare-label compare-label-left";
  leftLabel.textContent = comp.afterLabel || "After";

  const rightLabel = document.createElement("span");
  rightLabel.className = "compare-label compare-label-right";
  rightLabel.textContent = comp.beforeLabel || "Before";

  const divider = document.createElement("div");
  divider.className = "compare-divider";
  const handle = document.createElement("span");
  handle.className = "compare-handle";
  handle.textContent = "◀ ▶";
  divider.appendChild(handle);

  const range = document.createElement("input");
  range.type = "range";
  range.min = "0";
  range.max = "100";
  range.value = "50";
  range.className = "compare-range";
  range.setAttribute(
    "aria-label",
    comp.caption || `${workTitle} の比較スライダー`
  );
  range.addEventListener("input", () => {
    box.style.setProperty("--split", `${range.value}%`);
  });

  box.append(beforeImg, afterImg, leftLabel, rightLabel, divider, range);
  figure.appendChild(box);

  if (comp.caption) {
    const figcap = document.createElement("figcaption");
    figcap.className = "gallery-caption";
    figcap.textContent = comp.caption;
    figure.appendChild(figcap);
  }

  return figure;
}

/**
 * 比較スライダー群とギャラリー画像群を指定コンテナへ描画する
 * @param {HTMLElement} containerEl
 * @param {{ comparisons?: Array<any>, gallery?: Array<any> }} media
 * @param {string} title
 * @param {() => void} [onEmpty]
 */
function appendComparisonsAndGallery(containerEl, media, title, onEmpty) {
  const comparisonItems = Array.isArray(media.comparisons)
    ? media.comparisons.filter((c) => c && isSafeUrl(c.before) && isSafeUrl(c.after))
    : [];

  if (comparisonItems.length > 0) {
    const compareList = document.createElement("div");
    compareList.className = "compare-list";
    comparisonItems.forEach((comp) => {
      const fig = createComparisonSlider(comp, title, () => {
        if (compareList.childElementCount === 0) compareList.remove();
        if (onEmpty) onEmpty();
      });
      compareList.appendChild(fig);
    });
    containerEl.appendChild(compareList);
  }

  const galleryItems = Array.isArray(media.gallery)
    ? media.gallery.filter((g) => g && isSafeUrl(g.src))
    : [];

  if (galleryItems.length > 0) {
    const grid = document.createElement("div");
    grid.className = "detail-gallery";
    galleryItems.forEach((g, idx) => {
      const alt = g.caption || `${title} スクリーンショット ${idx + 1}`;
      const fig = createClickableFigure(g.src.trim(), alt, g.caption, () => {
        if (grid.childElementCount === 0) grid.remove();
        if (onEmpty) onEmpty();
      });
      grid.appendChild(fig);
    });
    containerEl.appendChild(grid);
  }
}

/**
 * 詳細パネルのメディア領域を Steam 風カルーセルで描画する（未設定・読込失敗時は非表示）
 * @param {WorkItem} work
 */
function renderDetailMedia(work) {
  detailMedia.textContent = "";
  const media = work.media || {};
  const title = work.title || "制作実績";

  const carousel = document.createElement("div");
  carousel.className = "media-carousel";

  const stage = document.createElement("div");
  stage.className = "media-carousel-stage";

  const track = document.createElement("div");
  track.className = "media-carousel-track";

  const thumbs = document.createElement("div");
  thumbs.className = "media-carousel-thumbs";
  thumbs.setAttribute("role", "tablist");
  thumbs.setAttribute("aria-label", `${title} メディア切り替え`);

  const prevBtn = document.createElement("button");
  prevBtn.type = "button";
  prevBtn.className = "media-carousel-nav media-carousel-prev";
  prevBtn.setAttribute("aria-label", "前のメディアへ");
  prevBtn.textContent = "‹";

  const nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.className = "media-carousel-nav media-carousel-next";
  nextBtn.setAttribute("aria-label", "次のメディアへ");
  nextBtn.textContent = "›";

  /** @type {Array<{ slide: HTMLElement, thumbBtn: HTMLButtonElement, isVideo: boolean }>} */
  const entries = [];
  let activeIndex = 0;

  const setActiveIndex = (idx) => {
    if (entries.length === 0) return;
    const clamped = Math.max(0, Math.min(idx, entries.length - 1));
    activeIndex = clamped;
    entries.forEach((entry, i) => {
      const isCurrent = i === clamped;
      entry.thumbBtn.classList.toggle("is-active", isCurrent);
      entry.thumbBtn.setAttribute("aria-selected", isCurrent ? "true" : "false");
      if (!isCurrent && entry.isVideo) {
        const videoEl = entry.slide.querySelector("video");
        if (videoEl && !videoEl.paused) videoEl.pause();
      }
    });
  };

  const syncControls = () => {
    const count = entries.length;
    if (count === 0) {
      detailMedia.hidden = true;
      return;
    }
    const multi = count > 1;
    thumbs.hidden = !multi;
    prevBtn.hidden = !multi;
    nextBtn.hidden = !multi;
    if (activeIndex >= count) setActiveIndex(count - 1);
    else setActiveIndex(activeIndex);
  };

  const addSlide = (contentEl, options = {}) => {
    const slide = document.createElement("div");
    slide.className = "media-carousel-slide";
    slide.appendChild(contentEl);

    const thumbBtn = document.createElement("button");
    thumbBtn.type = "button";
    thumbBtn.className = "media-thumb-btn";
    thumbBtn.setAttribute("role", "tab");
    thumbBtn.setAttribute("aria-label", options.label || `メディア ${entries.length + 1}`);

    if (options.thumbSrc && isSafeUrl(options.thumbSrc)) {
      const img = document.createElement("img");
      img.src = options.thumbSrc.trim();
      img.alt = "";
      img.loading = "lazy";
      thumbBtn.appendChild(img);
    } else {
      const placeholder = document.createElement("span");
      placeholder.className = "media-thumb-placeholder";
      placeholder.textContent = options.isVideo ? "VIDEO" : "MEDIA";
      thumbBtn.appendChild(placeholder);
    }

    if (options.badge) {
      const badge = document.createElement("span");
      badge.className = "media-thumb-badge";
      badge.textContent = options.badge;
      thumbBtn.appendChild(badge);
    }

    const entry = { slide, thumbBtn, isVideo: Boolean(options.isVideo) };
    entries.push(entry);

    thumbBtn.addEventListener("click", () => {
      const idx = entries.indexOf(entry);
      if (idx === -1) return;
      track.scrollTo({ left: slide.offsetLeft, behavior: "smooth" });
      setActiveIndex(idx);
    });

    track.appendChild(slide);
    thumbs.appendChild(thumbBtn);

    return () => {
      const idx = entries.indexOf(entry);
      if (idx !== -1) entries.splice(idx, 1);
      slide.remove();
      thumbBtn.remove();
      syncControls();
    };
  };

  if (isSafeUrl(media.video)) {
    const videoUrl = media.video.trim();
    const ytId = extractYouTubeId(videoUrl);
    if (ytId) {
      if (window.location.protocol === "file:") {
        const fallback = document.createElement("div");
        fallback.className = "detail-video-fallback";
        const msg = createTextParagraph(
          "ローカル環境（file://）では YouTube の仕様により埋め込み再生できないため、下のボタンから YouTube でご視聴ください。"
        );
        const link = document.createElement("a");
        link.href = videoUrl;
        link.textContent = "YouTube で動画を再生する";
        link.className = "btn btn-primary";
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        fallback.append(msg, link);
        addSlide(fallback, { thumbSrc: media.thumbnail, badge: "▶", label: `${title} 動画`, isVideo: true });
      } else {
        const iframe = document.createElement("iframe");
        iframe.className = "detail-video-frame";
        iframe.src = `https://www.youtube-nocookie.com/embed/${ytId}`;
        iframe.title = work.title ? `${work.title} デモ動画` : "デモ動画";
        iframe.referrerPolicy = "strict-origin-when-cross-origin";
        iframe.allowFullscreen = true;
        iframe.loading = "lazy";
        addSlide(iframe, { thumbSrc: media.thumbnail, badge: "▶", label: `${title} 動画`, isVideo: true });
      }
    } else {
      const video = document.createElement("video");
      video.src = videoUrl;
      video.controls = true;
      video.preload = "metadata";
      video.playsInline = true;
      if (isSafeUrl(media.thumbnail)) video.poster = media.thumbnail.trim();
      const removeSlide = addSlide(video, {
        thumbSrc: media.thumbnail,
        badge: "▶",
        label: `${title} 紹介動画`,
        isVideo: true
      });
      video.addEventListener("error", removeSlide);
    }
  }

  const comparisonItems = Array.isArray(media.comparisons)
    ? media.comparisons.filter((c) => c && isSafeUrl(c.before) && isSafeUrl(c.after))
    : [];
  comparisonItems.forEach((comp, idx) => {
    let removeSlide = () => {};
    const fig = createComparisonSlider(comp, title, () => removeSlide());
    removeSlide = addSlide(fig, {
      thumbSrc: comp.after,
      badge: "比較",
      label: comp.caption || `${title} 比較 ${idx + 1}`
    });
  });

  const galleryItems = Array.isArray(media.gallery)
    ? media.gallery.filter((g) => g && isSafeUrl(g.src))
    : [];
  galleryItems.forEach((g, idx) => {
    let removeSlide = () => {};
    const alt = g.caption || `${title} スクリーンショット ${idx + 1}`;
    const fig = createClickableFigure(g.src.trim(), alt, g.caption, () => removeSlide());
    removeSlide = addSlide(fig, {
      thumbSrc: g.src,
      label: alt
    });
  });

  if (entries.length === 0 && isSafeUrl(media.thumbnail)) {
    let removeSlide = () => {};
    const alt = work.title ? `${work.title} のスクリーンショット` : "制作実績画像";
    const fig = createClickableFigure(media.thumbnail.trim(), alt, "", () => removeSlide());
    removeSlide = addSlide(fig, {
      thumbSrc: media.thumbnail,
      label: alt
    });
  }

  if (entries.length === 0) {
    detailMedia.hidden = true;
    return;
  }

  prevBtn.addEventListener("click", () => {
    const targetIdx = activeIndex > 0 ? activeIndex - 1 : entries.length - 1;
    const targetSlide = entries[targetIdx].slide;
    track.scrollTo({ left: targetSlide.offsetLeft, behavior: "smooth" });
    setActiveIndex(targetIdx);
  });

  nextBtn.addEventListener("click", () => {
    const targetIdx = activeIndex < entries.length - 1 ? activeIndex + 1 : 0;
    const targetSlide = entries[targetIdx].slide;
    track.scrollTo({ left: targetSlide.offsetLeft, behavior: "smooth" });
    setActiveIndex(targetIdx);
  });

  let scrollRaf = 0;
  track.addEventListener("scroll", () => {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = 0;
      const center = track.scrollLeft + track.clientWidth / 2;
      let nearest = 0;
      let minDist = Infinity;
      entries.forEach((entry, i) => {
        const slideCenter = entry.slide.offsetLeft + entry.slide.offsetWidth / 2;
        const dist = Math.abs(center - slideCenter);
        if (dist < minDist) {
          minDist = dist;
          nearest = i;
        }
      });
      if (nearest !== activeIndex) setActiveIndex(nearest);
    });
  }, { passive: true });

  stage.append(track, prevBtn, nextBtn);
  carousel.append(stage, thumbs);
  detailMedia.appendChild(carousel);
  detailMedia.hidden = false;
  syncControls();
}

/**
 * 詳細パネルのテキストブロック（制作背景・こだわり等）を段落ごとに描画する
 * @param {HTMLElement} containerEl
 * @param {HTMLElement} wrapEl
 * @param {string | string[] | undefined} content
 */
function renderParagraphBlock(containerEl, wrapEl, content) {
  containerEl.textContent = "";
  const rawParagraphs = Array.isArray(content)
    ? content
    : typeof content === "string"
      ? content.split(/\n+/)
      : [];
  const paragraphs = rawParagraphs.map((p) => p.trim()).filter(Boolean);

  paragraphs.forEach((text) => {
    containerEl.appendChild(createTextParagraph(text));
  });
  wrapEl.hidden = paragraphs.length === 0;
}

/**
 * 構造化アイテムまたは「見出し：本文」文字列から <li> 要素を生成する
 * @param {string | { title?: string, body?: string, rows?: Array<{ label: string, text: string }>, tags?: string[] }} entry
 * @returns {HTMLLIElement}
 */
function createStructuredListItem(entry) {
  const li = document.createElement("li");

  if (typeof entry === "object" && entry !== null) {
    if (entry.title) {
      const titleEl = document.createElement("strong");
      titleEl.className = "highlight-title";
      titleEl.textContent = entry.title;
      li.appendChild(titleEl);
    }

    if (entry.body) {
      const bodyEl = document.createElement("span");
      bodyEl.className = "highlight-body";
      bodyEl.textContent = entry.body;
      li.appendChild(bodyEl);
    }

    if (Array.isArray(entry.rows) && entry.rows.length > 0) {
      const dl = document.createElement("dl");
      dl.className = "detail-kv-list";
      entry.rows.forEach((row) => {
        if (!row || !row.label || !row.text) return;
        const rowWrap = document.createElement("div");
        rowWrap.className = "detail-kv-row";
        const dt = document.createElement("dt");
        dt.textContent = row.label;
        const dd = document.createElement("dd");
        dd.textContent = row.text;
        rowWrap.append(dt, dd);
        dl.appendChild(rowWrap);
      });
      li.appendChild(dl);
    }

    if (Array.isArray(entry.tags) && entry.tags.length > 0) {
      const tagWrap = document.createElement("div");
      tagWrap.className = "detail-mini-tags";
      entry.tags.forEach((tagText) => {
        if (!tagText) return;
        const tag = document.createElement("span");
        tag.className = "detail-mini-tag";
        tag.textContent = tagText;
        tagWrap.appendChild(tag);
      });
      li.appendChild(tagWrap);
    }
  } else if (typeof entry === "string") {
    const sepIndex = entry.indexOf("：");
    if (sepIndex > 0 && sepIndex < entry.length - 1) {
      const titleEl = document.createElement("strong");
      titleEl.className = "highlight-title";
      titleEl.textContent = entry.slice(0, sepIndex).trim();

      const bodyEl = document.createElement("span");
      bodyEl.className = "highlight-body";
      bodyEl.textContent = entry.slice(sepIndex + 1).trim();

      li.append(titleEl, bodyEl);
    } else {
      li.textContent = entry;
    }
  }

  return li;
}

/**
 * 詳細パネルの「見出し：本文」または構造化アイテム形式リストを描画する（課題・工夫点共通）
 * @param {HTMLElement} listTargetEl
 * @param {HTMLElement} wrapEl
 * @param {Array<string | { title: string, body?: string, rows?: Array<{ label: string, text: string }>, tags?: string[] }> | undefined} rawItems
 * @param {HTMLElement | null} [countEl]
 */
function renderTitleBodyList(listTargetEl, wrapEl, rawItems, countEl) {
  listTargetEl.textContent = "";
  const items = Array.isArray(rawItems) ? rawItems.filter(Boolean) : [];
  items.forEach((entry) => {
    listTargetEl.appendChild(createStructuredListItem(entry));
  });
  wrapEl.hidden = items.length === 0;
  if ("open" in wrapEl) {
    wrapEl.open = false;
  }
  if (countEl) {
    countEl.textContent = items.length > 0 ? `${items.length}件 — クリックで詳細を見る` : "";
  }
}

/**
 * 開発ストーリー（起・承・転・結）を描画する
 * @param {{ title?: string, steps?: Array<any> } | undefined} story
 */
function renderDetailStory(story) {
  if (!detailStoryWrap || !detailStory) return;
  detailStory.textContent = "";
  if (detailStoryTitle) detailStoryTitle.textContent = "";

  const steps = story && Array.isArray(story.steps) ? story.steps.filter(Boolean) : [];
  if (steps.length === 0) {
    detailStoryWrap.hidden = true;
    return;
  }

  if (detailStoryTitle && story.title) {
    detailStoryTitle.textContent = story.title;
  }

  steps.forEach((item) => {
    const card = document.createElement("section");
    card.className = "story-card";

    const head = document.createElement("div");
    head.className = "story-card-head";

    if (item.step) {
      const badge = document.createElement("span");
      badge.className = "story-step-badge";
      badge.textContent = item.step;
      head.appendChild(badge);
    }

    if (item.heading) {
      const h4 = document.createElement("h4");
      h4.className = "story-step-heading";
      h4.textContent = item.heading;
      head.appendChild(h4);
    }

    card.appendChild(head);

    if (Array.isArray(item.paragraphs)) {
      item.paragraphs.forEach((text) => {
        if (!text) return;
        const p = createTextParagraph(text);
        p.className = text.trim().startsWith("※") ? "story-note" : "story-para";
        card.appendChild(p);
      });
    }

    if (Array.isArray(item.specs) && item.specs.length > 0) {
      const dl = document.createElement("dl");
      dl.className = "story-specs";
      item.specs.forEach((spec) => {
        if (!spec || !spec.label || !spec.text) return;
        const row = document.createElement("div");
        row.className = "story-spec-row";
        const dt = document.createElement("dt");
        dt.textContent = spec.label;
        const dd = document.createElement("dd");
        dd.textContent = spec.text;
        row.append(dt, dd);
        dl.appendChild(row);
      });
      card.appendChild(dl);
    }

    if (Array.isArray(item.bullets) && item.bullets.length > 0) {
      const ul = document.createElement("ul");
      ul.className = "story-bullets";
      item.bullets.forEach((b) => {
        if (!b || !b.title) return;
        const li = document.createElement("li");
        const strong = document.createElement("strong");
        strong.className = "highlight-title";
        strong.textContent = b.title;
        li.appendChild(strong);
        if (b.text) {
          const span = document.createElement("span");
          span.className = "highlight-body";
          span.textContent = b.text;
          li.appendChild(span);
        }
        ul.appendChild(li);
      });
      card.appendChild(ul);
    }

    if (item.outro) {
      const outro = createTextParagraph(item.outro);
      outro.className = "story-para story-outro";
      card.appendChild(outro);
    }

    detailStory.appendChild(card);
  });

  detailStoryWrap.hidden = false;
}

/**
 * 第2層・第3層：カテゴリ別の使用技術索引（排他インライン展開）を描画する
 * @param {WorkTechArea[] | undefined} techAreas
 */
function renderTechAreas(techAreas) {
  if (!detailTechAreas || !detailTechAreasWrap) return;
  detailTechAreas.textContent = "";

  const areas = Array.isArray(techAreas) ? techAreas.filter((a) => a && a.title) : [];
  if (areas.length === 0) {
    detailTechAreasWrap.hidden = true;
    return;
  }

  areas.forEach((area) => {
    const details = document.createElement("details");
    details.className = "tech-area-item";

    details.addEventListener("toggle", () => {
      if (!details.open) return;
      detailTechAreas.querySelectorAll(".tech-area-item[open]").forEach((other) => {
        if (other !== details) other.open = false;
      });
    });

    const summary = document.createElement("summary");
    summary.className = "tech-area-summary";

    if (area.category) {
      const cat = document.createElement("span");
      cat.className = "tech-area-cat";
      cat.textContent = area.category;
      summary.appendChild(cat);
    }

    const title = document.createElement("span");
    title.className = "tech-area-title";
    title.textContent = area.title;
    summary.appendChild(title);

    const chevron = document.createElement("span");
    chevron.className = "tech-area-chevron";
    chevron.setAttribute("aria-hidden", "true");
    chevron.textContent = "›";
    summary.appendChild(chevron);

    const body = document.createElement("div");
    body.className = "tech-area-body";

    if (area.summary) {
      const p = createTextParagraph(area.summary);
      p.className = "tech-area-summary-text";
      body.appendChild(p);
    }

    if (Array.isArray(area.tags) && area.tags.length > 0) {
      const tagWrap = document.createElement("div");
      tagWrap.className = "detail-mini-tags";
      area.tags.forEach((t) => {
        if (!t) return;
        const tag = document.createElement("span");
        tag.className = "detail-mini-tag";
        tag.textContent = t;
        tagWrap.appendChild(tag);
      });
      body.appendChild(tagWrap);
    }

    if (Array.isArray(area.items) && area.items.length > 0) {
      const ul = document.createElement("ul");
      ul.className = "tech-area-sublist";
      area.items.forEach((item) => {
        if (item) ul.appendChild(createStructuredListItem(item));
      });
      body.appendChild(ul);
    }

    if (Array.isArray(area.comparisons) || Array.isArray(area.gallery)) {
      const areaMedia = document.createElement("div");
      areaMedia.className = "tech-area-media";
      appendComparisonsAndGallery(areaMedia, area, area.title, () => {
        if (areaMedia.childElementCount === 0) areaMedia.remove();
      });
      if (areaMedia.childElementCount > 0) {
        body.appendChild(areaMedia);
      }
    }

    details.append(summary, body);
    detailTechAreas.appendChild(details);
  });

  detailTechAreasWrap.hidden = false;
}

/**
 * 詳細パネルの関連リンクを描画する
 * @param {WorkLink[] | undefined} links
 */
function renderDetailLinks(links) {
  detailLinks.textContent = "";
  const validLinks = Array.isArray(links)
    ? links.filter((link) => link && isSafeUrl(link.url))
    : [];

  validLinks.forEach((link) => {
    const a = document.createElement("a");
    a.href = link.url.trim();
    a.textContent = link.label || link.url.trim();
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    detailLinks.appendChild(a);
  });

  detailLinksWrap.hidden = validLinks.length === 0;
}

/**
 * 選択した実績の詳細モーダルを表示する
 * @param {WorkItem} work
 */
function showDetail(work) {
  detailTitle.textContent = work.title || "無題の作品";

  detailMeta.textContent = "";
  if (work.genre) {
    detailMeta.appendChild(createTextParagraph(`ジャンル: ${work.genre}`));
  }
  const periodAndTeam = [work.period, work.teamSize].filter(Boolean).join(" | ");
  if (periodAndTeam) {
    detailMeta.appendChild(createTextParagraph(`制作期間・体制: ${periodAndTeam}`));
  }
  if (work.role) {
    detailMeta.appendChild(createTextParagraph(`担当箇所: ${work.role}`));
  }
  const techBadges = createTechBadges(work.tech);
  if (techBadges) {
    detailMeta.appendChild(techBadges);
  }

  detailSummary.textContent = work.summary || "";
  renderParagraphBlock(detailOrigin, detailOriginWrap, work.origin);
  renderParagraphBlock(detailCommitment, detailCommitmentWrap, work.commitment);
  renderParagraphBlock(detailRole, detailRoleWrap, work.teamRole);
  renderDetailMedia(work);
  renderDetailStory(work.story);
  const hasTechAreas = Array.isArray(work.techAreas) && work.techAreas.length > 0;
  if (hasTechAreas) {
    renderTechAreas(work.techAreas);
    detailChallengesWrap.hidden = true;
    detailHighlightsWrap.hidden = true;
  } else {
    if (detailTechAreasWrap) detailTechAreasWrap.hidden = true;
    renderTitleBodyList(detailChallenges, detailChallengesWrap, work.challenges, detailChallengesCount);
    renderTitleBodyList(detailHighlights, detailHighlightsWrap, work.highlights, detailHighlightsCount);
  }
  renderDetailLinks(work.links);

  detailSection.hidden = false;
  document.body.style.overflow = "hidden";
  const modalBody = detailSection.querySelector(".modal-body");
  if (modalBody) modalBody.scrollTop = 0;
}

/**
 * 実績詳細モーダルを閉じる
 */
function closeDetail() {
  detailSection.hidden = true;
  document.body.style.overflow = "";
  detailMedia.textContent = "";
}

closeBtn.addEventListener("click", closeDetail);
if (closeBtnTop) {
  closeBtnTop.addEventListener("click", closeDetail);
}
detailSection.addEventListener("click", (e) => {
  if (e.target === detailSection) closeDetail();
});

const SKILL_ICON_MAP = {
  "c++": { type: "devicon", className: "devicon-cplusplus-plain colored" },
  "c#": { type: "devicon", className: "devicon-csharp-plain colored" },
  "python": { type: "devicon", className: "devicon-python-plain colored" },
  "javascript": { type: "devicon", className: "devicon-javascript-plain colored" },
  "google apps script": { type: "img", src: "2965300.svg" },
  "unreal engine 5": { type: "devicon", className: "devicon-unrealengine-original" },
  "unity": { type: "devicon", className: "devicon-unity-plain" },
  "microsoft visual studio": { type: "devicon", className: "devicon-visualstudio-plain colored" },
  "git / github": { type: "devicon", className: "devicon-git-plain colored" },
  "lua": { type: "devicon", className: "devicon-lua-plain colored" }
};

/**
 * "YYYY-MM" から現在までの経過期間を「X年Yか月」形式で返す（月が変わると自動更新）
 * @param {string} since
 * @returns {string}
 */
function formatElapsedSince(since) {
  const m = /^(\d{4})-(\d{1,2})$/.exec(since);
  if (!m) return "";
  const now = new Date();
  const total = (now.getFullYear() - Number(m[1])) * 12 + (now.getMonth() + 1 - Number(m[2]));
  if (total < 0) return "";
  const years = Math.floor(total / 12);
  const months = total % 12;
  if (years === 0) return `${months}か月`;
  return months === 0 ? `${years}年` : `${years}年${months}か月`;
}

/**
 * アイコン・経験年数付きのスキルバッジ要素を生成する
 * @param {SkillEntry} entry
 * @returns {HTMLSpanElement | null}
 */
function createSkillBadge(entry) {
  const name = typeof entry === "string" ? entry : (entry && entry.name ? entry.name : "");
  let period = typeof entry === "object" && entry && entry.period ? entry.period : "";
  if (typeof entry === "object" && entry && entry.since) {
    period = formatElapsedSince(entry.since) || period;
  }
  if (!name) return null;

  const linkable = hasMatchingWorks(name);
  const badge = document.createElement(linkable ? "button" : "span");
  badge.className = linkable ? "skill-badge is-linkable" : "skill-badge";

  if (linkable) {
    badge.type = "button";
    badge.dataset.skillName = name;
    badge.setAttribute("aria-pressed", "false");
    badge.title = `${name} を使用した作品をハイライト`;
    badge.addEventListener("click", () => {
      setSkillFilter(activeSkillFilter === name ? null : name);
    });
  }

  const key = name.trim().toLowerCase();
  const iconSpec = SKILL_ICON_MAP[key];

  if (iconSpec && iconSpec.type === "devicon") {
    const icon = document.createElement("i");
    icon.className = `skill-icon ${iconSpec.className}`;
    icon.setAttribute("aria-hidden", "true");
    badge.appendChild(icon);
  } else if (iconSpec && iconSpec.type === "img" && isSafeUrl(iconSpec.src)) {
    const img = document.createElement("img");
    img.src = iconSpec.src;
    img.alt = "";
    img.className = "skill-icon-img";
    img.addEventListener("error", () => img.remove());
    badge.appendChild(img);
  }

  const label = document.createElement("span");
  label.textContent = name;
  badge.appendChild(label);

  if (period) {
    const periodSpan = document.createElement("span");
    periodSpan.className = "skill-period";
    periodSpan.textContent = period;
    badge.appendChild(periodSpan);
  }

  return badge;
}

/**
 * スキル一覧を描画する
 * @param {SkillGroup[] | undefined} skills
 */
function renderSkills(skills) {
  skillsList.textContent = "";
  const validGroups = Array.isArray(skills)
    ? skills.filter((g) => g && g.category && Array.isArray(g.items) && g.items.length > 0)
    : [];

  validGroups.forEach((group) => {
    const wrap = document.createElement("div");
    wrap.className = "skill-group";

    const heading = document.createElement("h3");
    heading.textContent = group.category;

    const badges = document.createElement("div");
    badges.className = "skill-badges";
    group.items.forEach((item) => {
      const badge = createSkillBadge(item);
      if (badge) badges.appendChild(badge);
    });

    wrap.append(heading, badges);
    skillsList.appendChild(wrap);
  });

  skillsSection.hidden = validGroups.length === 0;
  const skillsNavLink = document.querySelector('.page-nav a[href="#skills"]');
  if (skillsNavLink) skillsNavLink.hidden = skillsSection.hidden;
}

/**
 * 経歴・受賞歴・資格を描画する
 * @param {HistoryItem[] | undefined} history
 */
function renderHistory(history) {
  historyList.textContent = "";
  const validItems = Array.isArray(history)
    ? history.filter((item) => item && (item.period || item.title))
    : [];

  validItems.forEach((item) => {
    const li = document.createElement("li");
    const heading = [item.period, item.title].filter(Boolean).join(" : ");
    const headingP = createTextParagraph(heading);
    headingP.className = "history-heading";
    li.appendChild(headingP);
    if (item.detail) {
      const detailP = createTextParagraph(item.detail);
      detailP.className = "history-detail";
      li.appendChild(detailP);
    }
    historyList.appendChild(li);
  });

  historySection.hidden = validItems.length === 0;
  const historyNavLink = document.querySelector('.page-nav a[href="#history"]');
  if (historyNavLink) historyNavLink.hidden = historySection.hidden;
}

/**
 * ヘッダーの外部リンク・連絡先を描画する
 * @param {ProfileLink[] | undefined} links
 */
function renderProfileLinks(links) {
  profileLinks.textContent = "";
  const validLinks = Array.isArray(links)
    ? links.filter((link) => link && isSafeUrl(link.url))
    : [];

  validLinks.forEach((link) => {
    const url = link.url.trim();
    const a = document.createElement("a");
    a.href = url;
    a.textContent = link.label || url;
    if (!/^mailto:/i.test(url)) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    profileLinks.appendChild(a);
  });

  profileLinks.hidden = validLinks.length === 0;
}

/**
 * 自己開示（About）項目を描画する
 * @param {AboutItem[] | undefined} aboutItems
 */
/**
 * 自己開示（About）項目を ImGui インスペクター風の折りたたみグループとして描画する
 * @param {Array<AboutItem | AboutGroup> | undefined} aboutEntries
 */
function renderAbout(aboutEntries) {
  aboutList.textContent = "";
  const raw = Array.isArray(aboutEntries) ? aboutEntries : [];

  const groups = [];
  const flatItems = [];
  raw.forEach((entry) => {
    if (!entry) return;
    if (entry.group && Array.isArray(entry.items)) {
      const valid = entry.items.filter((i) => i && i.label && i.value);
      if (valid.length > 0) {
        groups.push({ group: entry.group, open: entry.open !== false, items: valid });
      }
    } else if (entry.label && entry.value) {
      flatItems.push(entry);
    }
  });
  if (flatItems.length > 0) {
    groups.unshift({ group: "Profile", open: true, items: flatItems });
  }

  groups.forEach((grp) => {
    const details = document.createElement("details");
    details.className = "inspector-group";
    if (grp.open) details.open = true;

    const summary = document.createElement("summary");
    summary.className = "inspector-header";
    summary.textContent = grp.group;

    const dl = document.createElement("dl");
    dl.className = "about-list";

    grp.items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "about-item";

      const dt = document.createElement("dt");
      dt.textContent = item.label;

      const dd = document.createElement("dd");
      dd.textContent = item.value;

      row.append(dt, dd);
      dl.appendChild(row);
    });

    details.append(summary, dl);
    aboutList.appendChild(details);
  });

  aboutSection.hidden = groups.length === 0;
  const aboutNavLink = document.querySelector('.page-nav a[href="#about"]');
  if (aboutNavLink) aboutNavLink.hidden = aboutSection.hidden;
}

/**
 * プロフィール・スキル・経歴を描画する
 */
function renderProfile() {
  if (typeof PROFILE === "undefined" || !PROFILE) {
    profileLinks.hidden = true;
    skillsSection.hidden = true;
    historySection.hidden = true;
    aboutSection.hidden = true;
    return;
  }

  if (PROFILE.name) profileName.textContent = PROFILE.name;
  if (PROFILE.role) profileRole.textContent = PROFILE.role;

  profileBio.textContent = PROFILE.bio || "";
  profileBio.hidden = !PROFILE.bio;

  renderProfileLinks(PROFILE.links);
  renderSkills(PROFILE.skills);
  renderHistory(PROFILE.history);
  renderAbout(PROFILE.about);
}

const WORLD_STYLE_KEY = "portfolio_world_style_v2";
const VALID_WORLD_STYLES = new Set(["gbuffer", "shader-graph", "action-frame"]);

/**
 * サイト全体の WorldStyle（テーマ・画風）を切り替える
 * @param {string} styleName
 */
function setWorldStyle(styleName) {
  const target = VALID_WORLD_STYLES.has(styleName) ? styleName : "gbuffer";
  document.documentElement.dataset.worldStyle = target;

  document.querySelectorAll(".style-btn").forEach((btn) => {
    const isActive = btn.dataset.styleTarget === target;
    btn.setAttribute("aria-pressed", String(isActive));
  });

  try {
    localStorage.setItem(WORLD_STYLE_KEY, target);
  } catch (_) {
    // file:// 環境等でストレージが制限されている場合は無視する
  }
}

/**
 * WorldStyle 切替ボタンと保存済みスタイルを初期化する
 */
function initWorldStyle() {
  let saved = "gbuffer";
  try {
    saved = localStorage.getItem(WORLD_STYLE_KEY) || "gbuffer";
  } catch (_) {
    saved = "gbuffer";
  }

  setWorldStyle(saved);

  document.querySelectorAll(".style-btn[data-style-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setWorldStyle(btn.dataset.styleTarget || "gbuffer");
    });
  });
}

/**
 * スマホ表示デバッグプレビューを閉じる
 */
function closeMobilePreview() {
  const modal = document.getElementById("mobile-preview-modal");
  const frame = document.getElementById("mobile-preview-frame");
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
  if (frame) frame.src = "about:blank";
}

/**
 * スマホ表示デバッグプレビューを初期化する
 */
function initMobilePreview() {
  const params = new URLSearchParams(window.location.search);
  const btn = document.getElementById("mobile-preview-btn");
  const modal = document.getElementById("mobile-preview-modal");
  const frame = document.getElementById("mobile-preview-frame");
  const closeBtnEl = document.getElementById("mobile-preview-close");
  const sizeBtns = document.querySelectorAll(".preview-size-btn");

  if (params.get("embedded") === "1") {
    if (btn) btn.hidden = true;
    return;
  }

  if (!btn || !modal || !frame) return;

  const openPreview = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete("debug");
    url.searchParams.set("embedded", "1");
    frame.src = url.toString();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  };

  btn.addEventListener("click", openPreview);
  if (closeBtnEl) closeBtnEl.addEventListener("click", closeMobilePreview);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeMobilePreview();
  });

  sizeBtns.forEach((sizeBtn) => {
    sizeBtn.addEventListener("click", () => {
      const width = sizeBtn.dataset.previewWidth || "390";
      frame.style.width = `${width}px`;
      sizeBtns.forEach((b) => {
        b.setAttribute("aria-pressed", String(b === sizeBtn));
      });
    });
  });

  if (params.get("debug") === "mobile") {
    openPreview();
  }
}

initWorldStyle();
initMobilePreview();
renderProfile();
renderWorks();
