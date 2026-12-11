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
 * @typedef {Object} WorkItem
 * @property {string} id - 一意識別子
 * @property {string} title - 作品タイトル
 * @property {string} summary - 一覧カード用の短い概要（1〜2文）
 * @property {string[]} tech - 使用技術一覧
 * @property {string} period - 制作期間
 * @property {string} teamSize - 制作体制・人数
 * @property {string} role - 担当箇所
 * @property {string | string[]} [origin] - 制作背景・動機
 * @property {string | string[]} [commitment] - こだわりポイント
 * @property {string[]} [challenges] - 技術的な課題と解決・改善点（箇条書き）
 * @property {string[]} highlights - 技術的な工夫点・実装内容（箇条書き）
 * @property {{ before?: string, after: string, note?: string }} [frameTime] - フレームタイム実測値
 * @property {WorkMedia} [media] - 画像・動画パス（未設定時は非表示）
 * @property {WorkLink[]} [links] - 関連リンク（未設定時は非表示）
 */

/** @type {WorkItem[]} */
const WORKS = [
  {
    id: "easly-engine",
    title: "EaslyEngine (イージリーエンジン)",
    summary: "C++17 と DirectX 11 でゼロから自作した 3D ゲームエンジン。空間ごとの画風切り替えや、振動・ヒットストップなどの「手触り演出」を手軽に組み込めます。",
    tech: ["C++17", "DirectX 11", "HLSL", "Compute Shader", "C# (.NET hostfxr)", "Lua / sol2", "Dear ImGui", "FMOD", "Assimp"],
    period: "2026.06 - 現在（約6ヶ月）",
    teamSize: "個人制作",
    frameTime: {
      before: "16.7 ms",
      after: "6.9 ms",
      note: "CPU 処理を Compute Shader へ移行 (60 → 144 FPS)"
    },
    role: "エンジン設計・レンダリング・GPGPU・視覚演出・スクリプト基盤・エディタUI 全般",
    origin: "ImGui でのツール制作をきっかけに自作エンジン開発を始め、「初心者でも完成度の高いゲームを作れる環境」を目指して開発を続けています。\n\nゲーム業界の最新動向を追うために訪れた TGS で、インディーズを含む多くの作品に触れる中で、どれも世界観がしっかり統一されており、破壊時の振動やヒットストップといった操作へのフィードバックも心地よく作り込まれていました。\n\nそこから『完成度には「世界観の統一」と「操作に対する心地よいフィードバック（手触り）」が不可欠だ』と実感しました。",
    commitment: "空間単位で画風を統一できる「WorldStyle」と、視覚効果・振動・ヒットストップをコード 1 行で呼べる「Juice システム」を実装しています。\n\nさらに表現の幅を広げるため、マテリアル単位でライティングを切り替えられる描画パイプラインへと発展させています。",
    challenges: [
      {
        title: "CPU ボトルネックによる 60FPS 頭打ちの解消",
        rows: [
          { label: "原因", text: "CPU 側処理と同期負荷によるフレーム時間増大" },
          { label: "対策", text: "空間ハッシュ・GPU Prefix Sum を用いた Compute Shader への移行" },
          { label: "効果", text: "約 144FPS まで高速化（16.7ms → 6.9ms）" }
        ],
        tags: ["10万体 GPU Boids", "GPU パーティクル", "GPU 視体積カリング"]
      },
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
    summary: "リアルな質感表現（PBR）とアニメ調の陰影表現（2.5D セルルック）をリアルタイムに組み合わせ・比較検証できるライティング実験ツールです。",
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
      "Dear ImGui",
      "ImGuizmo",
      "Assimp",
      "JSON (nlohmann)"
    ],
    period: "約1ヶ月",
    teamSize: "個人制作",
    frameTime: {
      after: "7.21 ms",
      note: "138.7 FPS (RTX 4060 Ti)"
    },
    role: "レンダリングパイプライン設計・シェーダー実装・エディタ基盤開発 全般",
    origin: "自作エンジン「EaslyEngine」で感じていた PBR 表現の違和感をきっかけに、描画パイプラインを見直して正しい PBR を一から構築し直した上で、各種ライトやポストプロセスが実際どう見えるのかを確かめたくて開発しました。\n\nまた、CEDEC 2024 の講演資料『セルルックとPBRの融合表現 ～ 技術研究：UE5でセルルックとPBRを既存技術で融合させて新しいLookを表現してみた』を読んで面白そうだと感じ、PBR と 2.5D セルルックの融合も取り入れています。",
    commitment: "任意の 3D モデルを読み込んで 2.5D の階調段階を調整できるほか、複数ライトのシャドウやシャドウ連動ボリュメトリックフォグを組み込んでいます。\n\nまた、デバッグビューやクラスター負荷のヒートマップ可視化によって、見た目と処理負荷の両面を確認できる環境を目指しました。",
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
      gallery: [
        {
          src: "assets/works/lighting-simulation/スクリーンショット 2026-12-05 163714.png",
          caption: "エリアライト（テクスチャ投影 / Disk / Sphere / Ring / IES）と PBR 反射・SSR"
        },
        {
          src: "assets/works/lighting-simulation/スクリーンショット 2026-12-05 163730.png",
          caption: "シャドウ連動 Volumetric Fog（障害物で遮られるスポットライト光条・ゴッドレイ）"
        },
        {
          src: "assets/works/lighting-simulation/スクリーンショット 2026-12-05 164116.png",
          caption: "Buffer Preview パネル（Albedo / Normal / Depth / Shadow Map / SSAO / HDR / Bloom）"
        }
      ]
    },
    links: [
      { label: "GitHub", url: "https://github.com/muramatsu-hidetoshi/Lightingsimulation" }
    ]
  },
  {
    id: "kodou-no-yaiba",
    title: "鼓動の刃",
    summary: "2025年の Siv3D ゲームジャムにて、4名チームで制作した作品です。Player の実装、当たり判定システム、エフェクトを担当しました。",
    tech: ["C++", "Siv3D"],
    period: "2025年（2週間）",
    teamSize: "チーム制作（4名）",
    role: "Player・当たり判定システム・エフェクト実装",
    origin: "2025年の Siv3D ゲームジャムへの参加をきっかけに制作しました。\n\nチーム制作を経験しておきたかったことと、Siv3D を実際に触って開発してみたかったことがきっかけです。",
    commitment: "当時学んでいたオブジェクト指向とクラス設計を実践で活かすため、役割ごとの責務を意識して実装しました。",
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
