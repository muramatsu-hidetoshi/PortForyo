# ポートフォリオ開発 引継ぎ書（2026-12-16）

## 1. プロジェクト概要・前提ルール
- **概要**: 村松 秀哉（HAL東京 2028年3月卒業予定）のゲーム／グラフィックスプログラマ向けポートフォリオサイト。ビルド不要・`file://` 直開き対応（HTML / CSS / Vanilla JS）。
- **公開除外ファイル**: ルートにある `INTERVIEW_QUESTIONS.md`・`面接_回答確定.md`・`面接想定QA.md` は個人用メモのため、Git 公開リポジトリにはコミットしない。
- **参照制限**: このフォルダ内のファイルのみを参照する（別プロジェクトフォルダは参照しない）。

---

## 2. これまでに実装・完了したこと
1. **視認性・余白・情報階層の改善**
   - 配色コントラスト調整、本文行幅制限（`max-width: 64ch`）、技術バッジの無彩色化・3個制限。
   - `About` の趣味項目を初期折りたたみ化、`works.js` の要約平易化、`frameTime` 表示はコメントアウト。
2. **スマホ表示デバッグプレビュー機能**
   - フッターの `Mobile Preview` ボタン（または `?debug=mobile`）で、PC 上から `375px` / `390px` のスマホ表示を確認可能（`iframe` + `?embedded=1`）。
3. **3段階ネスト構成（`techAreas`）と画像配置**
   - 全3作品（`EaslyEngine` / `LightingSimulation` / `鼓動の刃`）に `techAreas` を導入し、「第1層カード → 第2層カテゴリ索引 → 第3層排他インライン展開」を実装。
   - 第3層内に比較スライダー（`comparisons`）やギャラリー（`gallery`）を描画する `appendComparisonsAndGallery()` を共通化。
4. **フィードバック記録と「開発ストーリー（起・承・転・結）」の新設**
   - 面接・面談の FB と立て直し方針を [FEEDBACK.md](FEEDBACK.md) に保存・プッシュ済み。
   - `EaslyEngine` の `commitment`（こだわり）を等身大の本音ベースへ書き直し。
   - `使用技術と実装詳細` の上に **「開発ストーリー（起・承・転・結）」**（`#detail-story-wrap` / `renderDetailStory()`）を新設し、`EaslyEngine` の Deferred Shading / G-Buffer（3枚キャンバス＋Depth）／失敗談2件／最終対応を実装。

---

## 3. 現在の Git 状態（未コミットあり）
以下の4ファイルが **未コミット（`story` 新設と `commitment` 更新分）**：
- `data/works.js`
- `index.html`
- `main.js`
- `style.css`

※ `FEEDBACK.md` はコミット＆プッシュ済み（`8aa5fe6`、その後 `aefd1e2` をプル済み）。

---

## 4. 次のチャットでの作業候補（TODO）
1. **直前変更の確認とコミット＆プッシュ**
   - `EaslyEngine` の「開発ストーリー（起・承・転・結）」と `commitment` の表示をブラウザで確認し、問題なければコミット＆プッシュする（`HANDOVER.md` を Git に残すか除外するかも確認）。
2. **`FEEDBACK.md` に沿った技術項目の精査・ストーリー化**
   - 今の `techAreas`（特に `EaslyEngine` の後半項目や `LightingSimulation`）から、「自分の言葉・コードで説明できない専門用語の羅列」を削る・絞る。
   - 自分で語れるテーマ（例：`WorldStyle`、`Juice`、`LightingSimulation` の要素など）を、今回作った「起・承・転・結（問題 → 試したこと → 失敗談 → 最終対応）」へブラッシュアップする。
3. **（任意）`LightingSimulation` の追加スクショ反映**
   - 複数シャドウ単独、GPU Profiler 棒グラフ、SMAA Edges/Weights 等の画像が追加されたら、各 `techAreas` の `gallery` に配置する。
