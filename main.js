
const profileName = document.getElementById("profile-name");
const profileRole = document.getElementById("profile-role");
const profileBio = document.getElementById("profile-bio");
const skillsSection = document.getElementById("skills");
const skillsList = document.getElementById("skills-list");
const historySection = document.getElementById("history");
const historyList = document.getElementById("history-list");

const listEl = document.getElementById("works-list");
const detailSection = document.getElementById("work-detail");
const detailTitle = document.getElementById("detail-title");
const detailMeta = document.getElementById("detail-meta");
const detailSummary = document.getElementById("detail-summary");
const detailOriginWrap = document.getElementById("detail-origin-wrap");
const detailOrigin = document.getElementById("detail-origin");
const detailMedia = document.getElementById("detail-media");
const detailHighlightsWrap = document.getElementById("detail-highlights-wrap");
const detailHighlights = document.getElementById("detail-highlights");
const detailLinksWrap = document.getElementById("detail-links-wrap");
const detailLinks = document.getElementById("detail-links");
const closeBtn = document.getElementById("close-detail");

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
 * http(s) または安全な相対パスかどうかを判定する
 * @param {unknown} rawUrl
 * @returns {boolean}
 */
function isSafeUrl(rawUrl) {
  if (typeof rawUrl !== "string") return false;
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  if (/^(javascript|data|vbscript):/i.test(trimmed)) return false;
  if (/^https?:\/\//i.test(trimmed)) return true;
  return !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed);
}

/**
 * 実績一覧を描画する
 */
function renderWorks() {
  listEl.textContent = "";

  const worksList = typeof WORKS !== "undefined" && Array.isArray(WORKS) ? WORKS : [];
  if (worksList.length === 0) {
    listEl.appendChild(createTextParagraph("制作実績が登録されていません。"));
    return;
  }

  worksList.forEach((work) => {
    const item = document.createElement("div");
    item.className = "work-item";

    const title = document.createElement("h3");
    title.textContent = work.title || "無題の作品";

    const techText = Array.isArray(work.tech) && work.tech.length > 0
      ? `使用技術: ${work.tech.join(" / ")}`
      : "";
    const metaParts = [work.period, work.teamSize].filter(Boolean);
    const metaText = metaParts.join(" | ");

    const summary = createTextParagraph(work.summary || "");

    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "詳細を見る";
    btn.addEventListener("click", () => showDetail(work));

    item.appendChild(title);
    if (techText) item.appendChild(createTextParagraph(techText));
    if (metaText) item.appendChild(createTextParagraph(metaText));
    item.append(summary, btn);
    listEl.appendChild(item);
  });
}

/**
 * 詳細パネルのメディア領域を描画する（未設定・読込失敗時は非表示）
 * @param {WorkItem} work
 */
function renderDetailMedia(work) {
  detailMedia.textContent = "";
  const media = work.media || {};

  const hideIfEmpty = () => {
    if (detailMedia.childElementCount === 0) {
      detailMedia.hidden = true;
    }
  };

  if (isSafeUrl(media.video)) {
    const video = document.createElement("video");
    video.src = media.video.trim();
    video.controls = true;
    video.preload = "metadata";
    video.addEventListener("error", () => {
      video.remove();
      hideIfEmpty();
    });
    detailMedia.appendChild(video);
  }

  if (isSafeUrl(media.thumbnail)) {
    const img = document.createElement("img");
    img.src = media.thumbnail.trim();
    img.alt = work.title ? `${work.title} のスクリーンショット` : "制作実績画像";
    img.addEventListener("error", () => {
      img.remove();
      hideIfEmpty();
    });
    detailMedia.appendChild(img);
  }

  detailMedia.hidden = detailMedia.childElementCount === 0;
}

/**
 * 詳細パネルの技術的工夫点リストを描画する
 * @param {string[] | undefined} highlights
 */
function renderDetailHighlights(highlights) {
  detailHighlights.textContent = "";
  const items = Array.isArray(highlights) ? highlights.filter(Boolean) : [];
  items.forEach((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    detailHighlights.appendChild(li);
  });
  detailHighlightsWrap.hidden = items.length === 0;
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
 * 選択した実績の詳細を表示する
 * @param {WorkItem} work
 */
function showDetail(work) {
  detailTitle.textContent = work.title || "無題の作品";

  detailMeta.textContent = "";
  if (Array.isArray(work.tech) && work.tech.length > 0) {
    detailMeta.appendChild(createTextParagraph(`使用技術: ${work.tech.join(" / ")}`));
  }
  const periodAndTeam = [work.period, work.teamSize].filter(Boolean).join(" | ");
  if (periodAndTeam) {
    detailMeta.appendChild(createTextParagraph(`制作期間・体制: ${periodAndTeam}`));
  }
  if (work.role) {
    detailMeta.appendChild(createTextParagraph(`担当箇所: ${work.role}`));
  }

  detailSummary.textContent = work.summary || "";
  detailOrigin.textContent = work.origin || "";
  detailOriginWrap.hidden = !work.origin;
  renderDetailMedia(work);
  renderDetailHighlights(work.highlights);
  renderDetailLinks(work.links);

  detailSection.hidden = false;
  detailSection.scrollIntoView({ behavior: "smooth" });
}

closeBtn.addEventListener("click", () => {
  detailSection.hidden = true;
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
 * アイコン付きのスキルバッジ要素を生成する
 * @param {string} name
 * @returns {HTMLSpanElement}
 */
function createSkillBadge(name) {
  const badge = document.createElement("span");
  badge.className = "skill-badge";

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
      if (item) badges.appendChild(createSkillBadge(item));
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
    li.appendChild(createTextParagraph(heading));
    if (item.detail) {
      li.appendChild(createTextParagraph(item.detail));
    }
    historyList.appendChild(li);
  });

  historySection.hidden = validItems.length === 0;
  const historyNavLink = document.querySelector('.page-nav a[href="#history"]');
  if (historyNavLink) historyNavLink.hidden = historySection.hidden;
}

/**
 * プロフィール・スキル・経歴を描画する
 */
function renderProfile() {
  if (typeof PROFILE === "undefined" || !PROFILE) {
    skillsSection.hidden = true;
    historySection.hidden = true;
    return;
  }

  if (PROFILE.name) profileName.textContent = PROFILE.name;
  if (PROFILE.role) profileRole.textContent = PROFILE.role;

  profileBio.textContent = PROFILE.bio || "";
  profileBio.hidden = !PROFILE.bio;

  renderSkills(PROFILE.skills);
  renderHistory(PROFILE.history);
}

renderProfile();
renderWorks();
