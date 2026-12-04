/**
 * プロフィール・スキル・経歴データ定義（file:// 直開き対応のため JS オブジェクトとして管理）
 *
 * @typedef {string | { name: string, period?: string }} SkillEntry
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
 * @typedef {Object} ProfileData
 * @property {string} name - 氏名 / ハンドルネーム
 * @property {string} role - 志望職種・肩書き
 * @property {string} bio - ヘッダー用の短い自己紹介文
 * @property {SkillGroup[]} skills - カテゴリ別スキル一覧
 * @property {HistoryItem[]} history - 経歴・受賞歴・資格一覧
 */

/** @type {ProfileData} */
const PROFILE = {
  name: "田中太郎 / Tanaka Taro",
  role: "Game Programmer",
  bio: "C++ と DirectX 11 / HLSL を中心に、リアルタイムレンダリングやゲームエンジン開発を学んでいます。",
  skills: [
    {
      category: "言語",
      items: [
        { name: "C++", period: "3年" },
        { name: "C#", period: "3年" },
        { name: "HLSL", period: "2年" },
        { name: "Python", period: "半年未満" },
        { name: "JavaScript", period: "半年未満" },
        { name: "Google Apps Script", period: "1か月" }
      ]
    },
    {
      category: "グラフィックス API / ライブラリ",
      items: ["DirectX 11", "ImGui","Assimp"]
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
      period: "2024.6",
      title: "基本情報技術者試験 合格",
      detail: ""
    },
    {
      period: "2024.8",
      title: "CGアーツエンジニア エキスパート 合格",
      detail: ""
    },
    {
     period: "2025.8",
     title: "CGアーツクリエイター エキスパート 合格",
     detail: ""
    }
  ]
};
