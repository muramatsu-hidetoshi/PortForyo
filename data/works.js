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
    commitment: "一番こだわったのは、アセットを作り直さずに「画面の統一感」と「主役の目立ちやすさ」を両立させた点です。既製アセットを混ぜると質感がバラバラになるのが嫌で、空間側の設定だけで質感を揃え統一感を得られるようにしました。ただ、全部を同じにすると目立たせたいものまで背景に埋もれてしまうため、オブジェクト単位で光の当たり方を変えられるようにしています。",
    techAreas: [
      {
        category: "画風統一",
        title: "WorldStyle（場所ごとの絵の雰囲気の切り替え）",
        summary: "カメラの位置と範囲（Box / Sphere）に応じて、場所ごとの絵の雰囲気をなめらかに切り替える仕組みです。",
        items: [
          {
            title: "なぜ作ったか",
            body: "フリー素材やストアで買った素材（アセット）をいろいろ混ぜると、見た目がバラバラになります。モデルを1つずつ作り直せば揃いますが、数が増えると大変ですし、やっていて楽しい作業でもありません。それなら、場所の設定だけでまとめて揃えようと考えました。「ここに入ったらこの雰囲気」と置くだけで済めば、初心者でも使いやすいはずです。"
          },
          {
            title: "仕組み",
            body: "カメラの位置から、ボリューム（Box / Sphere の形をした範囲）の端までの距離を計算します。端に近づいたら、距離に合わせて効き具合を少しずつ変えます。範囲が重なったときは、優先度がいちばん高いものを選びます。そして今の雰囲気から新しい雰囲気へ少しずつ混ぜながら、明るさ・霧（フォグ）・ブルーム（光のにじみ）・トゥーン（アニメ風の陰）の境目の値などを切り替えます。"
          },
          {
            title: "つまずいたところ①：思った色が出ない",
            body: "マテリアル（物の表面の設定）で決めた色が、あとのライティングやポスト処理（仕上げの加工）でさらに変えられて、イメージと違う見た目になっていました。どこで色が変わっているのか探すのが地味に大変でしたが、ライティング側とポスト処理側で明るさとトーンマップ（明るさの整え方）を分けて調整したら、作ったとおりの色で表示されて、画面のごちゃごちゃも減りました。"
          },
          {
            title: "つまずいたところ②：範囲が見えない、設定が多い",
            body: "範囲の端が見えなくて調整しにくい上に、設定が多くて毎回ゼロから作るのが面倒でした。自分でも使うのが嫌になるので、初心者ならもっとむずかしく感じそうです。そこで、Scene ビューに水色の線（ワイヤーフレーム）で範囲の端を表示しました。さらに、最初から今の雰囲気を引き継ぐようにして、あらかじめ作った設定セット（プリセット）も用意しました。範囲が目で見て調整できるようになり、気に入った雰囲気を何度でも使えるので、毎回作り直す手間もなくなりました。"
          }
        ]
      },
      {
        category: "手触り演出",
        title: "Juice システム（気持ちよさを出す演出のまとめ役）",
        summary: "ヒットストップやカメラの揺れ、画面の効果、効果音などをプリセットにまとめ、1行呼ぶだけで手ごたえを出せる仕組みです。",
        items: [
          {
            title: "なぜ作ったか",
            body: "ヒットストップ（当たった瞬間に動きを止める演出）やカメラの揺れなど手ごたえを出す演出は、ゲームを作るたびにそのつど作ると手間がかかりますし、同じことのくり返しは面倒であまり楽しくもありません。演出は時間・カメラ・画面の効果・効果音とさわる場所が多いため、初心者は何を呼べばいいか忘れやすく最初のハードルも高いと思います。「1行呼ぶだけで手ごたえが出る」ようにしておけば、細かい仕組みを覚えていなくても使えると考えて作りました。"
          },
          {
            title: "仕組み",
            body: "演出の数値をプリセットにまとめて管理していて、1回呼ぶだけで時間の停止・カメラの揺れ・画面の効果・効果音がいっぺんに動きます。"
          },
          {
            title: "つまずいたところ①：ヒットストップで UI まで止まる",
            body: "ゲーム全体の時間を止めるとカメラの揺れや画面の効果（PostFX）、UI のアニメーションまで一緒に止まりました。キャラだけ止めたいのに画面全体が固まって手ごたえどころではありませんでした。そこで時間を3種類に分けました。\n\n・いつも進む（UI / エディタ用）\n・ポーズ中だけ止まる（演出用。ヒットストップ中は動く）\n・ヒットストップで止まる（ゲームの動き用）\n\nこれでキャラはピタッと止まり、揺れやフラッシュ、UI はなめらかに動くようになりました。"
          },
          {
            title: "つまずいたところ②：連続ヒットで演出がやりすぎに",
            body: "攻撃が続けて当たるとスローモーションや揺れが重なって手がつけられなくなりそうでした。スローの強さは「いちばん遅い値だけ使う（Min）」にし、揺れとフラッシュの強さ（0.0〜1.0）やヒットストップの倍率（0.5〜2.0）にも上限を決めました。続けて当たってもめちゃくちゃにならず安心して使えます。"
          },
          {
            title: "つまずいたところ③：調整のたびにやり直し",
            body: "数字を1つ変えるたびにゲームを起動し直すのが地味につらくて、待つほどやる気も落ちました。そこで ImGui の上に専用ツール「JuiceStudio」を自分で作りました。スライダーで調整してすぐ試し、JSON ファイルにプリセットとして保存するところまでエディタの中でぜんぶできます。新しくファイルやコードを足さなくても自分好みの「ジュース」を作れて、コードからでもエディタからでも簡単に呼べて何度でも使えます。演出づくりに時間を取られずほかの作業に集中できるのでかなり楽になりました。"
          }
        ]
      },
      {
        category: "描画",
        title: "Deferred Shading & マルチ・ライティングモデル",
        summary: "背景はリアル調・主役はセル調など、オブジェクト単位で光の当たり方を切り替えられる Deferred パイプラインを 3枚の G-Buffer 構成で構築しました。",
        items: [
          {
            title: "なぜ作ったか",
            body: "カプコンのオープンカンファレンスで、オブジェクトごとに光の当たり方を切り替える手法を知ったのがきっかけです。「背景はリアル調なのに、主役キャラだけアニメ調（セル調）にする表現ができたら面白そう」と思い、自分のエンジンでも組んでみることにしました。"
          },
          {
            title: "仕組み（3枚のキャンバスに情報をまとめる）",
            body: "描画先（RT：絵や情報を一時的に描いておくキャンバス）を増やすと、メモリと処理の負荷が重くなります。そこで G-Buffer は 3枚のキャンバス（RT0〜RT2）＋奥行き情報（Depth）だけに抑え、不透明描画では使われない Alpha チャンネル（余っている枠）に ID を詰め込みました。",
            rows: [
              { label: "RT0（見た目用）", text: "ベース色（RGB）＋ Alpha に MaterialID（肌・金属・布・目・ガラス等の素材種類）" },
              { label: "RT1（面の向き用）", text: "法線（RGB）＋ Alpha に 1bit×2 フラグ（影を受けるか／ディゾルブ境界か）" },
              { label: "RT2（質感用）", text: "反射・ツヤ・発光（RGB）＋ Alpha に LightingID（Toon / Lambert / PBR 等の光の当たり方）" },
              { label: "Depth（奥行き）", text: "奥行き値と逆行列から 3D 座標を計算して復元し、座標専用のキャンバスを削減" }
            ]
          },
          {
            title: "つまずいたところ①：既存モデルの金属のツヤが出なくなった",
            body: "あとから素材の種類（MaterialID）を追加したとき、古いモデルのデータ側の設定が Metallic = 0 のままだったため、金属を指定してもテカらない不具合が起きました。古いデータを全部作り直すのは大変なので、シェーダー側で自動補正（フォールバック）を入れるようにしたところ、既存モデルもそのまま金属らしく光るようになりました。"
          },
          {
            title: "つまずいたところ②：画面が真っ暗・テクスチャが反映されない",
            body: "描画の順番（パス）を増やした際、影用のテクスチャ（t1）と法線マップの差し込み口がぶつかったり、前のステップで描き終わったキャンバス（RTV）を外さないまま次の入力（SRV）に繋いでしまい、DirectX 11 側でテクスチャが空（NULL）になるバグが起きました。法線マップの差し込み口を t10 へ逃がし、各ステップの終わりに必ず接続を外すようにしてからは、暗転バグが完全に消えました。"
          }
        ]
      }
    ],
    highlights: [],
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
    origin: "自作エンジン「EaslyEngine」で感じていた WorldStyle のリアル調表現の違和感をきっかけに、描画パイプラインを見直してリアル調を一から構築し直した上で、各種ライトやポストプロセスが実際どう見えるのかをリアルタイムで確かめたくて開発しました。\n\nまた、CEDEC 2024 の講演資料『セルルックとPBRの融合表現 ～ 技術研究：UE5でセルルックとPBRを既存技術で融合させて新しいLookを表現してみた』を読んで、「リアル調なのにセル調でもある」という見え方が面白そうだと感じ、PBR と 2.5D セルルックの融合も取り入れています。",
    commitment: "一番こだわったのはリアル調とアニメ調（2.5D セルルック）を別々の仕組みにせず、1本の流れの中で混ぜられるようにした点です。ただ、この仕組みだけでは半透明のガラスなどがうまく描けないため半透明だけ別の描き方を組み合わせる形にしました。また検証ツールとして使いやすくするため、処理ごとの重さや途中の画像もその場で確認できるようにしています。",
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
