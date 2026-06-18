import { useState } from 'react'
import { BottomNav } from './components/BottomNav'
import { useStudyStats } from './hooks/useStudyStats'
import type { Page, QuizParams, Route } from './types'
import { HomePage } from './pages/HomePage'
import { StudyPage } from './pages/StudyPage'
import { QuizPage } from './pages/QuizPage'
import { ReviewPage } from './pages/ReviewPage'
import { FormulaPage } from './pages/FormulaPage'
import { PlanPage } from './pages/PlanPage'
import { ChecklistPage } from './pages/ChecklistPage'
import { AnalyticsPage } from './pages/AnalyticsPage'

const pageTitles: Record<Page, string> = {
  home: 'Econo Last Sprint',
  study: '分野別学習',
  quiz: '演習',
  review: '苦手復習',
  formula: 'グラフ・公式まとめ',
  plan: '直前7日間プラン',
  checklist: '本番前チェックリスト',
  analytics: '学習分析',
}

export default function App() {
  const store = useStudyStats()
  const [route, setRoute] = useState<Route>({ page: 'home' })

  const navigate = (page: Page) => setRoute({ page })
  const startQuiz = (quiz: QuizParams) => setRoute({ page: 'quiz', quiz })

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <HomePage store={store} navigate={navigate} startQuiz={startQuiz} />
      case 'study':
        return <StudyPage store={store} startQuiz={startQuiz} />
      case 'quiz':
        return (
          <QuizPage
            store={store}
            params={route.quiz!}
            onExit={() => navigate('study')}
          />
        )
      case 'review':
        return <ReviewPage store={store} startQuiz={startQuiz} />
      case 'formula':
        return <FormulaPage />
      case 'plan':
        return <PlanPage store={store} />
      case 'checklist':
        return <ChecklistPage store={store} />
      case 'analytics':
        return <AnalyticsPage store={store} />
      default:
        return null
    }
  }

  const showBack = route.page === 'quiz' || route.page === 'plan' || route.page === 'checklist'

  return (
    <div className="relative mx-auto flex min-h-screen max-w-md flex-col">
      {/* ヘッダー */}
      <header className="sticky top-0 z-20 border-b border-white/60 bg-white/65 px-5 pb-3 pt-[calc(env(safe-area-inset-top)+0.85rem)] backdrop-blur-xl">
        <div className="flex items-center gap-2">
          {showBack && (
            <button
              onClick={() => navigate(route.page === 'quiz' ? 'study' : 'home')}
              className="-ml-2 flex items-center gap-1 rounded-full px-2.5 py-1 text-sm font-medium text-brand-600 transition active:scale-95"
            >
              <span className="text-base leading-none">‹</span> 戻る
            </button>
          )}
          {route.page === 'home' ? (
            <div className="flex items-baseline gap-2">
              <h1 className="font-display text-lg font-semibold tracking-tight text-ink">
                Econo
                <span className="text-brand-500"> Last Sprint</span>
              </h1>
              <span className="hidden text-[10px] font-medium uppercase tracking-eyebrow text-ink-faint min-[380px]:inline">
                経済 直前対策
              </span>
            </div>
          ) : (
            <h1 className="text-[15px] font-bold tracking-tight text-ink">
              {pageTitles[route.page]}
            </h1>
          )}
        </div>
      </header>

      {/* コンテンツ */}
      <main className="above-grain flex-1 px-5 pb-36 pt-5">{renderPage()}</main>

      {/* 下部ナビ */}
      <BottomNav current={route.page} onNavigate={navigate} />
    </div>
  )
}
