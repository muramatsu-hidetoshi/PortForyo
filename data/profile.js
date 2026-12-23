/**
 * プロフィール・スキル・経歴データ定義（file:// 直開き対応のため JS オブジェクトとして管理）
 *
 * @typedef {string | { name: string, period?: string, since?: string }} SkillEntry
 *   since: "YYYY-MM" 形式の開始年月。指定すると経験年数を現在日付から自動計算する
 *
 * @typedef {Object} SkillGroup
 * @property {string} category - スキルカテゴリ名（例: "言語", "グラフィックス API"）
 * @property {SkillEntry[]} items - スキル名（または { name, period }）の配列
 *
 * @typedef {Object} HistoryItem
 * @property {string} period - 年月・期間（例: "2024.04 - 現在"）
 * @property {string} title - 所属・受賞・資格などのタイトル
 * @property {string} [detail] - 補足説明（任意）
 *
 * @typedef {Object} ProfileLink
 * @property {string} label - リンク表示名（例: "GitHub", "X", "Email"）
 * @property {string} url - 遷移先 URL
 *
 * @typedef {Object} AboutItem
 * @property {string} label - 項目名（例: "好きなゲーム"）
 * @property {string} value - 内容
 *
 * @typedef {Object} AboutGroup
 * @property {string} group - インスペクターのグループ名
 * @property {boolean} [open] - 初期展開状態（デフォルト true）
 * @property {AboutItem[]} items - グループ内の項目一覧
 *
 * @typedef {Object} ProfileData
 * @property {string} name - 氏名 / ハンドルネーム
 * @property {string} role - 志望職種・肩書き
 * @property {string} bio - ヘッダー用の短い自己紹介文
 * @property {ProfileLink[]} [links] - 外部リンク・連絡先一覧
 * @property {Array<AboutItem | AboutGroup>} [about] - 人柄・趣味・開発スタンス一覧
 * @property {SkillGroup[]} skills - カテゴリ別スキル一覧
 * @property {HistoryItem[]} history - 経歴・受賞歴・資格一覧
 */

/** @type {ProfileData} */
const PROFILE = {
  name: "村松 秀哉 / ムラマツ ヒデトシ",
  role: "HAL東京 ゲーム4年制学科（2028年3月卒業予定） / Game Programmer",
  bio: "普段使っているゲームエンジンの裏側を自分の手で組んで理解したいと思い、C++ / DirectX 11 で自作エンジンや描画の実験ツールを作っています。自分が最初のユーザーとして触り、使いづらいと感じたストレスをそのままにしない開発を心がけています。",
  links: [
    { label: "GitHub", url: "https://github.com/muramatsu-hidetoshi" },
    { label: "X (Twitter)", url: "https://x.com/hidetoshi_dev" },
    { label: "Email", url: "mailto:hidetoshi.muramatu@gmail.com" }
  ],
  about: [
    {
      group: "Stance & Values（開発スタンス・価値観）",
      open: true,
      items: [
        {
          label: "開発スタンス・志向",
          value: "ロジック・エンジン基盤・シェーダーの垣根なく幅広く関わりたいと考えています。開発で大事にしているのは「あきらめないこと」。"
        },
        {
          label: "尊敬する人",
          value: "信念のために一歩一歩、延々と楔を打ち続けられるような人"
        }
      ]
    },
    {
      group: "Games & Media（ゲーム・映像・漫画）",
      open: false,
      items: [
        {
          label: "好きなジャンル",
          value: "アクションゲーム"
        },
        {
          label: "好きなゲーム内システム",
          value: "ジャストパリィ"
        },
        {
          label: "好きなゲーム(プレイ時間)",
          value: "SEKIRO (96.8h) / スレスパ2 (378h) / ドラゴンクエスト11S (60h) / セフィリア (168h)"
        },
        {
          label: "好きな作品（映像・漫画）",
          value: "映画：ジョン・ウィック / ドラマ：グッド・ドクター / アニメ・漫画：Dr.STONE"
        }
      ]
    },
    {
      group: "Personal & Dislikes（趣味・苦手なもの）",
      open: false,
      items: [
        {
          label: "趣味・パーソナル",
          value: "ゲーム、ランチ巡り、ドラマ・映画鑑賞 / 好きな食べ物：塩からあげ、ラーメン / 好きな季節：春"
        },
        {
          label: "私に合わなかったもの",
          value: "個人経営の飲食店の辛い物 / ナス / 大きく切ってあるキノコ / なにかを諦めること"
        }
      ]
    }
  ],
  skills: [
    {
      category: "言語",
      items: [
        { name: "C++", since: "2024-03" },
        { name: "C#", period: "3年" },
        { name: "HLSL", period: "2年" },
        { name: "Lua", period: "半年未満" },
        { name: "Python", period: "半年未満" },
        { name: "JavaScript", period: "半年未満" },
        { name: "Google Apps Script", period: "半年未満" }
      ]
    },
    {
      category: "使用したことのある API / ライブラリ",
      items: ["DirectX 11", "Siv3D", "Dear ImGui", "ImGuizmo", "Assimp", "FMOD", "sol2", "stb", "JSON (nlohmann)"]
    },
    {
      category: "ゲームエンジン / ツール",
      items: ["Unreal Engine 5", "Unity", "Microsoft Visual Studio", "Git / GitHub", "RenderDoc"]
    }
  ],
  history: [
    {
      period: "2024.04 - 現在",
      title: "HAL東京ゲーム4年制学科ゲーム制作コース",
      detail: "2028年3月卒業予定 / ゲームプログラミングを専攻"
    },
    {
      period: "2024.06",
      title: "基本情報技術者試験 合格",
      detail: ""
    },
    {
      period: "2024.08",
      title: "CGアーツエンジニア エキスパート 合格",
      detail: ""
    },
    {
      period: "2025.08",
      title: "CGアーツクリエイター エキスパート 合格",
      detail: ""
    }
  ]
};
