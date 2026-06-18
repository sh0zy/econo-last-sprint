import { ProgressBar } from './ProgressBar'

interface Props {
  title: string
  emoji?: string
  desc?: string
  importance: number // 1-5
  frequency: number // 1-5
  understanding: number // 0-100
  unanswered: number
  wrong: number
  onStart: () => void
}

/** 重要度・頻度を★で表す */
function Stars({ n }: { n: number }) {
  return (
    <span className="tracking-tight text-gold-400" aria-label={`${n}/5`}>
      {'★'.repeat(n)}
      <span className="text-navy-100">{'★'.repeat(5 - n)}</span>
    </span>
  )
}

/** 分野別学習画面の分野カード。 */
export function TopicCard({
  title,
  emoji,
  desc,
  importance,
  frequency,
  understanding,
  unanswered,
  wrong,
  onStart,
}: Props) {
  return (
    <div className="card group p-5 transition-shadow hover:shadow-card">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-mint-50 text-xl shadow-soft">
          {emoji}
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-bold text-ink">{title}</h3>
          {desc && <p className="mt-0.5 text-xs leading-snug text-ink-faint">{desc}</p>}
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
        <div className="flex items-center justify-between">
          <dt className="text-ink-faint">重要度</dt>
          <dd>
            <Stars n={importance} />
          </dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-ink-faint">出題頻度</dt>
          <dd>
            <Stars n={frequency} />
          </dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-ink-faint">未回答</dt>
          <dd className="font-semibold text-ink tnum">{unanswered}問</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-ink-faint">間違え</dt>
          <dd className="font-semibold text-rose-500 tnum">{wrong}問</dd>
        </div>
      </dl>

      <div className="mt-4">
        <ProgressBar
          value={understanding}
          label="理解度"
          caption={`${understanding}%`}
          color="mint"
          size="sm"
        />
      </div>

      <button
        onClick={onStart}
        className="mt-4 w-full rounded-2xl bg-navy-800 py-3 text-sm font-bold text-white shadow-soft transition active:scale-[0.98] hover:bg-navy-700"
      >
        学習を始める →
      </button>
    </div>
  )
}
