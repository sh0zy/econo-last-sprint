interface Props {
  /** 0-100 */
  value: number
  label?: string
  /** 右肩に表示する補足（例: 18/30） */
  caption?: string
  color?: 'brand' | 'mint' | 'navy'
  size?: 'sm' | 'md'
}

const colorMap = {
  brand: 'from-brand-400 to-brand-600',
  mint: 'from-mint-400 to-mint-600',
  navy: 'from-navy-500 to-navy-700',
}

/** グラデーション付きCSSバーグラフ。 */
export function ProgressBar({
  value,
  label,
  caption,
  color = 'brand',
  size = 'md',
}: Props) {
  const clamped = Math.max(0, Math.min(100, value))
  return (
    <div>
      {(label || caption) && (
        <div className="mb-1.5 flex items-baseline justify-between text-xs">
          {label && <span className="font-semibold text-ink-soft">{label}</span>}
          {caption && <span className="font-medium text-ink-faint tnum">{caption}</span>}
        </div>
      )}
      <div
        className={`w-full overflow-hidden rounded-full bg-navy-100/70 ${
          size === 'sm' ? 'h-2' : 'h-2.5'
        }`}
      >
        <div
          className={`h-full rounded-full bg-gradient-to-r ${colorMap[color]} transition-all duration-700 ease-out`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  )
}
