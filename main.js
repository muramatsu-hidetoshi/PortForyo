const DEBUG_WORKS = [
  {
    id: "work-1",
    title: "[DEBUG] Work 01: DirectX 12 Renderer",
    tech: "C++ / DirectX 12 / HLSL",
    summary: "[DEBUG] 一覧用の短い説明テキストです。",
    detail: "[DEBUG] 詳細表示テキスト：担当箇所・技術的な工夫点・課題解決などをここに記述します。"
  },
  {
    id: "work-2",
    title: "[DEBUG] Work 02: 3D Action Game",
    tech: "C++ / Unreal Engine 5",
    summary: "[DEBUG] 2つ目の制作実績デバッグ項目です。",
    detail: "[DEBUG] 詳細表示テキスト：動画や画像、使用技術の詳細をここに追加できます。"
  }
];

const listEl = document.getElementById("works-list");
const detailSection = document.getElementById("work-detail");
const detailTitle = document.getElementById("detail-title");
const detailTech = document.getElementById("detail-tech");
const detailDesc = document.getElementById("detail-desc");
const closeBtn = document.getElementById("close-detail");

function renderWorks() {
  listEl.textContent = "";

  DEBUG_WORKS.forEach((work) => {
    const item = document.createElement("div");
    item.className = "work-item";

    const title = document.createElement("h3");
    title.textContent = work.title;

    const tech = document.createElement("p");
    tech.textContent = `[DEBUG] Tech: ${work.tech}`;

    const summary = document.createElement("p");
    summary.textContent = work.summary;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "[DEBUG] 詳細を表示";
    btn.addEventListener("click", () => showDetail(work));

    item.append(title, tech, summary, btn);
    listEl.appendChild(item);
  });
}

function showDetail(work) {
  detailTitle.textContent = work.title;
  detailTech.textContent = `[DEBUG] Tech: ${work.tech}`;
  detailDesc.textContent = work.detail;
  detailSection.hidden = false;
  detailSection.scrollIntoView({ behavior: "smooth" });
}

closeBtn.addEventListener("click", () => {
  detailSection.hidden = true;
});

renderWorks();
