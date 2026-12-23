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
    origin: "授業で習ったコンポーネント指向と、それまで触ったことがなかった ImGui を試してみたかったことをきっかけに、「普段使っている Unity や UE の裏側の仕組みを自分の手で作って理解したい」と思い、自作エンジン開発を始めました。\n\nまた、周囲の同級生もエンジンやエディタ機能を作っていたため、「他のエンジンとどう差別化するか」という核を模索していました。そもそも『エンジン』と名乗る以上は誰かに使ってもらいたいし、本当に初心者でも使えるのか試したいという思いもありました。\n\nそんな中、TGS で多くの作品に触れて「世界観の統一」と「操作に対する心地よい手触り」が完成度に不可欠だと気づき、初心者でもその両方を手軽に作れる仕組み（WorldStyle・Juice）を核として組み込むことにしました。",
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
        ],
        gallery: [
          {
            src: "assets/works/easly-engine/JuiceStdio.png",
            caption: "JuiceStudio（演出の調整・テスト再生・JSON 保存ツール）"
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
      thumbnail: "assets/works/easly-engine/Top.png",
      // video: "assets/works/easly-engine/EaslyEngine紹介動画.mp4",
      comparisons: [
        {
          before: "assets/works/easly-engine/worldstyle-default.jpg",
          after: "assets/works/easly-engine/worldstyle-toon.jpg",
          beforeLabel: "Default",
          afterLabel: "Toon（ハードセル）",
          caption: "WorldStyle による画風切り替え比較（左右にドラッグして比較できます）"
        }
      ],
      gallery: [
        {
          src: "assets/works/easly-engine/EaslyEngine.png",
          caption: "EaslyEngine エディタ画面"
        },
        {
          src: "assets/works/easly-engine/WorldStyle.png",
          caption: "WorldStyle エディタ画面"
        },
        {
          src: "assets/works/easly-engine/JuiceStdio.png",
          caption: "JuiceStudio エディタ画面"
        },
        {
          src: "assets/works/easly-engine/TimeLine.png",
          caption: "タイムライン＆カットシーンエディタ"
        },
        {
          src: "assets/works/easly-engine/ShaderGrafh.png",
          caption: "ShaderGraph ノードエディタ"
        },
        {
          src: "assets/works/easly-engine/VFX.png",
          caption: "VFXGraph エディタ"
        }
      ]
    },
    links: [
      { label: "GitHub (amecomi)", url: "https://github.com/muramatsu-hidetoshi/DX11_Solo/tree/amecomi" }
    ]
  },
  {
    id: "smapunch",
    title: "SMAPUNCH！",
    genre: "アクションゲーム",
    summary: "自作ゲームエンジン（EaslyEngine）を使い、C# スクリプトで制作した爽快感重視の 3D アクションゲームです。",
    tech: ["C#", "EaslyEngine"],
    period: "1か月（個人制作）",
    teamSize: "個人制作",
    role: "企画・ゲーム実装・カメラワーク・演出調整 全般",
    origin: "最近のゲームは操作が複雑で、1回のチュートリアルでは覚えきれないものが多いと感じていました。だからこそ「覚える操作は最低限に絞って、誰でもすぐ爽快感を味わえるアクション」を作りたいと思い制作を始めました。\n\nあわせて、自作ゲームエンジン（EaslyEngine）に組み込んだカメラワークや視覚効果、WorldStyle といった主な機能を実際のゲーム制作の中でふんだんに使い、1 本ゲームを組み切ることでエンジン単体では気づけない潜んでいるバグを発見したいという狙いもありました。",
    commitment: "一番こだわったのは、攻撃が当たった「その瞬間」に音・カメラの揺れ・エフェクト・ヒットストップをズレなく揃えた点です。殴ったのに音が遅れたり、カメラやエフェクトのタイミングが噛み合わないと、一気に手ごたえが冷めてしまいます。操作を最低限に絞った分、一撃の気持ちよさが落ちないようタイムラインでフレーム単位の同期を徹底しました。",
    techAreas: [
      {
        category: "手触り・演出",
        title: "カメラワークと時間演出（HitStop・スロー・フィニッシャー）",
        summary: "攻撃のヒット感とフィニッシャーの爽快感を出すため、カメラワークと時間停止・スローモーションの同期を作り込みました。",
        items: [
          {
            title: "なぜ作ったか",
            body: "簡単な操作でも「殴った瞬間の重み」と「トドメを刺す気持ちよさ」を直感的に味わえるようにするため、カメラと時間演出を軸に据えました。"
          },
          {
            title: "仕組み",
            body: "ヒットタイミング（25F目）に合わせてスローモーションやカメラワークを発火し、HitStop 中も「止めるべき動き（物理・通常移動）」と「動かすべき演出（エフェクト・UI）」を分けて制御しています。"
          },
          {
            title: "つまずいたところ：時間軸の混在と力技になりやすい演出",
            body: "HitStop 中にエフェクトまで固まって見えたり操作とズレたりする問題や、フィニッシャー時の立ち位置強制移動で不自然なワープ感が出やすい点に悩みました。そこでタイムラインを使って、フレーム単位でタイミングと繋ぎを調整しています。"
          }
        ]
      },
      {
        category: "空間・物理",
        title: "カメラ遮蔽・物理衝突と空間スケールの整合",
        summary: "ボス戦や破壊演出を含む 3D 空間で、カメラの視界や物理挙動・影の精度が破綻しないよう空間基準を整えました。",
        items: [
          {
            title: "なぜ作ったか",
            body: "ステージを広く使って豪快に暴れるアクションで、壁やオブジェクトへのめり込み・カメラの急な寄りがあると一気に爽快感が削がれるためです。"
          },
          {
            title: "つまずいたところ①：非表示オブジェクトとめり込み",
            body: "非表示にしていたボスにカメラの遮蔽判定が吸われてしまう問題や、墜落中の MegaUFO が建物にめり込む問題（メッシュ破壊や物理衝突との整合）が発生しました。"
          },
          {
            title: "つまずいたところ②：空間スケール変更による連鎖破綻",
            body: "シーン全体のスケールを変えた際、シャドウ描画距離と精度、移動速度、カメラ距離、頭上 UI の表示位置までが一気にズレる連鎖的な破綻が起きました。空間スケールを基準に各パラメータのバランスを見直して整合を取っています。"
          }
        ]
      },
      {
        category: "同期・調整",
        title: "タイムラインでの多トラック同期と状態復元",
        summary: "カメラ・アニメーション・Juice・WorldStyle・Audio を同じ時間軸に並べて同期し、プレビュー後も元の状態に戻して何度でも調整できる仕組みです。",
        items: [
          {
            title: "なぜ作ったか",
            body: "「アッパーが当たる瞬間にカメラを切り替えて、ヒットストップとフラッシュを同時に乗せる」ようなタイミングのシビアな手触りを、コードの数値を書き換えながら合わせる手間をなくし、時間軸上で詰められるようにするためです。"
          },
          {
            title: "仕組み（フレーム単位の多トラック同期）",
            body: "カメラワーク・Animation・Juice（ヒットストップ／シェイク／集中線）・WorldStyle・Audio を同じ時間軸（フレーム単位）に並べて制御しています。複数の演出がズレずに噛み合うタイミングを視覚的に合わせられます。"
          },
          {
            title: "工夫（試行錯誤を支える状態復元：State Restore）",
            body: "プレビュー再生を終えたらシーンを元の状態に戻せるようにしているため、キャラの位置やカメラ画角・エフェクトを壊さずに何度でも試行錯誤して手触りを詰められました。"
          }
        ]
      }
    ],
    highlights: [],
    media: {
      thumbnail: "assets/works/SMAPUNCH/Top.png",
      video: "assets/works/SMAPUNCH/PlayVideo.mp4",
      gallery: [
        {
          src: "assets/works/SMAPUNCH/Top.png",
          caption: "SMAPUNCH！ キービジュアル"
        },
        {
          src: "assets/works/SMAPUNCH/スクリーンショット 2026-12-19 224656.png",
          caption: "プレイ画面 1"
        },
        {
          src: "assets/works/SMAPUNCH/スクリーンショット 2026-12-19 224716.png",
          caption: "プレイ画面 2"
        },
        {
          src: "assets/works/SMAPUNCH/スクリーンショット 2026-12-19 224807.png",
          caption: "プレイ画面 3"
        }
      ]
    },
    links: []
  },
  {
    id: "lighting-simulation",
    title: "LightingSimulation (DirectX 11)",
    genre: "シミュレーション",
    summary: "リアルタイムで複数のライトを組み合わせて検証できるライティング実験ツールです。",
    tech: ["C++20", "DirectX 11", "HLSL", "Dear ImGui", "ImGuizmo", "Assimp", "JSON (nlohmann)"],
    period: "2026.08 - 現在",
    teamSize: "個人制作",
    // frameTime: {
    //   after: "7.21 ms",
    //   note: "138.7 FPS (RTX 4060 Ti)"
    // },
    role: "レンダリングパイプライン設計・シェーダー実装・エディタ基盤開発 全般",
    origin: "自作エンジン「EaslyEngine」で感じていた WorldStyle のリアル調表現の違和感について、エンジン側だけでは機能が多くて問題を特定できなかったため、描画だけを一から作り直して元のエンジンとの相違点を見つける目的で開発を始めました。その上で、各種ライトやポストプロセスが実際どう見えるのかをリアルタイムで確かめられる実験ツールにしています。\n\nまた、CEDEC 2024 の講演資料『セルルックとPBRの融合表現 ～ 技術研究：UE5でセルルックとPBRを既存技術で融合させて新しいLookを表現してみた』を読んで、「リアル調なのにセル調でもある」という見え方が面白そうだと感じ、PBR と 2.5D セルルックの融合も取り入れています。",
    commitment: "一番こだわったのはリアル調とアニメ調（2.5D セルルック）を別々の仕組みにせず、1本の流れの中で混ぜられるようにした点です。ただ、この仕組みだけでは半透明のガラスなどがうまく描けないため半透明だけ別の描き方を組み合わせる形にしました。また検証ツールとして使いやすくするため、処理ごとの重さや途中の画像もその場で確認できるようにしています。",
    techAreas: [
      {
        category: "表現融合",
        title: "リアル調（PBR）とアニメ調（2.5D セルルック）の融合",
        summary: "動的カーブテクスチャを使ってリアルな質感とアニメ調の陰影を 1 本のパイプラインの中でなめらかに混ぜられる仕組みです。",
        items: [
          {
            title: "なぜ作ったか",
            body: "CEDEC 2024 の講演資料をきっかけに「リアルな質感なのにアニメ調にも見える」という表現を自分の手で試してみたかったためです。"
          },
          {
            title: "仕組み（カーブテクスチャと色空間の統一）",
            body: "256×1 の動的カーブテクスチャを使い、光の当たり方の段階をリアル調からアニメ調まで連続で切り替えられるようにしています。また途中で色が狂わないよう、入力時にリニア空間へ揃えて中間は R16G16B16A16_FLOAT（HDR）で計算し、最後のトーンマップで 1 回だけ sRGB に戻す流れにしています。"
          },
          {
            title: "つまずいたところ①：二重ガンマ補正で色がおかしくなる",
            body: "色の変換が途中と最後で二重にかかると意図した明るさや色味にならなくなるため、入力でリニア化・出力で 1 回だけ sRGB 変換するルールを徹底して防ぎました。"
          },
          {
            title: "つまずいたところ②：UI から機能をオンにできない",
            body: "パス全体のフラグと機能単位のフラグを別々に管理していたせいで、UI からオンにしても反映されない不具合が起きました。原因を切り分け、UI を操作したときに両方のフラグが自動で同期するように直しています。"
          }
        ]
      },
      {
        category: "ハイブリッド描画",
        title: "Deferred と Forward のハイブリッド描画（半透明の両立）",
        summary: "不透明の物体は Deferred、ガラスなどの半透明は Forward で描くハイブリッド構成にして両方の良さを両立しました。",
        items: [
          {
            title: "なぜ作ったか",
            body: "Deferred レンダリングはたくさんのライトを扱いやすい反面、半透明のガラスなどがうまく描けません。かといって全部 Forward に戻すとライティング検証が重くなるため、半透明だけ別の描き方を組み合わせることにしました。"
          },
          {
            title: "仕組み（G-Buffer からの除外とサブメッシュ単位の振り分け）",
            body: "半透明が G-Buffer に混ざると後ろにある不透明物の法線や色・奥行きが上書きされてしまうため、不透明パスではスキップします。1 つのモデル内に「不透明パーツ」と「ガラスなどの半透明パーツ」が混ざっても動くよう、オブジェクト全体ではなくサブメッシュ（パーツ）単位で振り分けています。"
          },
          {
            title: "仕組み（奥行きテスト・遠い順ソート・HDR 直接合成）",
            body: "Forward パスでは奥行きテストだけ有効にしつつ深度書き込み（Depth Write）をオフにして、手前の壁には隠れつつ半透明同士が重なっても奥が消えないようにしています。さらにカメラから遠い順（Back-to-Front）に並べて描き、ライティング直後・ポスト処理の前に HDR バッファへ直接合成することで、半透明にもブルームやトーンマップ・SMAA が自然にかかるようにしました。"
          },
          {
            title: "つまずいたところ・割り切り",
            body: "パス終了時にブレンド状態やテクスチャの接続を外し忘れると後続のポスト処理に影響が出るため、必ず後片付けを挟んでいます。また遠い順のソートはオブジェクトの中心位置ベースのため巨大な半透明同士が交差すると前後が逆転することがある点や、Forward 側はライト上限 64 灯になる点は簡易構成としての割り切りです。"
          }
        ],
        gallery: [
          {
            src: "assets/works/lighting-simulation/Grass3.png",
            caption: "Deferred（不透明）＋ Forward（半透明ガラス等）のハイブリッド描画"
          },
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
        category: "実験エディタ",
        title: "検証しやすい実験エディタ（GPU計測・途中画像・Undo/Redo）",
        summary: "処理ごとの重さや途中の画像をその場で確認でき、ホットリロードや Undo/Redo も備えた実験用 UI です。",
        items: [
          {
            title: "なぜ作ったか",
            body: "ライティングやシェーダーの実験をするたびに毎回ビルドし直したり、どの処理が重いのか分からなかったりすると検証が進まないため、その場ですぐ試して原因を見られる環境を作りました。"
          },
          {
            title: "仕組み（GPU 計測・Buffer Preview・ホットリロード）",
            body: "Timestamp Query で描画パスごとの処理時間を GPU 側で計測して表示し、Buffer Preview で色・法線・奥行き・影・ブルームなど途中の画像を一覧で確認できるようにしました。シェーダー（VS/PS/CS）の即時再読み込みや画面上のクリック選択（GPU ピッキング）にも対応しています。"
          },
          {
            title: "つまずいたところ：Undo/Redo で毎フレーム履歴が溜まる・ID がズレる",
            body: "カメラ座標や再生時間までスナップショットに含めていたせいで毎フレーム履歴が積み上がり、さらに削除や復元時に ID がズレる問題が起きました。変わらない項目はスナップショットから除外し、スライダーのドラッグ中は履歴を保留して離した瞬間だけ記録、復元時に ID を再同期することで「1操作＝1履歴」に直しました。"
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
    highlights: [],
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
      gallery: [
        {
          src: "assets/works/lighting-simulation/Sell2.5D.png",
          caption: "PBR（リアル調）と 2.5D セルルック（アニメ調）の融合"
        },
        {
          src: "assets/works/lighting-simulation/Defo.png",
          caption: "基本シーンのライティング描画全体像"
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
    genre: "アクションゲーム",
    summary: "「シン」がテーマのゲームジャムでチーム制作した、心音がコアのアクションゲームです。",
    tech: ["C++", "Siv3D"],
    period: "2025年（2週間）",
    teamSize: "チーム制作（4名）",
    role: "Player・当たり判定システム・エフェクト実装",
    origin: "2025年の Siv3D ゲームジャムへの参加をきっかけに制作しました。\n\nこのすぐ後にチーム制作の予定が控えていたため、その前に少人数でもチームで開発する経験を積んでおきたかったことと、同じ C++ を基盤にした別のライブラリ（Siv3D）を実際に触ってみたかったことが理由です。",
    commitment: "一番こだわったのは、初めてのチーム制作でも作業がぶつからないように役割ごとのクラス分けを意識した点です。2週間という短い期間で4人が同時にコードを書くため、各自がバラバラに組むと当たり判定の認識ズレや修正のしにくさが出ると考えました。そこで処理を役割ごとに分離し、当たり判定も共通の関数にまとめて誰でも同じルールで使えるようにしています。",
    teamRole: "4人チームの中で、主にプレイヤーまわりの実装と共通の当たり判定、攻撃・ヒット時のエフェクトを担当しました。\n\n・プレイヤーの移動・攻撃など操作まわりの挙動\n・チーム全体で使う共通当たり判定（Collision.hpp）の実装\n・攻撃や接触時の視覚エフェクト演出",
    techAreas: [
      {
        category: "当たり判定",
        title: "共通当たり判定（Collision.hpp）",
        summary: "チーム内で判定のルールがバラバラにならないよう、共通で使える当たり判定の仕組みを用意しました。",
        items: [
          {
            title: "なぜ作ったか",
            body: "それぞれが自分の担当箇所で独自に当たり判定を書くと、座標の基準や判定の広さがズレてバグの原因になりやすいため、誰でも同じルールで呼べる共通の部品にまとめました。"
          },
          {
            title: "仕組み",
            body: "よく使う矩形（四角形）などの当たり判定処理を Collision.hpp に切り出し、プレイヤー側・敵側のどちらからでも同じ関数を呼び出して判定できるようにしています。"
          },
          {
            title: "つまずいたところ：短期間での認識ズレ",
            body: "2週間の短期制作かつ初めてのチーム開発だったため、最初は「どこからどこまでを当たり判定とするか」の認識がメンバー間でズレていました。こまめに画面を見ながらすり合わせつつ、共通の当たり判定ラッパーを導入したことで判定のズレを減らせました。"
          }
        ]
      },
      {
        category: "設計",
        title: "役割ごとのクラス分け（並行開発・競合対策）",
        summary: "4人チームで同時に開発を進めても作業がぶつかりにくいよう、役割ごとにクラスを分けて実装しました。",
        items: [
          {
            title: "なぜ作ったか",
            body: "2週間という短い期間で4人が同時に作業を進めるには、1つのファイルに処理が集中しないように分担しやすくする必要がありました。当時学んでいたオブジェクト指向を活かし、担当ごとに分離できる構造を意識しました。"
          },
          {
            title: "仕組み",
            body: "プレイヤー・敵・当たり判定など役割ごとにクラスとファイルを分け、他の人の処理を壊さずに自分の担当箇所を進められるように整理しています。"
          },
          {
            title: "つまずいたところ：Git のマージとコードの競合",
            body: "序盤は同じファイルを複数人で触ってしまい、Git でマージするときにコードが競合（コンフリクト）して修正に手間取りました。クラスを分けて担当ファイルをはっきりさせ、こまめに共有・マージするようにしてからは競合をぐっと減らせました。"
          }
        ]
      }
    ],
    highlights: [],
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
