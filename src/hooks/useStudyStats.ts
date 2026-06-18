import { useCallback, useMemo } from 'react'
import { useLocalStorage } from './useLocalStorage'
import type { AppState, Question } from '../types'
import { todayStr, daysBetween } from '../utils/statsUtils'

const STORAGE_KEY = 'econo-last-sprint:v1'

/** 初期状態。初回起動でもサンプルなしで安全に動く空データ。 */
const initialState: AppState = {
  examDate: '',
  answers: {},
  review: {},
  plan: {},
  checklist: {},
  streak: { lastStudyDate: '', count: 0 },
  completedPlans: 0,
}

/**
 * 学習状態の読み書きと統計計算をまとめた中心フック。
 * 各ページはこのフックを通じて localStorage と同期する。
 */
export function useStudyStats() {
  const [state, setState] = useLocalStorage<AppState>(STORAGE_KEY, initialState)

  /** 連続学習日数を更新する（同日重複はカウントしない） */
  const touchStreak = useCallback(
    (prev: AppState): AppState => {
      const today = todayStr()
      if (prev.streak.lastStudyDate === today) return prev
      const gap =
        prev.streak.lastStudyDate === ''
          ? Infinity
          : daysBetween(prev.streak.lastStudyDate, today)
      const count = gap === 1 ? prev.streak.count + 1 : 1
      return { ...prev, streak: { lastStudyDate: today, count } }
    },
    []
  )

  /** 1問の回答を記録する。間違えたら復習リストへ追加。 */
  const recordAnswer = useCallback(
    (question: Question, correct: boolean) => {
      setState((prev) => {
        const today = todayStr()
        const existing = prev.answers[question.id]
        const answers = {
          ...prev.answers,
          [question.id]: {
            questionId: question.id,
            lastCorrect: correct,
            attempts: (existing?.attempts ?? 0) + 1,
            correctCount: (existing?.correctCount ?? 0) + (correct ? 1 : 0),
            wrongCount: (existing?.wrongCount ?? 0) + (correct ? 0 : 1),
            lastAnsweredDate: today,
          },
        }

        let review = { ...prev.review }
        if (!correct) {
          const r = review[question.id]
          review[question.id] = {
            questionId: question.id,
            wrongCount: (r?.wrongCount ?? 0) + 1,
            lastDate: today,
            resolved: false,
          }
        } else if (review[question.id] && !review[question.id].resolved) {
          // 正解したら復習リスト上は「未克服のまま」だが日付だけ更新
          review[question.id] = {
            ...review[question.id],
            lastDate: today,
          }
        }

        return touchStreak({ ...prev, answers, review })
      })
    },
    [setState, touchStreak]
  )

  /** 明示的に復習リストへ追加する（回答統計は変えない） */
  const addToReview = useCallback(
    (question: Question) => {
      setState((prev) => {
        const today = todayStr()
        const r = prev.review[question.id]
        return {
          ...prev,
          review: {
            ...prev.review,
            [question.id]: {
              questionId: question.id,
              wrongCount: r?.wrongCount ?? 1,
              lastDate: today,
              resolved: false,
            },
          },
        }
      })
    },
    [setState]
  )

  /** 復習リストから手動で克服済みにする（外す） */
  const resolveReview = useCallback(
    (questionId: string) => {
      setState((prev) => {
        const review = { ...prev.review }
        delete review[questionId]
        return { ...prev, review }
      })
    },
    [setState]
  )

  /** 試験日を設定する */
  const setExamDate = useCallback(
    (date: string) => {
      setState((prev) => ({ ...prev, examDate: date }))
    },
    [setState]
  )

  /** 7日間プランのタスク完了をトグルする */
  const togglePlanTask = useCallback(
    (day: number, taskIndex: number, totalTasks: number) => {
      setState((prev) => {
        const cur = prev.plan[day] ?? { checkedTasks: [], done: false, memo: '' }
        const checked = cur.checkedTasks.includes(taskIndex)
          ? cur.checkedTasks.filter((i) => i !== taskIndex)
          : [...cur.checkedTasks, taskIndex]
        const done = checked.length === totalTasks
        const wasDone = cur.done
        const plan = {
          ...prev.plan,
          [day]: { ...cur, checkedTasks: checked, done },
        }
        // 全7日完了でプラン達成数を加算
        const allDone = Array.from({ length: 7 }, (_, i) => i + 1).every(
          (d) => (d === day ? done : plan[d]?.done)
        )
        const justCompletedAll = allDone && !wasDone
        return {
          ...prev,
          plan,
          completedPlans: justCompletedAll
            ? prev.completedPlans + 1
            : prev.completedPlans,
        }
      })
    },
    [setState]
  )

  /** 7日間プランのメモを更新する */
  const setPlanMemo = useCallback(
    (day: number, memo: string) => {
      setState((prev) => {
        const cur = prev.plan[day] ?? { checkedTasks: [], done: false, memo: '' }
        return { ...prev, plan: { ...prev.plan, [day]: { ...cur, memo } } }
      })
    },
    [setState]
  )

  /** 本番前チェックリストをトグルする */
  const toggleChecklist = useCallback(
    (itemId: string) => {
      setState((prev) => ({
        ...prev,
        checklist: { ...prev.checklist, [itemId]: !prev.checklist[itemId] },
      }))
    },
    [setState]
  )

  /** 全データをリセットする */
  const resetAll = useCallback(() => {
    setState({ ...initialState })
  }, [setState])

  return {
    state,
    recordAnswer,
    addToReview,
    resolveReview,
    setExamDate,
    togglePlanTask,
    setPlanMemo,
    toggleChecklist,
    resetAll,
  }
}

export type StudyStore = ReturnType<typeof useStudyStats>

/** 試験までの残り日数を計算（未設定なら null） */
export function useDaysUntilExam(examDate: string): number | null {
  return useMemo(() => {
    if (!examDate) return null
    const today = todayStr()
    const d = daysBetween(today, examDate)
    return d
  }, [examDate])
}
