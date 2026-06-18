// ===== 経済分野アプリ 共通型定義 =====

/** 大分類カテゴリ */
export type Category = 'ミクロ経済' | 'マクロ経済' | '財政・金融' | '計算問題'

/** 問題の出題形式 */
export type QuestionType =
  | 'multiple-choice' // 4択
  | 'true-false' // ○×
  | 'term' // 用語確認
  | 'calculation' // 計算
  | 'graph' // グラフ読み取り風（文章）

/** 難易度 */
export type Difficulty = 'basic' | 'standard' | 'advanced'

/** 問題データ */
export interface Question {
  id: string
  category: Category
  topic: string
  type: QuestionType
  difficulty: Difficulty
  /** 重要度 1〜5 */
  importance: number
  /** 出題頻度 1〜5 */
  frequency: number
  question: string
  /** 選択肢（○×・用語・計算では2つ以上、なければ undefined） */
  choices?: string[]
  /** 正解（choices の文字列、または記述の答え） */
  answer: string
  explanation: string
  /** 覚えるポイント */
  keyPoint: string
  /** 間違えやすいポイント */
  commonMistake: string
  /** 計算問題用：使う公式 */
  formula?: string
  /** 計算問題用：解き方ステップ */
  steps?: string[]
}

/** グラフ・公式まとめカード */
export interface Formula {
  id: string
  title: string
  category: Category
  /** 超短い説明 */
  summary: string
  /** 覚えるポイント */
  keyPoints: string[]
  /** 試験で聞かれやすいこと */
  examPoints: string[]
  /** よくある引っかけ */
  trap: string
  /** 簡易図解の種類（SVG コンポーネント切り替え用） */
  diagram: DiagramType
}

export type DiagramType =
  | 'supply-demand'
  | 'surplus'
  | 'tax'
  | 'monopoly'
  | 'cost-curve'
  | 'is-lm'
  | 'ad-as'
  | 'phillips'
  | 'consumption'
  | 'multiplier'
  | 'credit-creation'
  | 'gdp'
  | 'elasticity'

/** 直前7日間プランの1日分 */
export interface PlanDay {
  day: number
  title: string
  theme: string
  tasks: string[]
  estimatedMinutes: number
}

/** 本番前チェックリスト項目 */
export interface ChecklistItem {
  id: string
  label: string
  category: Category
}

// ===== localStorage に保存する学習状態 =====

/** 1問あたりの回答記録 */
export interface AnswerRecord {
  questionId: string
  /** 直近の正誤 */
  lastCorrect: boolean
  /** 通算挑戦回数 */
  attempts: number
  /** 通算正解回数 */
  correctCount: number
  /** 通算不正解回数 */
  wrongCount: number
  /** 最後に解いた日（YYYY-MM-DD） */
  lastAnsweredDate: string
}

/** 復習リスト項目 */
export interface ReviewItem {
  questionId: string
  wrongCount: number
  lastDate: string
  /** 克服済みか */
  resolved: boolean
}

/** 7日間プランの進捗 */
export interface PlanProgress {
  /** day 番号 -> 完了したタスク index の配列 */
  [day: number]: {
    checkedTasks: number[]
    done: boolean
    memo: string
  }
}

/** チェックリスト進捗（itemId -> checked） */
export type ChecklistProgress = Record<string, boolean>

/** 連続学習日数の記録 */
export interface StreakState {
  lastStudyDate: string
  count: number
}

/** アプリ全体の永続データ */
export interface AppState {
  examDate: string // YYYY-MM-DD
  answers: Record<string, AnswerRecord>
  review: Record<string, ReviewItem>
  plan: PlanProgress
  checklist: ChecklistProgress
  streak: StreakState
  completedPlans: number
}

// ===== 画面遷移 =====

export type Page =
  | 'home'
  | 'study'
  | 'quiz'
  | 'review'
  | 'formula'
  | 'plan'
  | 'checklist'
  | 'analytics'

export interface QuizParams {
  /** 出題モード */
  mode: 'random' | 'category' | 'topic' | 'review' | 'calculation'
  category?: Category
  topic?: string
  /** 明示的に出題する問題ID（復習など） */
  questionIds?: string[]
  /** 出題数 */
  limit?: number
}

export interface Route {
  page: Page
  quiz?: QuizParams
}
