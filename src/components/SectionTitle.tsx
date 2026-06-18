import type { ReactNode } from 'react'

interface Props {
  eyebrow: string
  title: string
  action?: ReactNode
}

/** 英字アイブロウ＋日本語タイトルのエディトリアルな見出し。 */
export function SectionTitle({ eyebrow, title, action }: Props) {
  return (
    <div className="mb-3 flex items-end justify-between gap-3">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-0.5 text-[15px] font-bold tracking-tight text-ink">{title}</h2>
      </div>
      {action}
    </div>
  )
}
