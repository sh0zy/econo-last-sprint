import type { ReactNode } from 'react'

interface Props {
  label: string
  value: ReactNode
  icon?: string
  accent?: 'brand' | 'mint' | 'navy'
  /** 数値の右に並ぶ単位（例: %・日・問） */
  unit?: string
  /** 数値の下に表示する補足説明 */
  sub?: string
}

const accentMap = {
  brand: { text: 'text-brand-600', bar: 'from-brand-400 to-brand-600' },
  mint: { text: 'text-mint-600', bar: 'from-mint-400 to-mint-600' },
  navy: { text: 'text-navy-700', bar: 'from-navy-500 to-navy-700' },
}

/** 数値カード。上部に細いアクセントライン、数値は Fraunces。 */
export function StatCard({ label, value, icon, accent = 'navy', unit, sub }: Props) {
  const a = accentMap[accent]
  return (
    <div className="card relative overflow-hidden p-3.5">
      <span className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${a.bar}`} />
      <div className="flex items-center gap-1 text-[11px] font-medium text-ink-faint">
        {icon && <span className="text-xs">{icon}</span>}
        {label}
      </div>
      <div className="mt-1 flex items-baseline gap-0.5">
        <span className={`font-display text-2xl font-semibold leading-none tnum ${a.text}`}>
          {value}
        </span>
        {unit && <span className="text-xs font-medium text-ink-faint">{unit}</span>}
      </div>
      {sub && <div className="mt-1 text-[11px] leading-tight text-ink-faint">{sub}</div>}
    </div>
  )
}
