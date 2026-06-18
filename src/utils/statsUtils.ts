import type { AppState, Question } from '../types'
import { categories } from '../data/questions'

/** 今日の日付を YYYY-MM-DD で返す（ローカルタイム） */
export function todayStr(): string {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

/** 2つの YYYY-MM-DD の日数差（to − from）を返す */
export function daysBetween(from: string, to: string): number {
  const a = new Date(from + 'T00:00:00')
  const b = new Date(to + 'T00:00:00')
  const diff = b.getTime() - a.getTime()
  return Math.round(diff / (1000 * 60 * 60 * 24))
}

export interface CategoryStat {
  category: string
  answered: number
  correct: number
  rate: number // 0-100
  total: number
}

export interface TopicStat {
  topic: string
  category: string
  wrong: number
  answered: number
}

export interface OverallStats {
  totalAnswered: number // 延べ回答数
  uniqueAnswered: number // 解いた問題数（ユニーク）
  totalCorrect: number
  correctRate: number // 0-100
  byCategory: CategoryStat[]
  weakTopics: TopicStat[]
  reviewCount: number
  streak: number
}

/** AppState と問題リストから全体統計を算出する */
export function computeStats(
  state: AppState,
  questions: Question[]
): OverallStats {
  const records = Object.values(state.answers)
  const totalAnswered = records.reduce((s, r) => s + r.attempts, 0)
  const totalCorrect = records.reduce((s, r) => s + r.correctCount, 0)
  const uniqueAnswered = records.length
  const correctRate =
    totalAnswered === 0 ? 0 : Math.round((totalCorrect / totalAnswered) * 100)

  const qById = new Map(questions.map((q) => [q.id, q]))

  // カテゴリ別
  const byCategory: CategoryStat[] = categories.map((cat) => {
    const catQuestions = questions.filter((q) => q.category === cat)
    let answered = 0
    let correct = 0
    for (const q of catQuestions) {
      const r = state.answers[q.id]
      if (r) {
        answered += r.attempts
        correct += r.correctCount
      }
    }
    return {
      category: cat,
      answered,
      correct,
      rate: answered === 0 ? 0 : Math.round((correct / answered) * 100),
      total: catQuestions.length,
    }
  })

  // トピック別の苦手（間違いが多い順）
  const topicMap = new Map<string, TopicStat>()
  for (const r of records) {
    const q = qById.get(r.questionId)
    if (!q) continue
    const key = `${q.category}/${q.topic}`
    const cur =
      topicMap.get(key) ??
      ({ topic: q.topic, category: q.category, wrong: 0, answered: 0 } as TopicStat)
    cur.wrong += r.wrongCount
    cur.answered += r.attempts
    topicMap.set(key, cur)
  }
  const weakTopics = Array.from(topicMap.values())
    .filter((t) => t.wrong > 0)
    .sort((a, b) => b.wrong - a.wrong)

  const reviewCount = Object.values(state.review).filter(
    (r) => !r.resolved
  ).length

  return {
    totalAnswered,
    uniqueAnswered,
    totalCorrect,
    correctRate,
    byCategory,
    weakTopics,
    reviewCount,
    streak: state.streak.count,
  }
}

/** 本番前チェックリストの達成率（0-100） */
export function checklistRate(
  checklist: Record<string, boolean>,
  total: number
): number {
  if (total === 0) return 0
  const done = Object.values(checklist).filter(Boolean).length
  return Math.round((done / total) * 100)
}

/** 励ましメッセージのプール */
const encouragements = [
  '今日は10問だけでも前進です。',
  '直前期は完璧より頻出論点の確認。',
  '間違えた問題は本番前に点数へ変わります。',
  '経済は型を覚えれば一気に安定します。',
  '苦手分野が見えている時点で対策は進んでいます。',
  'グラフのイメージが浮かべば、選択肢に惑わされません。',
  '焦らず、頻出から。それが直前期の正解です。',
]

/** 日替わり（＋進捗連動）で励まし文を1つ返す */
export function pickEncouragement(seed: number): string {
  const i = Math.abs(seed) % encouragements.length
  return encouragements[i]
}
