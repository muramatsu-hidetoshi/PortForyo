/**
 * 制作実績データ定義（file:// 直開き対応のため JS 配列として管理）
 *
 * @typedef {Object} WorkGalleryItem
 * @property {string} src - ローカル画像パス（例: "assets/works/easly-engine/compare.png"）
 * @property {string} [caption] - 画像の説明文（例: "PBR vs 2.5D Toon 比較"）
 *
 * @typedef {Object} WorkMedia
 * @property {string} [thumbnail] - 一覧カード用サムネイル画像パス（例: "assets/works/easly-engine/thumb.png"）
 * @property {string} [video] - ローカル動画パス（.mp4 等）または YouTube URL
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
    summary: "C++17 と DirectX 11 でゼロから開発した自作 3D ゲームエンジン。Deferred Shading、Compute Shader による GPGPU、空間ごとに画風を切り替える WorldStyle、手触り演出を一括制御する Juice システムを備えています。",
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
      "CPU ボトルネックによる 60 FPS 頭打ちの解消：当初は CPU 側処理と同期負荷により 60 FPS を超えられなかったが、空間ハッシュと GPU Prefix Sum を用いた 10 万体規模の GPU Boids や GPU パーティクル、GPU 視体積カリングを Compute Shader による GPGPU 処理へ移行し、約 144 FPS まで引き上げた",
      "マテリアル発色と後段パイプラインのギャップ調整：マテリアル単体で色味を調整しても、後段の Lighting シェーダーでの強制トゥーン化・影色ティントや PostFX のトーンマッピング・カラーグレーディングで再加工されるため、アセット単体と最終出力の色味にギャップが生じた。ライティング側パラメータとポストプロセス側の露出・トーンマップのバランスを切り分けて調整し解決"
    ],
    highlights: [
      "Deferred Shading とマルチ・ライティングモデル：G-Buffer に Lighting ID をパックし、Lambert / Toon / Blinn-Phong / Oren-Nayar 等をマテリアル単位で動的に切り替え可能に実装",
      "WorldStyle（統合 PostFX＆空間ブレンド）：SceneRT → Bloom → PostFX（Fog / Outline / ToneMap / Grading / Vignette）のパイプラインを構築し、Box / Sphere ボリュームの優先度・フェード距離に応じて世界の画風を滑らかに切り替え",
      "視覚効果ジュース（ImpactSystem / JuiceStudio）：ヒットストップ・スローモーション・カメラシェイク / FOV / ロール・画面フラッシュ / 伸縮・放射ブラー・集中線・Squash & Stretch・振動 / SE をプリセットで一括発火し、Lua・C# や専用 ImGui ツールから制御可能に実装",
      "タイムライン＆カットシーンエディタ（TimelineComponent / TimelineStudio）：Unity Timeline 風のシーケンサーを自作。シネマティックカメラ・Transform 補間・Animation・Audio・VFX・Juice 演出など 13 種のトラックをフレーム単位で制御し、プレビュー終了時のスナップショット状態復元にも対応",
      "ポストプロセス＆アンチエイリアシング：SSAO、Bloom、SMAA、TAA、デプスシャドウ等の描画パイプラインを構築",
      "マルチスクリプト基盤（C# / Lua）：.NET hostfxr を用いた C# ランタイム組み込み（UserScripts.dll の動的リロード・リフレクションによるインスペクター連携）と Lua (sol2) バインディングの両方に対応",
      "データ指向設計 (ECS-Lite) と空間分割コリジョン：ComponentPool による連続メモリ配置でキャッシュ効率を高め、空間グリッドで衝突判定のブロードフェーズを高速化",
      "ImGui エディタ＆ホットリロード：ドッキング UI・3D ギズモ・JSON シーン保存に加え、HLSL シェーダー・Lua・C# アセンブリのリアルタイム再読み込みに対応"
    ],
    media: {
      thumbnail: "assets/works/easly-engine/EaslyEngine.png",
      video: "assets/works/easly-engine/EaslyEngine紹介動画.mp4",
      gallery: []
    },
    links: [
      { label: "GitHub (amecomi)", url: "https://github.com/muramatsu-hidetoshi/DX11_Solo/tree/amecomi" }
    ]
  },
  {
    id: "lighting-simulation",
    title: "LightingSimulation (DirectX 11)",
    summary: "C++20 と DirectX 11 / HLSL で構築した、物理ベースレンダリング（PBR）と 2.5D セルルック表現をリアルタイムに組み合わせ・比較検証できる 10 パス構成のライティング実験サンドボックスです。",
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
      "配列シャドウマップと ImGui プレビューの次元不一致解消：複数ライト対応の Texture2DArray は 2D SRV 前提の ImGui プレビューと次元が一致しないため、スライス 0 のみを CopySubresourceRegion する 2D プレビュー用テクスチャ（GetPreviewSrv()）を分離して解決",
      "透視投影シャドウの背後投影と CSM チラつき防止：Spot / Point 6 面での w 除算符号反転による偽影を shadowClip.w <= 1e-5 ガードで防止。さらに CSM（3 カスケード）のカメラ移動時における影の震え（Shadow Shimmering）に対し、視錐台の球半径算出と Texel Snapping（テクセル単位への丸め）を組み込んで安定化",
      "Compute Shader のリソースハザードと原子性担保：Clustered Shading（16×9×24 = 3,456 クラスター・最大 256 灯）で 3,456 スレッド同時書き込みの競合を InterlockedAdd で解決しつつ、CS 実行直後に UAV / SRV を必ず解除（nullUavs）して後続 Pixel Shader での同時読み書き競合を防止",
      "Undo / Redo における毎フレーム記録・ID ズレ対策：SceneSerializer のカメラ座標や再生時刻 currentTime による毎フレーム履歴積み上がりや復元時の ID ズレに対し、forUndoSnapshot での除外・ドラッグ中保留・復元時 SyncCurrent 再同期により「1 操作 = 1 履歴」を実現",
      "二重フラグ管理による状態不整合の修正：EdgeRimPass でパス全体（passes.edgeRim->enabled）と機能単位（ctx.outlineEnabled）の二重フラグによりシーン JSON 経由で UI から有効化できないバグが発生したため、原因を切り分け UI 操作時に自動同期するよう修正"
    ],
    highlights: [
      "10 パス構成の Deferred レンダリングパイプライン：Shadow → G-Buffer (MRT 4枚) → SSAO → Lighting → SSR → VolumetricFog → EdgeRim → Bloom → ToneMap → SMAA を構築",
      "統一 LightData（全 11 種）と Split-Sum IBL：StructuredBuffer (112 bytes) で Area (Rect・Disk・Sphere・Ring) / IES 等 11 種のライトを統一管理し、.hdr から 512×512 Cubemap・Irradiance・Prefilter・BRDF LUT を生成",
      "PBR ⇔ 2.5D セルルック融合と実験エディタ基盤：256×1 動的カーブテクスチャによる連続ブレンド、9 種のシェーディングモデル、VS/PS/CS ホットリロード、1×1 ステージングコピーによる GPU ピッキングを実装"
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
      "短期間での仕様ズレ・チーム連携課題の解決：2 週間のうち 1 週間以内に企画・仕様を固めるタイトな進行かつ初のチーム制作だったため、「これは当たるがこれは当たらない」といった当たり判定の認識ズレや Git 管理・役割分担が課題に。メンバーと時間が合うタイミング（深夜含む）でこまめに認識のすり合わせと担当箇所の調整を行い、共通の当たり判定ラッパー Collision.hpp を用意して一部（敵や弾の矩形判定）で採用することで仕様統一を図った"
    ],
    highlights: [
      "Player・当たり判定・エフェクト実装：プレイヤー操作および挙動ロジック、攻撃・接触の判定システム（Collision.hpp を含む）、視覚エフェクトを担当",
      "クラス・オブジェクト指向設計：チーム間で処理を分担しやすいよう、責務を意識したクラス構造で実装"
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
