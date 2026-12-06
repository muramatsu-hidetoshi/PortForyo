# ポートフォリオサイト改善・拡充計画

## Goal Description
現在の最小骨格（テキスト中心・素の HTML 表示）から、**ゲーム・グラフィックス／C++・シェーダー系エンジニアの就活で「開いて 3 秒で技術力と作品の魅力が伝わる」ポートフォリオ**へ引き上げる。
特に「自己開示の不足」と「文字ばかりで画像・映像がない点」を最優先で解消し、あわせて UI/レイアウト・詳細閲覧体験・技術的見せ方・運用面（キャッシュ・OGP）を段階的に整備する。

---

## 現在の進行度（2026-12-05 更新）
- **基盤・コンテンツ整備（完了）**: `data/works.js` / `data/profile.js` 分離、`EaslyEngine`・`LightingSimulation`・`鼓動の刃`（Siv3D ゲームジャム）の実績＆制作背景（`origin`）・こだわり（`commitment`）記載、全作品の GitHub リンク反映、スキルアイコン＆経験年数表示、ページ内目次・フッター追加済み。
- [x] **Phase 1: 自己開示の拡充（完了）** — 氏名・読み仮名（村松 秀哉 / ムラマツ ヒデトシ）・肩書（28 卒）・開発スタンス・好きなゲーム・SNS/GitHub/Email リンク・`About` セクション・スキル追記済み
- [x] **Phase 2: 画像・映像メディア対応（完了）** — `assets/works/` 整理、`EaslyEngine`（サムネ＆動画）、`LightingSimulation`（スクショ 3 枚ギャラリー）、`鼓動の刃`（サムネ＆YouTube 埋め込み＋`file://` フォールバック）実装済み
- [x] **Phase 3: デザイン・UI/UX 刷新（完了）** — WorldStyle 4 種切替、スタイル連動ホバー演出、詳細モーダル化、段落・見出し分離、スマホ版行間・余白調整済み
- [x] **Phase 4: 公開品質仕上げ（完了）** — キャッシュ対策（`?v=20261206`）、OGP / Twitter Card 設定、`M`・`H` モチーフ SVG ファビコン、表記校正・フッター追加済み
- [x] **Phase 5: フォント・見出し・UI 刷新（完了）** — Google Fonts（`Space Grotesk` / `IBM Plex Sans JP` / `JetBrains Mono`）導入、Engine Dark 初期テーマ化、`01 //` 廃止（英語＋日本語サブ表記）、代表作フィーチャーレイアウト、Skills/History/About 軽量化済み

---

## 全体ロードマップ（詳細）

---

## Open Questions（確定事項メモ）

1. **自己開示の範囲**:
   - `PROFILE.name` は実名／ハンドルネーム／併記のどれにするか？（現在は仮の `"田中太郎 / Tanaka Taro"`）
   - 載せたい外部リンク（GitHub、X / Twitter、Zenn / Qiita、YouTube、メールアドレスなど）
2. **映像・画像の形式**:
   - 動画は **ローカル `.mp4`（リポジトリ同梱・数 MB 圧縮）** と **YouTube（限定公開埋め込み / リンク）** のどちらをメインにするか？（両方対応も可）
3. **デザインの方向性**:
   - グラフィックス・シェーダー系のスクリーンショットが映える **ダークテーマ基調** にするか、**ライトテーマ／切り替え対応** にするか？
4. **作品詳細の見せ方**:
   - 一覧から「詳細を見る」を押した際、**モーダルウィンドウ（ポップアップ）** と **現在のようなページ内展開（＋一覧へ戻る導線強化）** のどちらにするか？

---

## Proposed Changes

### Phase 1: 自己開示の拡充（Profile & Contact）

#### [MODIFY] [profile.js](data/profile.js)
- `name` を実名・ハンドルネームへ更新。
- `bio` に「何を専門にし、どんなゲーム／描画を作りたいエンジニアなのか（強み・志向）」を 2〜3 文で追記。
- `links` 配列（GitHub、X、ブログ、連絡先等）をスキーマに追加。
- `skills` に現在の実力に合わせて `HLSL`・`DirectX 11`・`Lua`・`ImGui` 等を整理・反映。

#### [MODIFY] [index.html](index.html) / [main.js](main.js)
- ヘッダー（または新設する About / Contact 領域）に外部リンクボタンを描画する処理を追加。

---

### Phase 2: 画像・映像メディア対応（Visuals & Gallery）

#### [NEW] `assets/works/` ディレクトリ構成
- `assets/works/easly-engine/`、`assets/works/lighting-simulation/` を用意し、サムネイル（`.png` / `.webp`）・デモ動画（`.mp4`）・比較スクリーンショットを格納するルールを整備。

#### [MODIFY] [works.js](data/works.js)
- `WorkMedia` スキーマを拡張：
  ```js
  /**
   * @typedef {Object} WorkGalleryItem
   * @property {string} src - 画像パス
   * @property {string} [caption] - 説明（例: "PBR vs 2.5D Toon 比較" / "クラスター負荷ヒートマップ"）
   */
  ```
- 各作品に `thumbnail`（一覧カード用）、`video`（ローカル mp4 または YouTube ID/URL）、`gallery`（複数枚の技術解説画像）を設定可能にする。

#### [MODIFY] [main.js](main.js)
- `renderWorks()`：一覧カードの上部にサムネイル画像（未設定時はプレースホルダ枠）を表示し、文字だけの印象をなくす。
- `renderDetailMedia()`：動画（自動ループ設定や YouTube iframe 埋め込み対応）＋キャプション付きギャラリー表示＋画像クリックで拡大する簡易ライトボックスを実装。

---

### Phase 3: UI・デザイン刷新 & 「読まなくても伝わる」工夫

#### [MODIFY] [style.css](style.css) / [index.html](index.html)
- **配色・余白・タイポグラフィ**: グラフィックス作品が引き立つ配色（ダーク基調推奨）と、最大幅 `1000px` 程度の 2 カラム（PC）/ 1 カラム（スマホ）カードグリッドを導入。
- **技術タグのバッジ化**: 実績カードの `使用技術: A / B / C` を、視認性の高いピル型タグ（バッジ）表示に変更し、主要技術（例：`C++` / `DirectX 11` / `HLSL`）が一目で分かるようにする。
- **文字情報の階層化**:
  - カード上には「サムネイル」「タイトル」「1〜2 行のキャッチコピー」「主要技術タグ 4〜5 個」だけを表示して情報過多を防ぐ。
  - 長文の `origin` や技術詳細リストは詳細モーダル（またはアコーディオン）内に整理し、興味を持った人が深く読める構造にする。

---

### Phase 4: 公開品質仕上げ（Deploy & Polish）

#### [MODIFY] [index.html](index.html)
- OGP メタタグ（`og:title`, `og:description`, `og:image`）とファビコンを設定し、URL 共有時の見栄えを向上。
- CSS / JS 読み込みにキャッシュバスター（`?v=YYYYMMDD` 等）を付与し、GitHub Pages 更新時のキャッシュ残りを防止。

---

## Verification Plan

### Manual Verification
1. **ローカル `file://` 直開き確認**:
   - `index.html` をブラウザで直接開き、CORS エラーや画像/動画パス切れが発生しないこと、未設定メディアが適切に非表示・フォールバックされることを確認する。
2. **レスポンシブ確認**:
   - Chrome DevTools（モバイル幅 `375px`〜タブレット `768px`〜PC `1280px`）でレイアウト崩れ・文字はみ出しがないことを確認する。
3. **XSS・安全性確認**:
   - 全テキスト描画が `textContent`、リンク・メディア URL が `isSafeUrl()` 経由であることを確認する。
4. **GitHub Pages デプロイ確認**:
   - `git push` 後、公開 URL でキャッシュ残りなく最新表示・動画再生・外部リンク遷移が動作することを確認する。
