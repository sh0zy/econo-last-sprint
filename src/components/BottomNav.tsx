import type { Page } from '../types'

interface NavItem {
  page: Page
  label: string
}

const items: NavItem[] = [
  { page: 'home', label: 'ホーム' },
  { page: 'study', label: '学習' },
  { page: 'review', label: '復習' },
  { page: 'formula', label: '公式' },
  { page: 'analytics', label: '分析' },
]

/** ストロークベースの自作ラインアイコン（画像非依存・currentColor） */
function NavIcon({ page, active }: { page: Page; active: boolean }) {
  const sw = active ? 2.1 : 1.7
  const common = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: sw,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
  switch (page) {
    case 'home':
      return (
        <svg {...common}>
          <path d="M4 11.5 12 4l8 7.5" />
          <path d="M6 10v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9" />
          {active && <path d="M10 20v-5h4v5" />}
        </svg>
      )
    case 'study':
      return (
        <svg {...common}>
          <path d="M12 6.5C10.5 5 8 4.6 4.5 5.2V18c3.5-.6 6 0 7.5 1.5 1.5-1.5 4-2.1 7.5-1.5V5.2C16 4.6 13.5 5 12 6.5Z" />
          <path d="M12 6.5v13" />
        </svg>
      )
    case 'review':
      return (
        <svg {...common}>
          <path d="M20 11.5A8 8 0 1 1 17.7 6" />
          <path d="M20 4v3.5h-3.5" />
        </svg>
      )
    case 'formula':
      return (
        <svg {...common}>
          <path d="M5 19V5" />
          <path d="M5 19h14" />
          <path d="M7 15c3-9 6 4 10-6" />
        </svg>
      )
    case 'analytics':
      return (
        <svg {...common}>
          <path d="M5 19V5" />
          <path d="M5 19h14" />
          <rect x="8" y="11" width="2.6" height="5" rx="0.6" />
          <rect x="13.4" y="7.5" width="2.6" height="8.5" rx="0.6" />
        </svg>
      )
    default:
      return null
  }
}

interface Props {
  current: Page
  onNavigate: (page: Page) => void
}

/** フローティング・グラスのボトムタブ。 */
export function BottomNav({ current, onNavigate }: Props) {
  const activeTab: Page =
    current === 'quiz'
      ? 'study'
      : current === 'plan' || current === 'checklist'
        ? 'home'
        : current

  return (
    <nav className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center pb-[calc(env(safe-area-inset-bottom)+0.6rem)]">
      <ul className="pointer-events-auto flex w-[calc(100%-1.75rem)] max-w-md items-stretch justify-around gap-1 rounded-[1.6rem] border border-white/70 bg-white/80 p-1.5 shadow-card backdrop-blur-xl">
        {items.map((item) => {
          const active = activeTab === item.page
          return (
            <li key={item.page} className="flex-1">
              <button
                onClick={() => onNavigate(item.page)}
                aria-current={active ? 'page' : undefined}
                className={`group relative flex w-full flex-col items-center gap-1 rounded-2xl py-2 transition-all duration-300 ${
                  active ? 'bg-brand-50 text-brand-600' : 'text-ink-faint hover:text-ink-soft'
                }`}
              >
                <span
                  className={`transition-transform duration-300 ${
                    active ? '-translate-y-0.5' : 'group-active:scale-90'
                  }`}
                >
                  <NavIcon page={item.page} active={active} />
                </span>
                <span
                  className={`text-[10px] leading-none transition-all ${
                    active ? 'font-bold' : 'font-medium'
                  }`}
                >
                  {item.label}
                </span>
                {active && (
                  <span className="absolute -top-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-brand-500" />
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
