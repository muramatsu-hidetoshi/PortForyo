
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
  const cards = listEl.querySelectorAll(".roadmap-board");
  cards.forEach((card, idx) => {
    const work = worksList[idx];
    const chips = card.querySelectorAll(".material-orb");
    if (!activeSkillFilter) {
      card.classList.remove("is-matched", "is-dimmed");
      chips.forEach((c) => c.classList.remove("is-highlighted"));
      return;
    }
    const matched = doesWorkMatchSkill(work, activeSkillFilter);
    card.classList.toggle("is-matched", matched);
    card.classList.toggle("is-dimmed", !matched);

    const targetLower = activeSkillFilter.trim().toLowerCase();
    chips.forEach((chip) => {
      const chipText = (chip.textContent || "").trim().toLowerCase();
      const hit =
        matched &&
        (chipText === targetLower ||
          chipText.startsWith(targetLower) ||
          (targetLower === "dear imgui" && chipText.includes("imgui")) ||
          (targetLower === "sol2" && chipText.includes("sol2")));
      chip.classList.toggle("is-highlighted", hit);
    });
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
/**
 * サムネイル要素にホバー時動画プレビューを重ねる（ローカル動画がある場合のみ）
 * @param {HTMLElement} containerEl
 * @param {string | undefined} videoPath
 */
function attachHoverVideoPreview(containerEl, videoPath) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !isSafeUrl(videoPath) || extractYouTubeId(videoPath)) return;

  const video = document.createElement("video");
  video.className = "hover-preview-video";
  video.src = videoPath.trim();
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = "metadata";
  video.addEventListener("error", () => video.remove());

  containerEl.appendChild(video);

  containerEl.addEventListener("mouseenter", () => {
    containerEl.classList.add("is-video-playing");
    video.play().catch(() => {});
  });

  containerEl.addEventListener("mouseleave", () => {
    containerEl.classList.remove("is-video-playing");
    video.pause();
    video.currentTime = 0;
  });
}

/**
 * 作品カードのサムネイル領域を生成する（通常時は画像、カーソルを合わせると動画再生）
 * @param {WorkItem} work
 * @param {boolean} _isFeatured
 * @returns {HTMLDivElement}
 */
function createWorkThumbnail(work, _isFeatured) {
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

  attachHoverVideoPreview(wrap, work.media && work.media.video);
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
 * 文字列を指定文字数以内に自然な区切りで収める
 * @param {string} text
 * @param {number} maxLen
 * @returns {string}
 */
function truncateText(text, maxLen) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen).trim()}…`;
}

/**
 * 作品データから「なぜ作ったか」「壁と突破」の要約を抽出する
 * @param {WorkItem} work
 * @returns {{ purpose: string, breakthroughTitle: string, breakthroughBody: string }}
 */
function extractCraftNodes(work) {
  let purpose = "";
  if (typeof work.origin === "string" && work.origin.trim()) {
    purpose = truncateText(work.origin.split("\n")[0], 86);
  } else if (Array.isArray(work.origin) && work.origin.length > 0) {
    purpose = truncateText(work.origin[0], 86);
  } else {
    purpose = truncateText(work.summary || "", 86);
  }

  let breakthroughTitle = "壁と突破";
  let breakthroughBody = truncateText(work.commitment || work.summary || "", 88);

  if (Array.isArray(work.techAreas)) {
    for (const area of work.techAreas) {
      if (!area || !Array.isArray(area.items)) continue;
      const stumble = area.items.find(
        (it) => it && typeof it === "object" && typeof it.title === "string" && it.title.includes("つまず")
      );
      if (stumble) {
        breakthroughTitle = stumble.title.replace(/^つまずいたところ[①②③④⑤]?：?/, "").trim() || "壁と突破";
        breakthroughBody = truncateText(stumble.body || "", 88);
        break;
      }
    }
  } else if (Array.isArray(work.challenges) && work.challenges.length > 0) {
    const ch = work.challenges[0];
    if (typeof ch === "string") {
      breakthroughBody = truncateText(ch, 88);
    } else if (ch && typeof ch === "object") {
      breakthroughTitle = ch.title || "課題と改善";
      breakthroughBody = truncateText(ch.body || (ch.rows && ch.rows[0] ? ch.rows[0].text : "") || "", 88);
    }
  }

  return { purpose, breakthroughTitle, breakthroughBody };
}

/**
 * ロードマップ内のノード同士を結ぶ直角SVGパスを計算・描画する
 * @param {HTMLElement} board
 */
function drawRoadmapWires(board) {
  const svg = board.querySelector(".roadmap-wires");
  if (!svg) return;

  const orbs = Array.from(board.querySelectorAll(".material-orb"));
  const memos = Array.from(board.querySelectorAll(".node-memo"));
  const artNode = board.querySelector(".node-artifact");
  const artThumb = board.querySelector(".node-artifact .work-thumb") || artNode;
  if (orbs.length === 0 || memos.length < 2 || !artNode || !artThumb) return;

  const boardRect = board.getBoundingClientRect();
  if (boardRect.width <= 0 || boardRect.height <= 0) return;

  const relRect = (el) => {
    const r = el.getBoundingClientRect();
    return {
      left: r.left - boardRect.left,
      right: r.right - boardRect.left,
      top: r.top - boardRect.top,
      bottom: r.bottom - boardRect.top,
      cx: r.left - boardRect.left + r.width * 0.5,
      cy: r.top - boardRect.top + r.height * 0.5
    };
  };

  const orbRects = orbs.map(relRect);
  const p1 = relRect(memos[0]);
  const p2 = relRect(memos[1]);
  const a = relRect(artThumb);

  // CSSの実際の配置で横並びか縦並びかを判定（ブレークポイントとのズレを防止）
  const isHorizontal = Math.abs(orbRects[0].left - a.left) > 80;
  const paths = [];
  const dots = [];

  if (isHorizontal) {
    const maxOrbRight = Math.max(...orbRects.map((r) => r.right));
    const busX1 = maxOrbRight + Math.max(12, (p1.left - maxOrbRight) * 0.45);
    const procMaxRight = Math.max(p1.right, p2.right);
    const busX2 = procMaxRight + Math.max(12, (a.left - procMaxRight) * 0.5);

    // 各素材粒から1本の合流バス線へ繋ぐ
    orbRects.forEach((o, idx) => {
      const target = idx < Math.ceil(orbRects.length / 2) ? p1 : p2;
      paths.push(`M ${o.right} ${o.cy} L ${busX1} ${o.cy} L ${busX1} ${target.cy} L ${target.left} ${target.cy}`);
      dots.push([o.right, o.cy]);
    });

    // 中間メモ2つから右の実機画面へ合流
    paths.push(
      `M ${p1.right} ${p1.cy} L ${busX2} ${p1.cy} L ${busX2} ${a.cy} L ${a.left} ${a.cy}`,
      `M ${p2.right} ${p2.cy} L ${busX2} ${p2.cy} L ${busX2} ${a.cy} L ${a.left} ${a.cy}`
    );
    dots.push([p1.left, p1.cy], [p2.left, p2.cy], [a.left, a.cy]);
  } else {
    // 縦並び時は、左上の素材から右下へ直角ステップで繋ぐ
    const spineX = Math.max(12, Math.min(p1.left, p2.left) + 14);
    const lastOrb = orbRects[orbRects.length - 1];
    const startX = Math.min(lastOrb.cx, spineX);

    paths.push(
      `M ${startX} ${lastOrb.bottom} L ${startX} ${p1.top - 10} L ${spineX} ${p1.top - 10} L ${spineX} ${p1.top}`,
      `M ${spineX} ${p1.bottom} L ${spineX} ${p2.top}`,
      `M ${spineX} ${p2.bottom} L ${spineX} ${a.top - 10} L ${a.cx} ${a.top - 10} L ${a.cx} ${a.top}`
    );
    dots.push([startX, lastOrb.bottom], [spineX, p1.top], [spineX, p2.top], [a.cx, a.top]);
  }

  const gradId = `wire-grad-${board.dataset.workIndex || "0"}`;
  svg.setAttribute("viewBox", `0 0 ${boardRect.width} ${boardRect.height}`);
  svg.textContent = "";

  const ns = "http://www.w3.org/2000/svg";
  const defs = document.createElementNS(ns, "defs");
  const grad = document.createElementNS(ns, "linearGradient");
  grad.id = gradId;
  grad.setAttribute("x1", isHorizontal ? "0%" : "50%");
  grad.setAttribute("y1", isHorizontal ? "50%" : "0%");
  grad.setAttribute("x2", isHorizontal ? "100%" : "50%");
  grad.setAttribute("y2", isHorizontal ? "50%" : "100%");

  const stop1 = document.createElementNS(ns, "stop");
  stop1.setAttribute("offset", "0%");
  stop1.setAttribute("stop-color", "#b84423");
  const stop2 = document.createElementNS(ns, "stop");
  stop2.setAttribute("offset", "50%");
  stop2.setAttribute("stop-color", "#e09132");
  const stop3 = document.createElementNS(ns, "stop");
  stop3.setAttribute("offset", "100%");
  stop3.setAttribute("stop-color", "#22d3ee");
  grad.append(stop1, stop2, stop3);
  defs.appendChild(grad);
  svg.appendChild(defs);

  const isWired = board.classList.contains("is-wired");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  paths.forEach((d) => {
    const base = document.createElementNS(ns, "path");
    base.setAttribute("d", d);
    base.setAttribute("class", "roadmap-wire-base");
    svg.appendChild(base);

    const flow = document.createElementNS(ns, "path");
    flow.setAttribute("d", d);
    flow.setAttribute("class", "roadmap-wire-flow");
    flow.setAttribute("stroke", `url(#${gradId})`);
    svg.appendChild(flow);

    const len = typeof flow.getTotalLength === "function" ? Math.ceil(flow.getTotalLength()) : 400;
    flow.style.strokeDasharray = `${len}`;
    flow.style.strokeDashoffset = isWired || reduceMotion ? "0" : `${len}`;
  });

  dots.forEach(([cx, cy], i) => {
    const circle = document.createElementNS(ns, "circle");
    circle.setAttribute("cx", String(cx));
    circle.setAttribute("cy", String(cy));
    circle.setAttribute("r", "3.5");
    circle.setAttribute("class", "roadmap-wire-dot");
    circle.setAttribute("fill", i === dots.length - 1 ? "#22d3ee" : i === 0 ? "#b84423" : "#e09132");
    svg.appendChild(circle);
  });
}

/**
 * ロードマップのスクロール連動アニメーションとリサイズ追従を初期化する
 */
function initRoadmapAnimations() {
  const boards = listEl.querySelectorAll(".roadmap-board");
  if (boards.length === 0) return;

  boards.forEach((b) => drawRoadmapWires(b));

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const activateBoard = (board) => {
    if (board.classList.contains("is-wired")) return;
    board.classList.add("is-wired");
    board.querySelectorAll(".roadmap-wire-flow").forEach((flow) => {
      flow.style.strokeDashoffset = "0";
    });
  };

  if (reduceMotion || !("IntersectionObserver" in window)) {
    boards.forEach(activateBoard);
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activateBoard(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );
    boards.forEach((b) => observer.observe(b));
  }

  if ("ResizeObserver" in window) {
    let rafPending = false;
    const ro = new ResizeObserver(() => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        boards.forEach((b) => drawRoadmapWires(b));
      });
    });
    boards.forEach((b) => ro.observe(b));
  } else {
    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        boards.forEach((b) => drawRoadmapWires(b));
      }, 80);
    });
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      boards.forEach((b) => drawRoadmapWires(b));
    });
  }

  boards.forEach((b) => {
    b.querySelectorAll("img").forEach((img) => {
      if (!img.complete) {
        img.addEventListener("load", () => drawRoadmapWires(b), { once: true });
      }
    });
  });
}

/**
 * 作品から注目ステージ用のプレビュー画像一覧（最大4枚・重複なし）を収集する
 * @param {WorkItem} work
 * @returns {Array<{ src: string, label: string }>}
 */
function collectWorkPreviewImages(work) {
  const results = [];
  const seen = new Set();
  const pushImg = (src, label) => {
    if (!isSafeUrl(src)) return;
    const clean = src.trim();
    if (seen.has(clean)) return;
    seen.add(clean);
    results.push({ src: clean, label: label || work.title || "スクリーンショット" });
  };

  const media = work.media || {};
  pushImg(media.thumbnail, work.title);
  if (Array.isArray(media.gallery)) {
    media.gallery.forEach((g) => g && pushImg(g.src, g.caption));
  }
  if (Array.isArray(media.comparisons)) {
    media.comparisons.forEach((c) => c && pushImg(c.after, c.caption));
  }
  if (Array.isArray(work.techAreas)) {
    work.techAreas.forEach((area) => {
      if (!area) return;
      if (Array.isArray(area.gallery)) {
        area.gallery.forEach((g) => g && pushImg(g.src, g.caption));
      }
      if (Array.isArray(area.comparisons)) {
        area.comparisons.forEach((c) => c && pushImg(c.after, c.caption));
      }
    });
  }
  return results.slice(0, 4);
}

/**
 * Steam ストアの「注目作品」ステージを描画する
 * @param {WorkItem[]} worksList
 */
function renderFeaturedStage(worksList) {
  if (!sidebarWorks || worksList.length === 0) return;
  const tabsEl = document.getElementById("featured-tabs");
  const featuredTitle = document.getElementById("featured-title");
  let activeWorkIndex = 0;

  const renderSlide = (index) => {
    activeWorkIndex = index;
    const work = worksList[index];
    sidebarWorks.textContent = "";

    if (featuredTitle) {
      const showFeaturedLabel = work.id === "easly-engine";
      featuredTitle.classList.toggle("is-hidden", !showFeaturedLabel);
      featuredTitle.setAttribute("aria-hidden", String(!showFeaturedLabel));
    }

    const previews = collectWorkPreviewImages(work);
    const mainMediaWrap = document.createElement("div");
    mainMediaWrap.className = "steam-stage-main";

    const mainBtn = document.createElement("button");
    mainBtn.type = "button";
    mainBtn.className = "steam-stage-media-btn";
    mainBtn.setAttribute("aria-label", `${work.title} の詳細を開く`);
    mainBtn.addEventListener("click", () => showDetail(work));

    if (previews[0]) {
      const mainImg = document.createElement("img");
      mainImg.className = "steam-stage-main-img";
      mainImg.src = previews[0].src;
      mainImg.alt = previews[0].label || work.title || "制作実績";
      mainBtn.appendChild(mainImg);
      attachHoverVideoPreview(mainBtn, work.media && work.media.video);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "work-thumb-placeholder steam-stage-placeholder";
      placeholder.textContent = "Screenshot Coming Soon";
      mainBtn.appendChild(placeholder);
    }
    mainMediaWrap.appendChild(mainBtn);

    const infoPanel = document.createElement("div");
    infoPanel.className = "steam-stage-info";

    const meta = document.createElement("div");
    meta.className = "steam-stage-meta";
    const genre = document.createElement("span");
    genre.className = "work-genre-tag";
    genre.textContent = work.genre || "制作実績";
    meta.appendChild(genre);
    if (work.period) {
      const period = document.createElement("span");
      period.className = "work-period-tag";
      period.textContent = work.period;
      meta.appendChild(period);
    }

    const title = document.createElement("h3");
    title.className = "steam-stage-title";
    title.textContent = work.title || "無題の作品";

    // 2×2 サブサムネイル（ホバー・クリックで左メイン画像を切り替え）
    const subGrid = document.createElement("div");
    subGrid.className = "steam-sub-thumbs";
    previews.forEach((p, idx) => {
      const subBtn = document.createElement("button");
      subBtn.type = "button";
      subBtn.className = idx === 0 ? "steam-sub-thumb is-active" : "steam-sub-thumb";
      subBtn.setAttribute("aria-label", `${p.label} を表示`);
      const img = document.createElement("img");
      img.src = p.src;
      img.alt = "";
      img.loading = "lazy";
      subBtn.appendChild(img);

      const activateThumb = () => {
        mainImg.src = p.src;
        mainImg.alt = p.label;
        subGrid.querySelectorAll(".steam-sub-thumb").forEach((el) => el.classList.remove("is-active"));
        subBtn.classList.add("is-active");
      };
      subBtn.addEventListener("mouseenter", activateThumb);
      subBtn.addEventListener("click", activateThumb);
      subGrid.appendChild(subBtn);
    });

    const summary = createTextParagraph(work.summary || "");
    summary.className = "steam-stage-summary";

    const techWrap = document.createElement("div");
    techWrap.className = "steam-stage-tags";
    (Array.isArray(work.tech) ? work.tech.slice(0, 3) : []).forEach((t) => {
      const tag = document.createElement("span");
      tag.className = "steam-stage-tag";
      tag.textContent = t;
      techWrap.appendChild(tag);
    });

    const actionRow = document.createElement("div");
    actionRow.className = "steam-stage-actions";
    const detailBtn = document.createElement("button");
    detailBtn.type = "button";
    detailBtn.className = "btn-solid";
    detailBtn.textContent = "詳細を見る";
    detailBtn.addEventListener("click", () => showDetail(work));
    actionRow.appendChild(detailBtn);

    infoPanel.append(meta, title);
    if (previews.length > 1) infoPanel.appendChild(subGrid);
    infoPanel.append(summary, techWrap, actionRow);

    sidebarWorks.append(mainMediaWrap, infoPanel);
    sidebarWorks.hidden = false;

    if (tabsEl) {
      tabsEl.querySelectorAll(".featured-tab-btn").forEach((btn, i) => {
        btn.setAttribute("aria-selected", String(i === activeWorkIndex));
      });
    }
  };

  if (tabsEl) {
    tabsEl.textContent = "";
    worksList.forEach((work, i) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "featured-tab-btn";
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", String(i === 0));
      tab.textContent = work.title ? work.title.split(" (")[0] : `作品 ${i + 1}`;
      tab.addEventListener("click", () => renderSlide(i));
      tabsEl.appendChild(tab);
    });
  }

  renderSlide(0);
}

/**
 * 実績一覧を Steam ストアリスト行として描画する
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

  renderFeaturedStage(worksList);

  worksList.forEach((work, index) => {
    const isFeatured = index === 0;
    const board = document.createElement("article");
    board.className = "roadmap-board work-capsule-row";
    board.dataset.workIndex = String(index);

    const mediaCol = document.createElement("div");
    mediaCol.className = "work-capsule-media";
    const thumb = createWorkThumbnail(work, isFeatured);
    thumb.addEventListener("click", () => showDetail(work));
    mediaCol.appendChild(thumb);

    const bodyCol = document.createElement("div");
    bodyCol.className = "work-capsule-body";

    const title = document.createElement("h3");
    title.className = "work-title";
    title.textContent = work.title || "無題の作品";
    title.addEventListener("click", () => showDetail(work));

    const summary = createTextParagraph(work.summary || "");
    summary.className = "work-summary";

    const techLine = document.createElement("div");
    techLine.className = "work-tech-line";
    const techs = Array.isArray(work.tech) ? work.tech.slice(0, 5) : [];
    techs.forEach((t) => {
      const chip = document.createElement("span");
      chip.className = "material-orb work-tech-item";
      chip.textContent = t;
      techLine.appendChild(chip);
    });

    bodyCol.append(title, summary, techLine);

    const sideCol = document.createElement("div");
    sideCol.className = "work-capsule-side";

    const genreTag = document.createElement("span");
    genreTag.className = "work-genre-tag";
    genreTag.textContent = work.genre || "制作実績";

    const periodTag = document.createElement("span");
    periodTag.className = "work-period-tag";
    periodTag.textContent = work.period || "";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-secondary";
    btn.textContent = "詳細を見る";
    btn.addEventListener("click", () => showDetail(work));

    sideCol.append(genreTag, periodTag, btn);
    board.append(mediaCol, bodyCol, sideCol);
    listEl.appendChild(board);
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

  const galleryItems = Array.isArray(media.gallery)
    ? media.gallery.filter((g) => g && isSafeUrl(g.src))
    : [];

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

  if (PROFILE.name) {
    const parts = String(PROFILE.name).split(/\s*\/\s*/);
    profileName.textContent = "";
    profileName.appendChild(document.createTextNode(parts[0] || ""));
    if (parts[1]) {
      const sub = document.createElement("span");
      sub.className = "profile-name-sub";
      sub.textContent = parts.slice(1).join(" / ");
      profileName.appendChild(sub);
    }
  }
  if (PROFILE.role) profileRole.textContent = PROFILE.role;

  profileBio.textContent = PROFILE.bio || "";
  profileBio.hidden = !PROFILE.bio;

  renderProfileLinks(PROFILE.links);
  renderSkills(PROFILE.skills);
  renderHistory(PROFILE.history);
  renderAbout(PROFILE.about);
}

const WORLD_STYLE_KEY = "portfolio_world_style_v5";
const VALID_WORLD_STYLES = new Set(["evolution", "stone", "lab"]);

/**
 * サイト全体の質感テーマを切り替える
 * @param {string} styleName
 */
function setWorldStyle(styleName) {
  const target = VALID_WORLD_STYLES.has(styleName) ? styleName : "stone";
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
 * 質感切替ボタンと保存済みスタイルを初期化する
 */
function initWorldStyle() {
  let saved = "stone";
  try {
    saved = localStorage.getItem(WORLD_STYLE_KEY) || "stone";
  } catch (_) {
    saved = "stone";
  }

  setWorldStyle(saved);

  document.querySelectorAll(".style-btn[data-style-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setWorldStyle(btn.dataset.styleTarget || "evolution");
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
