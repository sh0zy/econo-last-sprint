import { useMemo } from 'react'
import type { StudyStore } from '../hooks/useStudyStats'
import { ProgressBar } from '../components/ProgressBar'
import { checklist } from '../data/checklist'
import { checklistRate } from '../utils/statsUtils'

interface Props {
  store: StudyStore
}

export function ChecklistPage({ store }: Props) {
  const { state, toggleChecklist } = store
  const rate = useMemo(
    () => checklistRate(state.checklist, checklist.length),
    [state.checklist]
  )
  const doneCount = checklist.filter((c) => state.checklist[c.id]).length

  return (
    <div className="space-y-5">
      {/* 進捗 */}
      <section className="card p-5">
        <div className="mb-2.5 flex items-end justify-between">
          <div>
            <p className="eyebrow">Final Check</p>
            <h2 className="mt-0.5 text-[15px] font-bold text-ink">最終確認の達成率</h2>
          </div>
          <span className="font-display text-lg font-semibold text-brand-600 tnum">
            {doneCount}/{checklist.length}
          </span>
        </div>
        <ProgressBar value={rate} color="brand" />
        {rate === 100 ? (
          <p className="mt-3 animate-pop-in rounded-xl bg-mint-50 p-3 text-center text-sm font-bold text-mint-600">
            ✅ 全項目クリア！あなたは準備できています。
          </p>
        ) : (
          <p className="mt-3 text-xs text-navy-500/80">
            「説明できる」と思えたらチェック。曖昧なら公式タブで確認しましょう。
          </p>
        )}
      </section>

      {/* チェック項目 */}
      <section className="space-y-2.5">
        {checklist.map((item) => {
          const checked = !!state.checklist[item.id]
          return (
            <button
              key={item.id}
              onClick={() => toggleChecklist(item.id)}
              className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left shadow-sm transition active:scale-[0.99] ${
                checked
                  ? 'border-mint-300 bg-mint-50/60'
                  : 'border-navy-100 bg-white'
              }`}
            >
              <span
                className={`mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border text-sm ${
                  checked
                    ? 'border-mint-500 bg-mint-500 text-white'
                    : 'border-navy-200 bg-white text-transparent'
                }`}
              >
                ✓
              </span>
              <div className="min-w-0">
                <p
                  className={`text-sm leading-relaxed ${
                    checked ? 'text-navy-500' : 'text-navy-800'
                  }`}
                >
                  {item.label}
                </p>
                <span className="mt-1 inline-block rounded-full bg-navy-50 px-2 py-0.5 text-[10px] font-medium text-navy-500">
                  {item.category}
                </span>
              </div>
            </button>
          )
        })}
      </section>
    </div>
  )
}
