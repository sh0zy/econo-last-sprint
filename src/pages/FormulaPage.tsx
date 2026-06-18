import { useMemo, useState } from 'react'
import { FormulaCard } from '../components/FormulaCard'
import { formulas } from '../data/formulas'
import { categories } from '../data/questions'

type Filter = 'すべて' | (typeof categories)[number]

export function FormulaPage() {
  const [filter, setFilter] = useState<Filter>('すべて')

  const filtered = useMemo(
    () =>
      filter === 'すべて'
        ? formulas
        : formulas.filter((f) => f.category === filter),
    [filter]
  )

  const tabs: Filter[] = ['すべて', ...categories.filter((c) => c !== '計算問題')]

  return (
    <div className="space-y-4">
      <p className="text-xs leading-relaxed text-ink-soft">
        試験で問われやすい図・公式をカードで確認できます。タップで詳細とよくある引っかけを表示。
      </p>

      {/* フィルタ */}
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              filter === t
                ? 'bg-navy-800 text-white shadow-soft'
                : 'border border-white/70 bg-white/80 text-ink-soft backdrop-blur-sm'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((f) => (
          <FormulaCard key={f.id} formula={f} />
        ))}
      </div>
    </div>
  )
}
