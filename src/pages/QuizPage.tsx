import { useMemo, useState } from 'react'
import type { QuizParams } from '../types'
import type { StudyStore } from '../hooks/useStudyStats'
import { QuestionCard } from '../components/QuestionCard'
import { ProgressBar } from '../components/ProgressBar'
import { questions } from '../data/questions'
import { buildQuiz } from '../utils/quizUtils'

interface Props {
  store: StudyStore
  params: QuizParams
  onExit: () => void
}

export function QuizPage({ store, params, onExit }: Props) {
  const { state, recordAnswer, addToReview } = store
  // 出題セットはマウント時に一度だけ確定する
  const quizSet = useMemo(() => buildQuiz(params, questions, state), [])
  const [index, setIndex] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [finished, setFinished] = useState(false)

  // 出題できる問題が無い場合
  if (quizSet.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
        <span className="text-5xl">🎉</span>
        <p className="text-sm text-ink-soft">
          この条件で出題できる問題がありません。
          <br />
          別の分野を選ぶか、問題を解いて記録を作りましょう。
        </p>
        <button
          onClick={onExit}
          className="rounded-2xl bg-brand-500 px-6 py-2.5 text-sm font-bold text-white shadow-lift active:scale-[0.98]"
        >
          戻る
        </button>
      </div>
    )
  }

  const current = quizSet[index]
  const isLast = index === quizSet.length - 1

  const handleResult = (correct: boolean) => {
    recordAnswer(current, correct)
    if (correct) setCorrectCount((c) => c + 1)
  }

  const handleNext = () => {
    if (isLast) setFinished(true)
    else setIndex((i) => i + 1)
  }

  // 結果画面
  if (finished) {
    const rate = Math.round((correctCount / quizSet.length) * 100)
    const great = rate >= 80
    return (
      <div className="animate-pop-in flex flex-col items-center gap-5 py-10 text-center">
        <span className="text-6xl">{great ? '🏆' : rate >= 50 ? '👍' : '🌱'}</span>
        <div>
          <h2 className="text-xl font-bold text-ink">演習おつかれさまでした！</h2>
          <p className="mt-1.5 text-sm text-ink-soft">
            {great
              ? '素晴らしい！この調子なら本番も安心です。'
              : rate >= 50
                ? '良いペースです。間違えた問題は復習で得点に変わります。'
                : '大丈夫。直前期は頻出から繰り返せば必ず伸びます。'}
          </p>
        </div>
        <div className="card w-full p-6">
          <p className="font-display text-5xl font-semibold text-brand-600 tnum">
            {correctCount}
            <span className="text-2xl text-ink-faint"> / {quizSet.length}</span>
          </p>
          <p className="mb-3 mt-1 text-xs font-medium text-ink-faint">正答率 {rate}%</p>
          <ProgressBar value={rate} color={great ? 'mint' : 'brand'} />
        </div>
        <div className="flex w-full gap-3">
          <button
            onClick={onExit}
            className="flex-1 rounded-2xl border border-navy-200 bg-white/70 py-3 text-sm font-bold text-ink-soft backdrop-blur active:scale-[0.98]"
          >
            学習トップへ
          </button>
          <button
            onClick={() => {
              setIndex(0)
              setCorrectCount(0)
              setFinished(false)
            }}
            className="flex-1 rounded-2xl bg-brand-500 py-3 text-sm font-bold text-white shadow-lift active:scale-[0.98]"
          >
            もう一度
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* 進捗 */}
      <div>
        <div className="mb-1.5 flex items-center justify-between text-xs text-ink-faint">
          <span className="tnum">
            問題 {index + 1} / {quizSet.length}
          </span>
          <span className="font-semibold text-mint-600 tnum">正解 {correctCount}</span>
        </div>
        <ProgressBar value={((index + 1) / quizSet.length) * 100} size="sm" />
      </div>

      <QuestionCard
        key={current.id}
        question={current}
        onResult={handleResult}
        onNext={handleNext}
        onAddReview={() => addToReview(current)}
        isLast={isLast}
      />
    </div>
  )
}
