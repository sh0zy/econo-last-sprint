import type { AppState, Category, Question, QuizParams } from '../types'

/** 配列をシャッフルした新しい配列を返す（Fisher-Yates） */
export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * QuizParams に応じて出題する問題リストを作る。
 * - random: 全体からシャッフルして limit 件
 * - category: 指定カテゴリ
 * - topic: 指定トピック
 * - calculation: 計算問題のみ
 * - review: 復習リスト（間違えた問題）から
 */
export function buildQuiz(
  params: QuizParams,
  allQuestions: Question[],
  state: AppState
): Question[] {
  let pool: Question[] = []

  switch (params.mode) {
    case 'random':
      pool = allQuestions
      break
    case 'category':
      pool = allQuestions.filter((q) => q.category === params.category)
      break
    case 'topic':
      pool = allQuestions.filter(
        (q) => q.category === params.category && q.topic === params.topic
      )
      break
    case 'calculation':
      pool = allQuestions.filter((q) => q.category === '計算問題')
      break
    case 'review': {
      const ids = params.questionIds
        ? params.questionIds
        : Object.values(state.review)
            .filter((r) => !r.resolved)
            .map((r) => r.questionId)
      const set = new Set(ids)
      pool = allQuestions.filter((q) => set.has(q.id))
      break
    }
  }

  // review・topic 以外はシャッフル。limit があれば切り詰める。
  const shuffled = params.mode === 'review' ? pool : shuffle(pool)
  return params.limit ? shuffled.slice(0, params.limit) : shuffled
}

/** 選択肢をシャッフルして返す（true-false は順序維持） */
export function displayChoices(q: Question): string[] {
  if (!q.choices) return []
  if (q.type === 'true-false') return q.choices
  return shuffle(q.choices)
}

/** 指定カテゴリの未回答問題数・間違えた問題数を返す（分野カード用） */
export function categoryProgress(
  category: Category,
  topic: string | null,
  allQuestions: Question[],
  state: AppState
) {
  const pool = allQuestions.filter(
    (q) => q.category === category && (topic ? q.topic === topic : true)
  )
  let unanswered = 0
  let wrong = 0
  let correct = 0
  for (const q of pool) {
    const r = state.answers[q.id]
    if (!r) {
      unanswered++
    } else {
      if (r.lastCorrect) correct++
      else wrong++
    }
  }
  const understanding =
    pool.length === 0 ? 0 : Math.round((correct / pool.length) * 100)
  return { total: pool.length, unanswered, wrong, correct, understanding }
}
