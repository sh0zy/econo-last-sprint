import { useMemo, useState } from 'react'
import type { QuizParams } from '../types'
import type { StudyStore } from '../hooks/useStudyStats'
import { SectionTitle } from '../components/SectionTitle'
import { questions } from '../data/questions'

interface Props {
  store: StudyStore
  startQuiz: (q: QuizParams) => void
}

export function ReviewPage({ store, startQuiz }: Props) {
  const { state, resolveReview } = store
  const [expanded, setExpanded] = useState<string | null>(null)

  const qById = useMemo(() => new Map(questions.map((q) => [q.id, q])), [])

  const items = useMemo(() => {
    return Object.values(state.review)
      .filter((r) => !r.resolved)
      .map((r) => ({ review: r, q: qById.get(r.questionId)! }))
      .filter((x) => x.q)
      .sort((a, b) => b.review.wrongCount - a.review.wrongCount)
  }, [state.review, qById])

  // 分野別の苦手数
  const byCategory = useMemo(() => {
    const map = new Map<string, number>()
    for (const { q } of items) {
      map.set(q.category, (map.get(q.category) ?? 0) + 1)
    }
    return Array.from(map.entries())
  }, [items])

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-20 text-center">
        <span className="text-5xl">✨</span>
        <div>
          <p className="text-base font-bold text-navy-800">復習リストは空です</p>
          <p className="mt-1 text-sm text-navy-500/80">
            間違えた問題はここに自動で集まります。
            <br />
            まずは問題を解いてみましょう。
          </p>
        </div>
        <button
          onClick={() => startQuiz({ mode: 'random', limit: 10 })}
          className="rounded-xl bg-brand-500 px-6 py-2.5 text-sm font-bold text-white active:scale-[0.98]"
        >
          ⚡ 10問解いてみる
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* まとめ + 再挑戦 */}
      <section className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500 p-6 text-white shadow-card">
        <div className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full bg-white/15 blur-3xl" />
        <p className="font-display text-[11px] uppercase tracking-eyebrow text-white/70">Review</p>
        <p className="mt-1 flex items-baseline gap-1.5">
          <span className="font-display text-5xl font-semibold leading-none tnum">{items.length}</span>
          <span className="text-base font-medium text-white/85">問の復習</span>
        </p>
        <button
          onClick={() => startQuiz({ mode: 'review' })}
          className="mt-4 w-full rounded-2xl bg-white py-3 text-sm font-bold text-rose-600 shadow-soft transition active:scale-[0.98]"
        >
          🔁 苦手をまとめて再挑戦
        </button>
      </section>

      {/* 分野別の苦手数 */}
      <section>
        <SectionTitle eyebrow="By Field" title="分野別の苦手数" />
        <div className="flex flex-wrap gap-2">
          {byCategory.map(([cat, n]) => (
            <span
              key={cat}
              className="rounded-full border border-white/70 bg-white/85 px-3 py-1.5 text-xs font-medium text-ink-soft shadow-soft backdrop-blur-sm"
            >
              {cat} <span className="font-bold text-rose-500 tnum">{n}</span>
            </span>
          ))}
        </div>
      </section>

      {/* 間違えた問題一覧 */}
      <section className="space-y-3">
        <SectionTitle eyebrow="Mistakes" title="間違えた問題一覧" />
        {items.map(({ review, q }) => (
          <div key={q.id} className="card p-4">
            <div className="flex items-center gap-1.5 text-[10px]">
              <span className="rounded-full bg-navy-50 px-2 py-0.5 font-medium text-navy-600">
                {q.category}
              </span>
              <span className="rounded-full bg-navy-50 px-2 py-0.5 text-navy-500">
                {q.topic}
              </span>
              <span className="ml-auto font-semibold text-rose-500">
                {review.wrongCount}回ミス
              </span>
            </div>
            <p className="mt-2 text-sm font-medium leading-relaxed text-navy-800">
              {q.question}
            </p>
            <p className="mt-1 text-[11px] text-navy-400">最終解答日：{review.lastDate}</p>

            {expanded === q.id && (
              <div className="mt-2 animate-fade-up space-y-2 rounded-xl bg-navy-50/70 p-3 text-xs">
                <p className="text-navy-700">
                  正解：<span className="font-bold text-mint-600">{q.answer}</span>
                </p>
                <p className="text-navy-700">{q.explanation}</p>
                <p className="text-amber-600">⚠️ {q.commonMistake}</p>
              </div>
            )}

            <div className="mt-3 flex gap-2">
              <button
                onClick={() => setExpanded((e) => (e === q.id ? null : q.id))}
                className="flex-1 rounded-lg border border-navy-200 bg-white py-2 text-xs font-semibold text-navy-700 active:scale-[0.98]"
              >
                {expanded === q.id ? '解説を閉じる' : '解説を見る'}
              </button>
              <button
                onClick={() => startQuiz({ mode: 'review', questionIds: [q.id] })}
                className="flex-1 rounded-lg bg-brand-500 py-2 text-xs font-semibold text-white active:scale-[0.98]"
              >
                解き直す
              </button>
              <button
                onClick={() => resolveReview(q.id)}
                className="flex-1 rounded-lg bg-mint-500 py-2 text-xs font-semibold text-white active:scale-[0.98]"
              >
                克服した✓
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}
