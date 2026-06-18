import { useState } from 'react'
import type { DiagramType, Formula } from '../types'

/** SVG簡易図解。画像ファイルに依存せずグラフのイメージを示す。 */
function Diagram({ type }: { type: DiagramType }) {
  const axis = (
    <>
      <line x1="30" y1="10" x2="30" y2="130" stroke="#94a3b8" strokeWidth="1.5" />
      <line x1="30" y1="130" x2="190" y2="130" stroke="#94a3b8" strokeWidth="1.5" />
    </>
  )
  const common = 'h-40 w-full'

  switch (type) {
    case 'supply-demand':
      return (
        <svg viewBox="0 0 200 150" className={common}>
          {axis}
          <line x1="40" y1="30" x2="180" y2="120" stroke="#2f7be0" strokeWidth="2.5" />
          <line x1="40" y1="120" x2="180" y2="30" stroke="#1fb98a" strokeWidth="2.5" />
          <circle cx="110" cy="75" r="3.5" fill="#152844" />
          <text x="182" y="120" fontSize="9" fill="#2f7be0">D</text>
          <text x="182" y="34" fontSize="9" fill="#1fb98a">S</text>
          <text x="14" y="20" fontSize="9" fill="#64748b">P</text>
          <text x="184" y="142" fontSize="9" fill="#64748b">Q</text>
        </svg>
      )
    case 'surplus':
      return (
        <svg viewBox="0 0 200 150" className={common}>
          {axis}
          <polygon points="30,40 110,75 30,75" fill="#bfdbfe" opacity="0.7" />
          <polygon points="30,110 110,75 30,75" fill="#bbf7d8" opacity="0.7" />
          <line x1="40" y1="30" x2="180" y2="120" stroke="#2f7be0" strokeWidth="2.5" />
          <line x1="30" y1="110" x2="180" y2="40" stroke="#1fb98a" strokeWidth="2.5" />
          <line x1="30" y1="75" x2="110" y2="75" strokeDasharray="3 3" stroke="#64748b" />
          <text x="55" y="62" fontSize="8" fill="#1f63c2">CS</text>
          <text x="50" y="95" fontSize="8" fill="#159170">PS</text>
        </svg>
      )
    case 'tax':
      return (
        <svg viewBox="0 0 200 150" className={common}>
          {axis}
          <line x1="40" y1="30" x2="180" y2="120" stroke="#2f7be0" strokeWidth="2.5" />
          <line x1="40" y1="110" x2="180" y2="30" stroke="#1fb98a" strokeWidth="2" />
          <line x1="40" y1="90" x2="180" y2="10" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 3" />
          <text x="150" y="20" fontSize="8" fill="#f59e0b">S+税</text>
          <text x="150" y="44" fontSize="8" fill="#1fb98a">S</text>
        </svg>
      )
    case 'monopoly':
      return (
        <svg viewBox="0 0 200 150" className={common}>
          {axis}
          <line x1="35" y1="30" x2="180" y2="120" stroke="#2f7be0" strokeWidth="2.5" />
          <line x1="35" y1="30" x2="120" y2="120" stroke="#a855f7" strokeWidth="2" />
          <line x1="40" y1="80" x2="180" y2="80" stroke="#1fb98a" strokeWidth="2" />
          <text x="182" y="120" fontSize="8" fill="#2f7be0">D</text>
          <text x="120" y="130" fontSize="8" fill="#a855f7">MR</text>
          <text x="182" y="80" fontSize="8" fill="#1fb98a">MC</text>
        </svg>
      )
    case 'cost-curve':
      return (
        <svg viewBox="0 0 200 150" className={common}>
          {axis}
          <path d="M40,120 Q90,40 170,30" fill="none" stroke="#1fb98a" strokeWidth="2.5" />
          <path d="M40,100 Q100,110 170,30" fill="none" stroke="#2f7be0" strokeWidth="2" />
          <text x="172" y="34" fontSize="8" fill="#1fb98a">MC</text>
          <text x="150" y="78" fontSize="8" fill="#2f7be0">AC</text>
        </svg>
      )
    case 'is-lm':
      return (
        <svg viewBox="0 0 200 150" className={common}>
          {axis}
          <line x1="40" y1="30" x2="180" y2="120" stroke="#2f7be0" strokeWidth="2.5" />
          <line x1="40" y1="120" x2="180" y2="30" stroke="#1fb98a" strokeWidth="2.5" />
          <circle cx="110" cy="75" r="3.5" fill="#152844" />
          <text x="182" y="120" fontSize="9" fill="#2f7be0">IS</text>
          <text x="182" y="34" fontSize="9" fill="#1fb98a">LM</text>
          <text x="10" y="20" fontSize="8" fill="#64748b">利子率</text>
          <text x="178" y="144" fontSize="9" fill="#64748b">Y</text>
        </svg>
      )
    case 'ad-as':
      return (
        <svg viewBox="0 0 200 150" className={common}>
          {axis}
          <line x1="40" y1="30" x2="180" y2="120" stroke="#2f7be0" strokeWidth="2.5" />
          <line x1="40" y1="120" x2="180" y2="30" stroke="#1fb98a" strokeWidth="2.5" />
          <text x="182" y="120" fontSize="9" fill="#2f7be0">AD</text>
          <text x="182" y="34" fontSize="9" fill="#1fb98a">AS</text>
          <text x="12" y="20" fontSize="8" fill="#64748b">物価</text>
          <text x="170" y="144" fontSize="8" fill="#64748b">実質GDP</text>
        </svg>
      )
    case 'phillips':
      return (
        <svg viewBox="0 0 200 150" className={common}>
          {axis}
          <path d="M45,35 Q70,110 175,122" fill="none" stroke="#2f7be0" strokeWidth="2.5" />
          <line x1="105" y1="20" x2="105" y2="130" stroke="#a855f7" strokeWidth="2" strokeDasharray="4 3" />
          <text x="10" y="20" fontSize="7.5" fill="#64748b">物価上昇率</text>
          <text x="150" y="144" fontSize="8" fill="#64748b">失業率</text>
          <text x="108" y="28" fontSize="7.5" fill="#a855f7">長期</text>
        </svg>
      )
    case 'consumption':
      return (
        <svg viewBox="0 0 200 150" className={common}>
          {axis}
          <line x1="30" y1="130" x2="180" y2="130" stroke="#94a3b8" />
          <line x1="30" y1="100" x2="180" y2="40" stroke="#2f7be0" strokeWidth="2.5" />
          <line x1="30" y1="130" x2="180" y2="30" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="182" y="44" fontSize="8" fill="#2f7be0">C</text>
          <text x="34" y="98" fontSize="8" fill="#64748b">C₀</text>
          <text x="12" y="20" fontSize="8" fill="#64748b">消費</text>
          <text x="178" y="144" fontSize="9" fill="#64748b">Y</text>
        </svg>
      )
    case 'multiplier':
      return (
        <svg viewBox="0 0 200 150" className={common}>
          <text x="100" y="55" fontSize="15" fill="#152844" textAnchor="middle" fontWeight="bold">
            1 / (1 − c)
          </text>
          <line x1="40" y1="75" x2="160" y2="75" stroke="#94a3b8" />
          <text x="100" y="110" fontSize="11" fill="#1f63c2" textAnchor="middle">
            c = 限界消費性向
          </text>
          <text x="100" y="132" fontSize="9" fill="#64748b" textAnchor="middle">
            ΔY = 乗数 × ΔG
          </text>
        </svg>
      )
    case 'credit-creation':
      return (
        <svg viewBox="0 0 200 150" className={common}>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect
                x={30}
                y={20 + i * 38}
                width={140 - i * 35}
                height={24}
                rx={4}
                fill={i === 0 ? '#2f7be0' : '#bfdbfe'}
              />
              <text x={36} y={36 + i * 38} fontSize="9" fill={i === 0 ? '#fff' : '#1f63c2'}>
                {i === 0 ? '本源的預金' : `貸出${i}`}
              </text>
            </g>
          ))}
          <text x="100" y="140" fontSize="9" fill="#64748b" textAnchor="middle">
            総額 = 預金 ÷ 準備率
          </text>
        </svg>
      )
    case 'gdp':
      return (
        <svg viewBox="0 0 200 150" className={common}>
          <text x="100" y="40" fontSize="12" fill="#152844" textAnchor="middle" fontWeight="bold">
            Y = C + I + G + (X − M)
          </text>
          <line x1="30" y1="60" x2="170" y2="60" stroke="#e2e8f0" />
          <text x="100" y="86" fontSize="10" fill="#1f63c2" textAnchor="middle">
            生産 = 分配 = 支出
          </text>
          <text x="100" y="110" fontSize="9" fill="#64748b" textAnchor="middle">
            （三面等価の原則）
          </text>
        </svg>
      )
    case 'elasticity':
      return (
        <svg viewBox="0 0 200 150" className={common}>
          <text x="100" y="48" fontSize="11" fill="#152844" textAnchor="middle" fontWeight="bold">
            |ΔQ% ÷ ΔP%|
          </text>
          <text x="100" y="80" fontSize="9" fill="#1f63c2" textAnchor="middle">
            &gt;1 弾力的 / &lt;1 非弾力的
          </text>
          <text x="100" y="104" fontSize="9" fill="#64748b" textAnchor="middle">
            弾力的→値下げで売上↑
          </text>
        </svg>
      )
    default:
      return null
  }
}

interface Props {
  formula: Formula
}

/** グラフ・公式まとめカード。タップで詳細を展開する。 */
export function FormulaCard({ formula }: Props) {
  const [open, setOpen] = useState(false)
  return (
    <div className="card overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-2 px-4 pt-4 text-left"
      >
        <div>
          <span className="inline-block rounded-full bg-navy-50 px-2 py-0.5 text-[10px] font-semibold text-ink-soft">
            {formula.category}
          </span>
          <h3 className="mt-1.5 text-base font-bold text-ink">{formula.title}</h3>
        </div>
        <span
          className={`flex h-7 w-7 items-center justify-center rounded-full bg-navy-50 text-xs text-ink-faint transition-transform ${open ? 'rotate-180' : ''}`}
        >
          ▼
        </span>
      </button>

      <p className="px-4 pt-2 text-xs leading-relaxed text-ink-soft">{formula.summary}</p>

      <div className="mx-4 mt-3 rounded-2xl bg-gradient-to-br from-navy-50/80 to-brand-50/40 p-2 ring-1 ring-white/60">
        <Diagram type={formula.diagram} />
      </div>

      {open && (
        <div className="animate-fade-up space-y-3 px-4 pb-4 pt-3 text-xs">
          <Section title="覚えるポイント" color="text-brand-600">
            <ul className="list-disc space-y-1 pl-4 text-navy-700">
              {formula.keyPoints.map((k, i) => (
                <li key={i}>{k}</li>
              ))}
            </ul>
          </Section>
          <Section title="試験で聞かれやすいこと" color="text-mint-600">
            <ul className="list-disc space-y-1 pl-4 text-navy-700">
              {formula.examPoints.map((k, i) => (
                <li key={i}>{k}</li>
              ))}
            </ul>
          </Section>
          <div className="rounded-xl bg-rose-50 p-3">
            <p className="font-semibold text-rose-600">⚠️ よくある引っかけ</p>
            <p className="mt-1 text-navy-700">{formula.trap}</p>
          </div>
        </div>
      )}

      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="mt-3 w-full border-t border-navy-50 py-2.5 text-[11px] font-semibold text-brand-600"
        >
          詳しく見る ＋
        </button>
      )}
    </div>
  )
}

function Section({
  title,
  color,
  children,
}: {
  title: string
  color: string
  children: React.ReactNode
}) {
  return (
    <div>
      <p className={`mb-1 font-semibold ${color}`}>{title}</p>
      {children}
    </div>
  )
}
