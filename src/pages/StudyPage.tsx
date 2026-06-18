import { useMemo, useState } from 'react'
import type { Category, QuizParams } from '../types'
import type { StudyStore } from '../hooks/useStudyStats'
import { TopicCard } from '../components/TopicCard'
import { SectionTitle } from '../components/SectionTitle'
import {
  categories,
  categoryMeta,
  questions,
  topicsByCategory,
} from '../data/questions'
import { categoryProgress } from '../utils/quizUtils'

interface Props {
  store: StudyStore
  startQuiz: (q: QuizParams) => void
}

export function StudyPage({ store, startQuiz }: Props) {
  const { state } = store
  const [openCat, setOpenCat] = useState<Category | null>(null)

  const catData = useMemo(
    () =>
      categories.map((cat) => ({
        cat,
        meta: categoryMeta[cat],
        progress: categoryProgress(cat, null, questions, state),
      })),
    [state]
  )

  return (
    <div className="space-y-6">
      {/* クイック演習 */}
      <section className="grid grid-cols-2 gap-3">
        <button
          onClick={() => startQuiz({ mode: 'random', limit: 10 })}
          className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-500 to-brand-700 p-4 text-left text-white shadow-lift active:scale-[0.98]"
        >
          <span className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full bg-white/15 blur-xl" />
          <span className="text-2xl">⚡</span>
          <p className="mt-2 text-sm font-bold">ランダム10問</p>
          <p className="text-[11px] text-white/80">全分野からおまかせ</p>
        </button>
        <button
          onClick={() => startQuiz({ mode: 'calculation', limit: 10 })}
          className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-700 to-navy-900 p-4 text-left text-white shadow-card active:scale-[0.98]"
        >
          <span className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full bg-mint-400/20 blur-xl" />
          <span className="text-2xl">🧮</span>
          <p className="mt-2 text-sm font-bold">計算トレーニング</p>
          <p className="text-[11px] text-white/80">型を覚える</p>
        </button>
      </section>

      {/* 分野別カード */}
      <section className="space-y-4">
        <SectionTitle eyebrow="Study by Field" title="分野別に学習する" />
        {catData.map(({ cat, meta, progress }) => (
          <div key={cat}>
            <TopicCard
              title={cat}
              emoji={meta.emoji}
              desc={meta.desc}
              importance={meta.importance}
              frequency={meta.frequency}
              understanding={progress.understanding}
              unanswered={progress.unanswered}
              wrong={progress.wrong}
              onStart={() => startQuiz({ mode: 'category', category: cat })}
            />
            {/* トピック展開 */}
            <button
              onClick={() => setOpenCat((c) => (c === cat ? null : cat))}
              className="mt-1.5 w-full text-center text-[11px] font-medium text-brand-600"
            >
              {openCat === cat ? '▲ トピックを閉じる' : '▼ トピックを選んで学習'}
            </button>
            {openCat === cat && (
              <div className="mt-2 flex flex-wrap gap-2 rounded-2xl border border-navy-100 bg-white p-3">
                {topicsByCategory[cat].map((topic) => {
                  const tp = categoryProgress(cat, topic, questions, state)
                  if (tp.total === 0) return null
                  return (
                    <button
                      key={topic}
                      onClick={() =>
                        startQuiz({ mode: 'topic', category: cat, topic })
                      }
                      className="rounded-full border border-navy-100 bg-navy-50/60 px-3 py-1.5 text-xs font-medium text-navy-700 active:scale-95"
                    >
                      {topic}
                      <span className="ml-1 text-[10px] text-navy-400">({tp.total})</span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  )
}
