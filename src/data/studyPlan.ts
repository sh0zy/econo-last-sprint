import type { PlanDay } from '../types'

/** 試験まで残り7日を想定した直前学習プラン。 */
export const studyPlan: PlanDay[] = [
  {
    day: 1,
    title: 'ミクロ基礎',
    theme: '需要・供給・余剰の土台を固める',
    tasks: [
      '需要と供給・弾力性の頻出論点チェック',
      'ミクロの一問一答を10問',
      '余剰分析の公式カードを確認',
    ],
    estimatedMinutes: 60,
  },
  {
    day: 2,
    title: 'マクロ基礎',
    theme: 'GDP・三面等価・乗数の流れをつかむ',
    tasks: [
      'GDPと三面等価の論点チェック',
      'マクロの一問一答を10問',
      '消費関数・乗数の公式カードを確認',
    ],
    estimatedMinutes: 60,
  },
  {
    day: 3,
    title: '計算問題',
    theme: '頻出計算の「型」を体に入れる',
    tasks: [
      '弾力性・均衡価格の計算を練習',
      '乗数・GDP計算を練習',
      '信用創造・為替計算を練習',
    ],
    estimatedMinutes: 70,
  },
  {
    day: 4,
    title: '財政・金融',
    theme: '租税・日銀・信用創造を仕上げる',
    tasks: [
      '直接税/間接税・累進課税の論点チェック',
      '財政金融の一問一答を10問',
      '公開市場操作と信用創造を確認',
    ],
    estimatedMinutes: 60,
  },
  {
    day: 5,
    title: 'グラフ・公式',
    theme: '図と公式をビジュアルで記憶',
    tasks: [
      'IS-LM・AD-ASの図解カードを確認',
      'フィリップス曲線・費用曲線を確認',
      '間違えやすい引っかけを総点検',
    ],
    estimatedMinutes: 50,
  },
  {
    day: 6,
    title: '苦手分野だけ復習',
    theme: '間違えた問題を集中的につぶす',
    tasks: [
      '苦手復習リストを上から再挑戦',
      '正解できた問題をリストから外す',
      '分野別の苦手数を分析画面で確認',
    ],
    estimatedMinutes: 60,
  },
  {
    day: 7,
    title: '最終チェック',
    theme: '本番前の総仕上げと自信づけ',
    tasks: [
      '本番前チェックリストを全項目確認',
      'ランダム10問で総合演習',
      '公式カードをざっと見直し',
    ],
    estimatedMinutes: 45,
  },
]
