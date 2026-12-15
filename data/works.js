/**
 * 制作実績データ定義（file:// 直開き対応のため JS 配列として管理）
 *
 * @typedef {Object} WorkGalleryItem
 * @property {string} src - ローカル画像パス（例: "assets/works/easly-engine/compare.png"）
 * @property {string} [caption] - 画像の説明文（例: "PBR vs 2.5D Toon 比較"）
 *
 * @typedef {Object} WorkComparisonItem
 * @property {string} before - 適用前（左側）の画像パス
 * @property {string} after - 適用後（右側）の画像パス
 * @property {string} [beforeLabel] - 左側のラベル（例: "Default"）
 * @property {string} [afterLabel] - 右側のラベル（例: "Toon"）
 * @property {string} [caption] - 比較画像の説明文
 *
 * @typedef {Object} WorkMedia
 * @property {string} [thumbnail] - 一覧カード用サムネイル画像パス（例: "assets/works/easly-engine/thumb.png"）
 * @property {string} [video] - ローカル動画パス（.mp4 等）または YouTube URL
 * @property {WorkComparisonItem[]} [comparisons] - Before/After スライダー比較画像
 * @property {WorkGalleryItem[]} [gallery] - 詳細パネル用の解説画像ギャラリー
 *
 * @typedef {Object} WorkLink
 * @property {string} label - リンク表示名（例: "GitHub", "YouTube"）
 * @property {string} url - 遷移先 URL
 *
 * @typedef {Object} WorkTechArea
 * @property {string} category - カテゴリ名（例: "描画", "手触り演出"）
 * @property {string} title - 1行索引の見出し（例: "Deferred Shading / WorldStyle / PostFX"）
 * @property {string} [summary] - 第3層の概要文
 * @property {string[]} [tags] - 関連技術・機能ミニタグ
 * @property {Array<string | { title: string, body?: string, rows?: Array<{ label: string, text: string }>, tags?: string[] }>} [items] - 詳細項目・課題と対策
 *
 * @typedef {Object} WorkItem
 * @property {string} id - 一意識別子
 * @property {string} title - 作品タイトル
 * @property {string} [genre] - ジャンル（例: "自作ゲームエンジン"）
 * @property {string} summary - 一覧カード用の短い概要（1〜2文）
 * @property {string[]} tech - 使用技術一覧
 * @property {string} period - 制作期間
 * @property {string} teamSize - 制作体制・人数
 * @property {string} role - 担当箇所
 * @property {string | string[]} [origin] - 制作背景・動機
 * @property {string | string[]} [commitment] - こだわりポイント
 * @property {WorkTechArea[]} [techAreas] - カテゴリ別の技術詳細（3段階ネスト表示用）
 * @property {Array<string | Object>} [challenges] - 技術的な課題と解決・改善点（箇条書き）
 * @property {Array<string | Object>} highlights - 技術的な工夫点・実装内容（箇条書き）
 * @property {{ before?: string, after: string, note?: string }} [frameTime] - フレームタイム実測値
 * @property {WorkMedia} [media] - 画像・動画パス（未設定時は非表示）
 * @property {WorkLink[]} [links] - 関連リンク（未設定時は非表示）
 */

/** @type {WorkItem[]} */
const WORKS = [
  {
    id: "easly-engine",
    title: "EaslyEngine (イージリーエンジン)",
    genre: "自作ゲームエンジン",
    summary: "空間ごとの画風切り替えに加え、振動・ヒットストップなどの手触りや視覚効果、タイムライン演出を手軽に組み込めるゲームエンジンです。",
    tech: ["C++17", "DirectX 11", "HLSL", "Compute Shader", "C# (.NET hostfxr)", "Lua / sol2", "Dear ImGui", "FMOD", "Assimp"],
    period: "2026.06 - 現在",
    teamSize: "個人制作",
    // frameTime: {
    //   before: "16.7 ms",
    //   after: "6.9 ms",
    //   note: "CPU 処理を Compute Shader へ移行 (60 → 144 FPS)"
    // },
    role: "エンジン設計・レンダリング・GPGPU・視覚演出・スクリプト基盤・エディタUI 全般",
    origin: "ImGui でのツール制作をきっかけに自作エンジン開発を始めました。\n\nただ、周囲の同級生もゲームエンジンやエディタ機能を作っていたため、「他のエンジンとどう差別化するか」という核を模索していました。\n\nそんな中、TGS で多くの作品に触れて「世界観の統一」と「操作に対する心地よい手触り」が完成度に不可欠だと気づき、初心者でもその両方を手軽に作れる仕組み（WorldStyle・Juice）を核として組み込むことにしました。",
    commitment: "既製アセットを複数組み合わせると、どうしてもモデルの質感がバラバラになって「作った感」が抜けないのが嫌でした。そこで、アセット側をいちいち作り直さなくても、空間側の設定（WorldStyle）だけで全体のトーンを強制的に揃えられるようにこだわりました。\n\nまた、ヒットストップや画面シェイクなどの演出も「プランナーから追加してほしいという要望はあるが、毎回組むのは少し面倒」と感じることが多いため、ゲームロジックを書く側が迷わず 1 行で呼び出せる手軽さ（Juice）を優先しています。\n\nそのうえで「世界全体は統一しつつも、主役キャラだけはアニメ調で目立たせたい」「金属パーツだけメタリック感を出したい」と思い、オブジェクト単位でライティングモデルを切り替えられる仕組みも組み込みました。",
    techAreas: [
      {
        category: "描画",
        title: "Deferred Shading / WorldStyle / PostFX",
        summary: "マテリアル単位の陰影モデル切り替えと、空間単位での画風ブレンド・ポスト処理パイプラインを構築しました。",
        items: [
          {
            title: "Deferred Shading とマルチ・ライティングモデル",
            body: "G-Buffer に Lighting ID を格納し、マテリアル単位で陰影モデルを動的切替",
            tags: ["Lambert", "Toon", "Blinn-Phong", "Oren-Nayar"]
          },
          {
            title: "WorldStyle（空間ごとの画風ブレンド）",
            body: "ボリュームの優先度とフェード距離に応じ、世界の画風を滑らかに切替",
            tags: ["SceneRT", "Bloom", "Fog", "Outline", "ToneMap", "Grading", "Vignette"]
          },
          {
            title: "ポストプロセス＆アンチエイリアシング",
            body: "立体感と滑らかな輪郭を両立する描画パイプラインを構築",
            tags: ["SSAO", "Bloom", "SMAA", "TAA", "デプスシャドウ"]
          },
          {
            title: "課題：マテリアル発色と後段パイプラインのギャップ調整",
            rows: [
              { label: "原因", text: "後段のライティングやポスト処理での再加工による色味ズレ" },
              { label: "対策", text: "ライティング側とポスト処理側の露出・トーンマップを切り分けて調整" }
            ],
            tags: ["強制トゥーン化・影色ティント", "トーンマッピング", "カラーグレーディング"]
          }
        ]
      },
      {
        category: "手触り演出",
        title: "Juice システム（ヒットストップ・カメラシェイク他）",
        summary: "操作に対する心地よいフィードバック（手触り）を一括制御する仕組みを実装しました。",
        items: [
          {
            title: "視覚効果ジュース（ImpactSystem / JuiceStudio）",
            body: "演出一式をプリセット化し、コード1行や専用 ImGui ツールから一括発火",
            tags: ["ヒットストップ", "カメラシェイク", "放射ブラー", "集中線", "振動 / SE", "Lua / C# 連携"]
          }
        ]
      },
      {
        category: "スクリプト",
        title: "C# (.NET hostfxr) / Lua (sol2) マルチスクリプト基盤",
        summary: "用途に応じて C# の動的リロードと軽量な Lua スクリプトの両方を使い分けられる基盤です。",
        items: [
          {
            title: "C# / Lua デュアルランタイム",
            body: ".NET ランタイム組込みによる動的リロードと、軽量スクリプトのバインディングに対応",
            tags: [".NET hostfxr", "リフレクション連携", "Lua (sol2)"]
          }
        ]
      },
      {
        category: "基盤設計",
        title: "ECS-Lite / 空間分割コリジョン",
        summary: "連続メモリ配置と空間グリッドにより、処理効率と衝突判定の負荷を最適化しています。",
        items: [
          {
            title: "データ指向設計 (ECS-Lite) と空間分割コリジョン",
            body: "連続メモリ配置によるキャッシュ最適化と、空間グリッドでの衝突判定ブロードフェーズ高速化",
            tags: ["ComponentPool", "空間グリッド"]
          }
        ]
      },
      {
        category: "エディタ",
        title: "ImGui / タイムライン / ホットリロード",
        summary: "制作効率を高めるカットシーン編集ツールとリアルタイム再読み込み環境を備えています。",
        items: [
          {
            title: "タイムライン＆カットシーンエディタ自作",
            body: "13種のトラックをフレーム単位で制御し、プレビュー終了時の状態復元にも対応",
            tags: ["カメラ", "Transform補間", "Animation", "Audio", "VFX", "Juice演出"]
          },
          {
            title: "ImGui エディタ＆ホットリロード",
            body: "シーン編集からシェーダー・スクリプトのリアルタイム再読み込みまで対応",
            tags: ["ドッキング UI", "3D ギズモ", "JSON 保存", "HLSL / Lua / C# 再読込"]
          }
        ]
      },
      {
        category: "GPGPU",
        title: "GPU カリング",
        summary: "空間ハッシュ・Prefix Sum・カリングまでを Compute Shader で完結させ、大量オブジェクトの更新負荷を削減しました。",
        items: [
          {
            title: "GPU Boids & GPU Frustum Culling",
            body: "空間ハッシュと GPU Prefix Sum による近傍探索、分離・整列・結合演算、視錐台カリングを Compute Shader で実装",
            tags: ["BoidHashCS", "PrefixSumCS", "BoidCullCS", "GPUCulling", "ParticleCS"]
          }
        ]
      },
      {
        category: "ノードツール",
        title: "ShaderGraph / VFXGraph / VisualScript 自作",
        summary: "アーティストやゲームロジック担当が視覚的に制作できる 3 種のノードベースツールをエンジン内に統合しました。",
        items: [
          {
            title: "3種のノードグラフスタジオ",
            body: "シェーダー生成・VFX設計・ゲームロジック構築をノードベースで編集可能に",
            tags: ["ShaderGraphStudio", "VFXGraphStudio", "NodeGraphStudio", "Blackboard"]
          }
        ]
      },
      {
        category: "手触り・同期",
        title: "MeshShatter / BeatSync / GameTime 分離",
        summary: "破壊演出・音楽同期・ポーズ/スロー中の UI 独立駆動など、アクションゲーム向けの表現基盤を備えています。",
        items: [
          {
            title: "リアルタイム破砕・ビート同期・時間分離",
            body: "破片飛散の物理表現、FMOD 連携ビート判定、UnscaledDelta による UI/Tween の独立駆動を実装",
            tags: ["MeshShatter", "BeatSyncManager", "FMOD", "Tween", "Jolt Physics"]
          }
        ]
      },
      {
        category: "品質・診断",
        title: "GoogleTest 単体テスト / PolishAdvisor",
        summary: "コア機能の自動テストと、シーン設定の改善点を提示する診断機能により安定性と表現品質を高めています。",
        items: [
          {
            title: "EngineTests とシーン品質診断",
            body: "ビート同期やジュース挙動の単体テスト整備と、描画・音響設定の自動アドバイス機能を実装",
            tags: ["GoogleTest", "PolishAdvisor", "Undo / Redo"]
          }
        ]
      }
    ],
    challenges: [
      {
        title: "マテリアル発色と後段パイプラインのギャップ調整",
        rows: [
          { label: "原因", text: "後段のライティングやポスト処理での再加工による色味ズレ" },
          { label: "対策", text: "ライティング側とポスト処理側の露出・トーンマップを切り分けて調整" }
        ],
        tags: ["強制トゥーン化・影色ティント", "トーンマッピング", "カラーグレーディング"]
      }
    ],
    highlights: [
      {
        title: "Deferred Shading とマルチ・ライティングモデル",
        body: "G-Buffer に Lighting ID を格納し、マテリアル単位で陰影モデルを動的切替",
        tags: ["Lambert", "Toon", "Blinn-Phong", "Oren-Nayar"]
      },
      {
        title: "WorldStyle（空間ごとの画風ブレンド）",
        body: "ボリュームの優先度とフェード距離に応じ、世界の画風を滑らかに切替",
        tags: ["SceneRT", "Bloom", "Fog", "Outline", "ToneMap", "Grading", "Vignette"]
      },
      {
        title: "視覚効果ジュース（手触り演出の一括制御）",
        body: "演出一式をプリセット化し、コード1行や専用 ImGui ツールから一括発火",
        tags: ["ヒットストップ", "カメラシェイク", "放射ブラー", "集中線", "振動 / SE", "Lua / C# 連携"]
      },
      {
        title: "タイムライン＆カットシーンエディタ自作",
        body: "13種のトラックをフレーム単位で制御し、プレビュー終了時の状態復元にも対応",
        tags: ["カメラ", "Transform補間", "Animation", "Audio", "VFX", "Juice演出"]
      },
      {
        title: "ポストプロセス＆アンチエイリアシング",
        body: "立体感と滑らかな輪郭を両立する描画パイプラインを構築",
        tags: ["SSAO", "Bloom", "SMAA", "TAA", "デプスシャドウ"]
      },
      {
        title: "マルチスクリプト基盤（C# / Lua）",
        body: ".NET ランタイム組込みによる動的リロードと軽量スクリプトの両方に対応",
        tags: [".NET hostfxr", "リフレクション連携", "Lua (sol2)"]
      },
      {
        title: "データ指向設計 (ECS-Lite) と空間分割コリジョン",
        body: "連続メモリ配置によるキャッシュ最適化と空間グリッドでの衝突判定高速化",
        tags: ["ComponentPool", "ブロードフェーズ高速化"]
      },
      {
        title: "ImGui エディタ＆ホットリロード",
        body: "シーン編集からシェーダー・スクリプトのリアルタイム再読み込みまで対応",
        tags: ["ドッキング UI", "3D ギズモ", "JSON 保存", "HLSL / Lua / C# 再読込"]
      }
    ],
    media: {
      thumbnail: "assets/works/easly-engine/EaslyEngine.png",
      video: "assets/works/easly-engine/EaslyEngine紹介動画.mp4",
      comparisons: [
        {
          before: "assets/works/easly-engine/worldstyle-default.jpg",
          after: "assets/works/easly-engine/worldstyle-toon.jpg",
          beforeLabel: "Default",
          afterLabel: "Toon（ハードセル）",
          caption: "WorldStyle による画風切り替え比較（左右にドラッグして比較できます）"
        }
      ],
      gallery: []
    },
    links: [
      { label: "GitHub (amecomi)", url: "https://github.com/muramatsu-hidetoshi/DX11_Solo/tree/amecomi" }
    ]
  },
  {
    id: "lighting-simulation",
    title: "LightingSimulation (DirectX 11)",
    genre: "シミュレーション",
    summary: "リアルタイムで複数のライトを組み合わせて検証できるライティング実験ツールです。",
    tech: [
      "C++20",
      "DirectX 11",
      "HLSL (SM 5.0)",
      "Compute Shader",
      "MRT",
      "Clustered Shading",
      "Frustum Culling",
      "Split-Sum IBL",
      "PBR / 2.5D Toon",
      "SSAO",
      "SSR",
      "Volumetric Fog",
      "Bloom",
      "ACES ToneMap",
      "SMAA",
      "CSM",
      "Forward 半透明",
      "GPU Profiler",
      "Undo / Redo",
      "Dear ImGui",
      "ImGuizmo",
      "Assimp",
      "JSON (nlohmann)"
    ],
    period: "2026.08 - 現在",
    teamSize: "個人制作",
    // frameTime: {
    //   after: "7.21 ms",
    //   note: "138.7 FPS (RTX 4060 Ti)"
    // },
    role: "レンダリングパイプライン設計・シェーダー実装・エディタ基盤開発 全般",
    origin: "自作エンジン「EaslyEngine」で感じていた PBR 表現の違和感をきっかけに、描画パイプラインを見直して正しい PBR を一から構築し直した上で、各種ライトやポストプロセスが実際どう見えるのかを確かめたくて開発しました。\n\nまた、CEDEC 2024 の講演資料『セルルックとPBRの融合表現 ～ 技術研究：UE5でセルルックとPBRを既存技術で融合させて新しいLookを表現してみた』を読んで面白そうだと感じ、PBR と 2.5D セルルックの融合も取り入れています。",
    commitment: "任意の 3D モデルを読み込んで 2.5D の階調段階を調整できるほか、複数ライトのシャドウやシャドウ連動ボリュメトリックフォグを組み込んでいます。\n\nまた、Deferred レンダリングが苦手とする半透明表現（ガラス等）は Forward パスを併用するハイブリッド構成で補完し、Timestamp Query によるパス別 GPU 計測や Undo/Redo・未保存確認など、実験ツールとしての実用性も追求しました。",
    techAreas: [
      {
        category: "描画",
        title: "11パス Deferred + Forward ハイブリッド / PBR ⇔ 2.5D セルルック融合",
        summary: "Shadow から G-Buffer、Forward 半透明、各種ポスト処理まで11パスで構築し、PBR と 2.5D セルルックの連続ブレンドを実現しました。",
        items: [
          {
            title: "11パス構成の Deferred + Forward ハイブリッドパイプライン",
            body: "Shadow から G-Buffer、ライティング、Forward 半透明、各種ポスト処理まで一貫構築",
            tags: ["MRT 4枚", "Forward半透明", "SSAO", "SSR", "VolumetricFog", "EdgeRim", "Bloom", "ToneMap", "SMAA"]
          },
          {
            title: "PBR ⇔ 2.5D セルルック融合",
            body: "動的カーブテクスチャにより、リアルな質感とアニメ調陰影を連続的にブレンド",
            tags: ["256×1 動的カーブ", "9種シェーディングモデル"]
          },
          {
            title: "リニア HDR 空間と sRGB 色空間の整合管理",
            body: "入力でリニア化し、中間は R16G16B16A16_FLOAT で統一、最終 ToneMap で 1 回だけ sRGB 変換して二重ガンマ補正を防止",
            tags: ["sRGB → Linear", "R16G16B16A16_FLOAT", "ACES ToneMap"]
          },
          {
            title: "課題：二重フラグ管理による状態不整合の修正",
            rows: [
              { label: "原因", text: "パス全体と機能単位のフラグ不整合により UI から有効化不可" },
              { label: "対策", text: "原因を切り分け、UI 操作時に両フラグを自動同期するよう修正" }
            ],
            tags: ["EdgeRimPass", "シーン JSON 連携"]
          }
        ],
        gallery: [
          {
            src: "assets/works/lighting-simulation/Grass.png",
            caption: "新規ライト 5 種 ＋ Forward 半透明（ハイブリッド描画 1）"
          },
          {
            src: "assets/works/lighting-simulation/Grass2.png",
            caption: "新規ライト 5 種 ＋ Forward 半透明（ハイブリッド描画 2）"
          }
        ]
      },
      {
        category: "ライティング",
        title: "統一 LightData（全11種） / Split-Sum IBL / Clustered Shading",
        summary: "11種のライトを単一バッファで統一管理し、IBL と Clustered Shading による多灯ライティングに対応しています。",
        items: [
          {
            title: "統一 LightData（全11種）と Split-Sum IBL",
            body: "11種のライトを単一バッファで管理し、HDR 環境マップから IBL 用テクスチャを生成",
            tags: ["StructuredBuffer (112B)", "Area / IES", "512×512 Cubemap", "Irradiance / Prefilter / BRDF LUT", "影付き Volumetric Fog"]
          },
          {
            title: "課題：Compute Shader のリソースハザードと原子性担保",
            rows: [
              { label: "原因", text: "3,456スレッドの同時書き込み競合と、後続パスでの読み書き衝突" },
              { label: "対策", text: "アトミック加算で競合を解消し、CS 実行直後に UAV / SRV を必ず解除" }
            ],
            tags: ["Clustered Shading", "Frustum Culling", "最大256灯", "InterlockedAdd"]
          }
        ],
        comparisons: [
          {
            before: "assets/works/lighting-simulation/EnableShadowOff.png",
            after: "assets/works/lighting-simulation/EnableShadowON.png",
            beforeLabel: "Shadow OFF",
            afterLabel: "Shadow ON",
            caption: "影付き Volumetric Spot（Shadow ON で柱の隙間から光条と影が抜ける状態）"
          },
          {
            before: "assets/works/lighting-simulation/Defo.png",
            after: "assets/works/lighting-simulation/ClusterHeatmapON.png",
            beforeLabel: "通常描画",
            afterLabel: "Heatmap ON",
            caption: "Clustered Shading ヒートマップ & GPU プロファイラ"
          }
        ],
        gallery: [
          {
            src: "assets/works/lighting-simulation/スクリーンショット 2026-12-05 163714.png",
            caption: "エリアライト（テクスチャ投影 / Disk / Sphere / Ring / IES）と PBR 反射・SSR"
          },
          {
            src: "assets/works/lighting-simulation/スクリーンショット 2026-12-05 163730.png",
            caption: "シャドウ連動 Volumetric Fog（障害物で遮られるスポットライト光条・ゴッドレイ）"
          }
        ]
      },
      {
        category: "シャドウ",
        title: "配列シャドウマップ / CSM 安定化・プレビュー分離",
        summary: "複数ライトのシャドウ管理と、カメラ移動時でも影が震えない安定化処理を実装しました。",
        items: [
          {
            title: "課題：配列シャドウマップと ImGui プレビューの次元不一致解消",
            rows: [
              { label: "原因", text: "複数ライト用の配列テクスチャと 2D 前提の UI プレビューの次元不一致" },
              { label: "対策", text: "先頭スライスのみをコピーする 2D プレビュー用テクスチャを分離" }
            ],
            tags: ["Texture2DArray", "2D SRV", "CopySubresourceRegion"]
          },
          {
            title: "課題：透視投影シャドウの背後投影と CSM チラつき防止",
            rows: [
              { label: "原因", text: "w 除算符号反転による偽影と、カメラ移動時の影の震え" },
              { label: "対策", text: "クリップ空間の閾値ガードと、視錐台球半径＋テクセル単位スナップを実装" }
            ],
            tags: ["Spot / Point 6面", "CSM 3カスケード", "Texel Snapping"]
          }
        ],
        comparisons: [
          {
            before: "assets/works/lighting-simulation/VisualizeCascadesOff.png",
            after: "assets/works/lighting-simulation/VisualizeCascadesOn.png",
            beforeLabel: "通常表示",
            afterLabel: "カスケード可視化",
            caption: "CSM 可視化 & 複数ライトシャドウ（緑・黄・赤の距離別カスケード境界）"
          }
        ]
      },
      {
        category: "エディタ",
        title: "ホットリロード / GPU ピッキング / Undo・Redo",
        summary: "実験・検証の効率を高めるシェーダー再読み込み、GPU ピッキング、操作履歴管理を備えています。",
        items: [
          {
            title: "実験エディタ基盤（ホットリロード / GPU ピッキング / GPU プロファイラ）",
            body: "VS / PS / CS の即時再読み込み、1×1 ステージングコピーによるオブジェクト選択、パス単位の計測を実装",
            tags: ["VS/PS/CS ホットリロード", "GPU ピッキング", "GPU プロファイラ (Timestamp)", "Buffer Preview"]
          },
          {
            title: "課題：Undo / Redo における毎フレーム記録・ID ズレ対策",
            rows: [
              { label: "原因", text: "カメラ座標や再生時刻による毎フレーム履歴積み上がりと ID ズレ" },
              { label: "対策", text: "スナップショット除外・ドラッグ中保留・復元時再同期で「1操作=1履歴」を実現" }
            ],
            tags: ["未保存検知 (*表示・確認モーダル)"]
          }
        ],
        gallery: [
          {
            src: "assets/works/lighting-simulation/スクリーンショット 2026-12-05 164116.png",
            caption: "Buffer Preview パネル（Albedo / Normal / Depth / Shadow Map / SSAO / HDR / Bloom）"
          }
        ]
      }
    ],
    challenges: [
      {
        title: "配列シャドウマップと ImGui プレビューの次元不一致解消",
        rows: [
          { label: "原因", text: "複数ライト用の配列テクスチャと 2D 前提の UI プレビューの次元不一致" },
          { label: "対策", text: "先頭スライスのみをコピーする 2D プレビュー用テクスチャを分離" }
        ],
        tags: ["Texture2DArray", "2D SRV", "CopySubresourceRegion"]
      },
      {
        title: "透視投影シャドウの背後投影と CSM チラつき防止",
        rows: [
          { label: "原因", text: "w 除算符号反転による偽影と、カメラ移動時の影の震え" },
          { label: "対策", text: "クリップ空間の閾値ガードと、視錐台球半径＋テクセル単位スナップを実装" }
        ],
        tags: ["Spot / Point 6面", "CSM 3カスケード", "Texel Snapping"]
      },
      {
        title: "Compute Shader のリソースハザードと原子性担保",
        rows: [
          { label: "原因", text: "3,456スレッドの同時書き込み競合と、後続パスでの読み書き衝突" },
          { label: "対策", text: "アトミック加算で競合を解消し、CS 実行直後に UAV / SRV を必ず解除" }
        ],
        tags: ["Clustered Shading", "最大256灯", "InterlockedAdd"]
      },
      {
        title: "Undo / Redo における毎フレーム記録・ID ズレ対策",
        rows: [
          { label: "原因", text: "カメラ座標や再生時刻による毎フレーム履歴積み上がりと ID ズレ" },
          { label: "対策", text: "スナップショット除外・ドラッグ中保留・復元時再同期で「1操作=1履歴」を実現" }
        ]
      },
      {
        title: "二重フラグ管理による状態不整合の修正",
        rows: [
          { label: "原因", text: "パス全体と機能単位のフラグ不整合により UI から有効化不可" },
          { label: "対策", text: "原因を切り分け、UI 操作時に両フラグを自動同期するよう修正" }
        ],
        tags: ["EdgeRimPass", "シーン JSON 連携"]
      }
    ],
    highlights: [
      {
        title: "10パス構成の Deferred レンダリングパイプライン",
        body: "Shadow から G-Buffer、ライティング、各種ポスト処理まで一貫構築",
        tags: ["MRT 4枚", "SSAO", "SSR", "VolumetricFog", "EdgeRim", "Bloom", "ToneMap", "SMAA"]
      },
      {
        title: "統一 LightData（全11種）と Split-Sum IBL",
        body: "11種のライトを単一バッファで管理し、HDR 環境マップから IBL 用テクスチャを生成",
        tags: ["StructuredBuffer (112B)", "Area / IES", "512×512 Cubemap", "Irradiance / Prefilter / BRDF LUT"]
      },
      {
        title: "PBR ⇔ 2.5D セルルック融合と実験エディタ基盤",
        body: "動的カーブによる連続ブレンドと、ホットリロード・GPU ピッキングを備えた実験環境",
        tags: ["256×1 動的カーブ", "9種シェーディング", "VS/PS/CS ホットリロード", "GPU ピッキング"]
      }
    ],
    media: {
      thumbnail: "assets/works/lighting-simulation/スクリーンショット 2026-12-05 163714.png",
      video: "",
      comparisons: [
        {
          before: "assets/works/lighting-simulation/ToonBlendOff.png",
          after: "assets/works/lighting-simulation/ToonBlendON.png",
          beforeLabel: "PBR (Toon 0.0 / Outline OFF)",
          afterLabel: "2.5D セルルック (Toon 1.0 / Outline ON)",
          caption: "PBR ⇔ 2.5D セルルック比較（左右ドラッグで質感を比較できます）"
        }
      ],
      gallery: []
    },
    links: [
      { label: "GitHub", url: "https://github.com/muramatsu-hidetoshi/Lightingsimulation" }
    ]
  },
  {
    id: "kodou-no-yaiba",
    title: "鼓動の刃",
    genre: "アクションゲーム",
    summary: "「シン」がテーマのゲームジャムでチーム制作した、心音がコアのアクションゲームです。",
    tech: ["C++", "Siv3D"],
    period: "2025年（2週間）",
    teamSize: "チーム制作（4名）",
    role: "Player・当たり判定システム・エフェクト実装",
    origin: "2025年の Siv3D ゲームジャムへの参加をきっかけに制作しました。\n\nチーム制作を経験しておきたかったことと、Siv3D を実際に触って開発してみたかったことがきっかけです。",
    commitment: "当時学んでいたオブジェクト指向とクラス設計を実践で活かすため、役割ごとの責務を意識して実装しました。",
    techAreas: [
      {
        category: "ゲーム実装",
        title: "Player 挙動 / 視覚エフェクト",
        summary: "プレイヤーの操作感・挙動ロジックと、攻撃・接触時の視覚エフェクトを担当しました。",
        items: [
          {
            title: "Player・エフェクト実装",
            body: "プレイヤー操作・攻撃/接触時の演出を一貫して実装",
            tags: ["Player 挙動", "エフェクト"]
          }
        ]
      },
      {
        category: "当たり判定",
        title: "共通当たり判定ラッパー（Collision.hpp）",
        summary: "チーム内で判定仕様を統一するため、共通の当たり判定ラッパーを用意しました。",
        items: [
          {
            title: "課題：短期間での仕様ズレ・チーム連携課題の解決",
            rows: [
              { label: "原因", text: "2週間の短期制作かつ初のチーム開発による当たり判定・役割分担の認識ズレ" },
              { label: "対策", text: "こまめなすり合わせと、共通当たり判定ラッパー（Collision.hpp）の一部導入で仕様を統一" }
            ],
            tags: ["Collision.hpp", "矩形判定"]
          }
        ]
      },
      {
        category: "設計",
        title: "責務を意識したクラス・オブジェクト指向設計",
        summary: "4名チームで処理を分担しやすいよう、役割ごとの責務を意識したクラス構造で実装しました。",
        items: [
          {
            title: "クラス・オブジェクト指向設計",
            body: "担当箇所を分離しやすい構造により、短期間での並行開発に対応"
          }
        ]
      }
    ],
    challenges: [
      {
        title: "短期間での仕様ズレ・チーム連携課題の解決",
        rows: [
          { label: "原因", text: "2週間の短期制作かつ初のチーム開発による当たり判定・役割分担の認識ズレ" },
          { label: "対策", text: "こまめなすり合わせと、共通当たり判定ラッパー（Collision.hpp）の一部導入で仕様を統一" }
        ]
      }
    ],
    highlights: [
      {
        title: "Player・当たり判定・エフェクト実装",
        body: "プレイヤー操作・攻撃/接触の判定システム・視覚エフェクトを一貫して担当",
        tags: ["Player 挙動", "Collision.hpp", "エフェクト"]
      },
      {
        title: "クラス・オブジェクト指向設計",
        body: "チーム間で処理を分担しやすいよう、責務を意識したクラス構造で実装"
      }
    ],
    media: {
      thumbnail: "assets/works/kodou-no-yaiba/image.png",
      video: "https://youtu.be/-NPBq7niJcM",
      gallery: []
    },
    links: [
      { label: "GitHub", url: "https://github.com/muramatsu-hidetoshi/Kodou_No_Yaiba" },
      { label: "YouTube (プレイ動画)", url: "https://youtu.be/-NPBq7niJcM" }
    ]
  }
];
