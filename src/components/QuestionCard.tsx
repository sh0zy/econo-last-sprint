import { useMemo, useState } from 'react'
import type { Question } from '../types'
import { displayChoices } from '../utils/quizUtils'

interface Props {
  question: Question
  /** 回答確定時（正誤を親に通知して記録させる） */
  onResult: (correct: boolean) => void
  /** 次の問題へ */
  onNext: () => void
  /** 復習に追加 */
  onAddReview: () => void
  isLast: boolean
}

const typeLabel: Record<Question['type'], string> = {
  'multiple-choice': '4択',
  'true-false': '○×',
  term: '用語',
  calculation: '計算',
  graph: 'グラフ',
}

const badgeChar = ['A', 'B', 'C', 'D', 'E', 'F']

/** 一問一答・計算トレーニング共通の問題カード。 */
export function QuestionCard({ question, onResult, onNext, onAddReview, isLast }: Props) {
  const [selected, setSelected] = useState<string | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [added, setAdded] = useState(false)

  const choices = useMemo(() => displayChoices(question), [question])
  const isCalc = question.type === 'calculation'
  const correct = selected === question.answer

  const handleConfirm = () => {
    if (selected === null) return
    setRevealed(true)
    onResult(correct)
  }

  const handleNext = () => {
    setSelected(null)
    setRevealed(false)
    setAdded(false)
    onNext()
  }

  return (
    <div className="card animate-fade-up overflow-hidden p-5">
      {/* メタ情報 */}
      <div className="mb-3 flex flex-wrap items-center gap-1.5 text-[10px]">
        <span className="rounded-full bg-brand-50 px-2 py-0.5 font-bold text-brand-600">
          {question.category}
        </span>
        <span className="rounded-full bg-navy-50 px-2 py-0.5 font-medium text-ink-soft">
          {question.topic}
        </span>
        <span className="rounded-full border border-navy-100 px-2 py-0.5 font-medium text-ink-faint">
          {typeLabel[question.type]}
        </span>
        <span className="ml-auto text-gold-400" aria-label={`重要度${question.importance}`}>
          {'★'.repeat(question.importance)}
        </span>
      </div>

      {/* 問題文 */}
      <p className="text-[15.5px] font-semibold leading-relaxed text-ink">{question.question}</p>

      {/* 選択肢 */}
      <div className="mt-4 space-y-2.5">
        {choices.map((choice, idx) => {
          const isThis = selected === choice
          const isAnswer = choice === question.answer
          let cls =
            'flex w-full items-center gap-3 rounded-2xl border px-3.5 py-3 text-left text-sm transition-all duration-200 active:scale-[0.99]'
          let badgeCls =
            'flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg text-[11px] font-bold transition-colors'
          if (!revealed) {
            cls += isThis
              ? ' border-brand-400 bg-brand-50 font-semibold text-brand-700 shadow-ring'
              : ' border-navy-100 bg-white/60 text-ink-soft hover:border-brand-200'
            badgeCls += isThis ? ' bg-brand-500 text-white' : ' bg-navy-50 text-ink-faint'
          } else {
            if (isAnswer) {
              cls += ' border-mint-400 bg-mint-50 font-semibold text-mint-700'
              badgeCls += ' bg-mint-500 text-white'
            } else if (isThis) {
              cls += ' border-rose-300 bg-rose-50 text-rose-600'
              badgeCls += ' bg-rose-400 text-white'
            } else {
              cls += ' border-navy-100 bg-white/40 text-ink-faint'
              badgeCls += ' bg-navy-50 text-ink-faint'
            }
          }
          return (
            <button key={choice} disabled={revealed} onClick={() => setSelected(choice)} className={cls}>
              <span className={badgeCls}>
                {revealed && isAnswer ? '✓' : revealed && isThis ? '✕' : badgeChar[idx]}
              </span>
              <span className="flex-1">{choice}</span>
            </button>
          )
        })}
      </div>

      {/* 確定ボタン */}
      {!revealed && (
        <button
          onClick={handleConfirm}
          disabled={selected === null}
          className="mt-5 w-full rounded-2xl bg-navy-800 py-3.5 text-sm font-bold text-white shadow-soft transition active:scale-[0.98] enabled:hover:bg-navy-700 disabled:opacity-30"
        >
          回答する
        </button>
      )}

      {/* 結果表示 */}
      {revealed && (
        <div className="mt-5 space-y-3">
          {correct ? (
            <div className="animate-pop-in rounded-2xl bg-gradient-to-br from-mint-50 to-mint-100/50 p-4 text-center ring-1 ring-mint-200">
              <p className="font-display text-lg font-semibold text-mint-600">Correct ✓</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{question.explanation}</p>
            </div>
          ) : (
            <div className="animate-shake rounded-2xl border border-rose-200 bg-rose-50/70 p-4">
              <p className="font-display text-base font-semibold text-rose-500">惜しい！もう一歩</p>
              <p className="mt-1.5 text-sm text-ink-soft">
                正解：<span className="font-bold text-mint-600">{question.answer}</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{question.explanation}</p>
            </div>
          )}

          {/* 計算問題：公式と解き方ステップ */}
          {isCalc && (question.formula || question.steps) && (
            <div className="rounded-2xl bg-brand-50/60 p-4 text-sm ring-1 ring-brand-100">
              {question.formula && (
                <p className="font-semibold text-brand-700">
                  📐 使う公式：<span className="font-bold">{question.formula}</span>
                </p>
              )}
              {question.steps && (
                <ol className="mt-2 space-y-1.5">
                  {question.steps.map((s, i) => (
                    <li key={i} className="flex gap-2.5 text-ink-soft">
                      <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-500 text-[10px] font-bold text-white">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{s}</span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}

          {/* 覚えるポイント */}
          <div className="space-y-2.5 rounded-2xl bg-navy-50/60 p-4 text-sm">
            <div>
              <p className="text-xs font-bold text-brand-600">💡 覚えるポイント</p>
              <p className="mt-1 leading-relaxed text-ink-soft">{question.keyPoint}</p>
            </div>
            <div className="border-t border-navy-100 pt-2.5">
              <p className="text-xs font-bold text-gold-500">⚠️ 間違えやすいポイント</p>
              <p className="mt-1 leading-relaxed text-ink-soft">{question.commonMistake}</p>
            </div>
          </div>

          {/* 不正解時：あとで復習に追加 */}
          {!correct && (
            <button
              onClick={() => {
                onAddReview()
                setAdded(true)
              }}
              disabled={added}
              className="w-full rounded-2xl border border-gold-400/50 bg-gold-400/10 py-2.5 text-sm font-semibold text-gold-500 transition active:scale-[0.98] disabled:opacity-60"
            >
              {added ? '✔ 復習リストに追加しました' : '🔖 あとで復習に追加'}
            </button>
          )}

          <button
            onClick={handleNext}
            className="w-full rounded-2xl bg-brand-500 py-3.5 text-sm font-bold text-white shadow-lift transition active:scale-[0.98] hover:bg-brand-600"
          >
            {isLast ? '結果を見る' : '次の問題へ →'}
          </button>
        </div>
      )}
    </div>
  )
}
