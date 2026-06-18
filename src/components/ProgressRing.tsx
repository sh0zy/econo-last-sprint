interface Props {
  /** 0-100 */
  value: number
  size?: number
  stroke?: number
  /** 中央の大きな表示 */
  centerLabel: string
  /** 中央下の小さな説明 */
  caption?: string
  gradient?: 'brand' | 'mint' | 'sunset'
}

const gradients: Record<string, [string, string]> = {
  brand: ['#5b97f6', '#1f63c2'],
  mint: ['#34d3a3', '#0d8e6b'],
  sunset: ['#f6b24b', '#ef6f6f'],
}

/** SVGの円形プログレス。ダッシュオフセットでアニメーションする。 */
export function ProgressRing({
  value,
  size = 92,
  stroke = 9,
  centerLabel,
  caption,
  gradient = 'brand',
}: Props) {
  const clamped = Math.max(0, Math.min(100, value))
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const offset = c - (clamped / 100) * c
  const [from, to] = gradients[gradient]
  const id = `ring-${gradient}`

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={from} />
            <stop offset="100%" stopColor={to} />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.9s cubic-bezier(0.2,0.7,0.2,1)' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-xl font-semibold leading-none tnum">{centerLabel}</span>
        {caption && <span className="mt-1 text-[10px] font-medium opacity-70">{caption}</span>}
      </div>
    </div>
  )
}
