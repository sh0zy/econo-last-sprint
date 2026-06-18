import { useMemo } from 'react'
import type { Page, QuizParams } from '../types'
import type { StudyStore } from '../hooks/useStudyStats'
import { useDaysUntilExam } from '../hooks/useStudyStats'
import { StatCard } from '../components/StatCard'
import { SectionTitle } from '../components/SectionTitle'
import { ProgressRing } from '../components/ProgressRing'
import { questions } from '../data/questions'
import { studyPlan } from '../data/studyPlan'
import { computeStats, pickEncouragement } from '../utils/statsUtils'

interface Props {
  store: StudyStore
  navigate: (p: Page) => void
  startQuiz: (q: QuizParams) => void
}

/** 段階表示のためのラッパ */
function Reveal({ i, children }: { i: number; children: React.ReactNode }) {
  return (
    <div className="reveal" style={{ animationDelay: `${i * 70}ms` }}>
      {children}
    </div>
  )
}

export function HomePage({ store, navigate, startQuiz }: Props) {
  const { state, setExamDate } = store
  const stats = useMemo(() => computeStats(state, questions), [state])
  const days = useDaysUntilExam(state.examDate)

  // 学習カバー率（問題バンクの何割に触れたか）
  const coverage = Math.round((stats.uniqueAnswered / questions.length) * 100)

  const nextPlanDay = useMemo(() => {
    const found = studyPlan.find((d) => !state.plan[d.day]?.done)
    return found ?? studyPlan[studyPlan.length - 1]
  }, [state.plan])

  const encouragement = useMemo(
    () => pickEncouragement(stats.totalAnswered + new Date().getDate()),
    [stats.totalAnswered]
  )

  return (
    <div className="space-y-6">
      {/* ===== ヒーロー：残り日数 × カバー率リング ===== */}
      <Reveal i={0}>
        <section className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-navy-800 via-navy-700 to-brand-700 p-6 text-white shadow-card">
          {/* 背景の光彩 */}
          <div className="pointer-events-none absolute -right-10 -top-12 h-44 w-44 rounded-full bg-brand-400/30 blur-3xl animate-glow-pulse" />
          <div className="pointer-events-none absolute -bottom-16 -left-8 h-40 w-40 rounded-full bg-mint-400/20 blur-3xl" />

          <div className="relative flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="font-display text-[11px] uppercase tracking-eyebrow text-white/60">
                Countdown
              </p>
              {days === null ? (
                <p className="mt-1 text-xl font-bold">日付を設定しよう</p>
              ) : days >= 0 ? (
                <p className="mt-1 flex items-baseline gap-1.5">
                  <span className="text-sm text-white/70">あと</span>
                  <span className="font-display text-6xl font-semibold leading-none tnum">
                    {days}
                  </span>
                  <span className="text-base font-medium text-white/80">日</span>
                </p>
              ) : (
                <p className="mt-1 text-xl font-bold">お疲れさまでした！</p>
              )}
              <p className="mt-2 text-xs leading-relaxed text-white/75">
                試験本番まで。{days !== null && days >= 0 && days <= 7 ? '直前期、頻出論点に集中。' : '今日の一歩を積み重ねよう。'}
              </p>
            </div>

            <ProgressRing
              value={coverage}
              centerLabel={`${coverage}%`}
              caption="カバー率"
              gradient="mint"
              size={96}
            />
          </div>

          {/* 試験日入力 */}
          <label className="relative mt-5 flex items-center gap-2 rounded-2xl bg-white/10 px-3.5 py-2.5 ring-1 ring-white/15 backdrop-blur">
            <span className="text-sm">🗓️</span>
            <span className="text-xs text-white/70">試験日</span>
            <input
              type="date"
              value={state.examDate}
              onChange={(e) => setExamDate(e.target.value)}
              className="ml-auto bg-transparent text-sm font-medium text-white outline-none [color-scheme:dark]"
            />
          </label>

          {/* 励まし */}
          <p className="relative mt-4 flex items-start gap-2 text-sm leading-relaxed text-white/90">
            <span className="mt-0.5">💬</span>
            <span className="font-medium">{encouragement}</span>
          </p>
        </section>
      </Reveal>

      {/* ===== 統計 ===== */}
      <Reveal i={1}>
        <section className="grid grid-cols-3 gap-3">
          <StatCard label="総学習" value={stats.totalAnswered} accent="brand" unit="問" />
          <StatCard label="正答率" value={stats.correctRate} accent="mint" unit="%" />
          <StatCard label="連続" value={stats.streak} accent="navy" unit="日" />
        </section>
      </Reveal>

      {/* ===== 今日の学習メニュー ===== */}
      <Reveal i={2}>
        <section>
          <SectionTitle
            eyebrow="Today"
            title="今日の学習メニュー"
            action={
              <button
                onClick={() => navigate('plan')}
                className="text-xs font-semibold text-brand-600"
              >
                7日プラン →
              </button>
            }
          />
          <div className="card overflow-hidden p-5">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-bold text-brand-600">
                DAY {nextPlanDay.day}
              </span>
              <span className="text-[11px] font-medium text-ink-faint">
                目安 {nextPlanDay.estimatedMinutes}分
              </span>
            </div>
            <h3 className="mt-2.5 text-lg font-bold text-ink">{nextPlanDay.title}</h3>
            <p className="mt-0.5 text-xs text-ink-soft">{nextPlanDay.theme}</p>
            <ul className="mt-3 space-y-1.5">
              {nextPlanDay.tasks.map((t, i) => (
                <li key={i} className="flex items-start gap-2 text-[13px] text-ink-soft">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-mint-400" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

      {/* ===== 苦手分野トップ3 ===== */}
      <Reveal i={3}>
        <section>
          <SectionTitle eyebrow="Weak Points" title="苦手分野トップ3" />
          <div className="card p-5">
            {stats.weakTopics.length === 0 ? (
              <p className="py-3 text-center text-xs text-ink-faint">
                まだ苦手は記録されていません。<br />10問解いて現在地を確認しましょう。
              </p>
            ) : (
              <ul className="space-y-3">
                {stats.weakTopics.slice(0, 3).map((t, i) => (
                  <li key={t.topic} className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-rose-50 font-display text-sm font-semibold text-rose-500">
                      {i + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-ink">{t.topic}</p>
                      <p className="text-[11px] text-ink-faint">{t.category}</p>
                    </div>
                    <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-bold text-rose-500">
                      {t.wrong}回
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </Reveal>

      {/* ===== 今日やるべき復習 ===== */}
      {stats.reviewCount > 0 && (
        <Reveal i={4}>
          <button
            onClick={() => navigate('review')}
            className="group flex w-full items-center gap-3 overflow-hidden rounded-3xl border border-amber-200/70 bg-gradient-to-r from-amber-50 to-rose-50/60 p-4 text-left shadow-soft transition active:scale-[0.99]"
          >
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-white text-xl shadow-soft">
              🔁
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-amber-700">今日やるべき復習</p>
              <p className="mt-0.5 text-xs text-amber-600/80">
                間違えた {stats.reviewCount} 問が点数に変わります
              </p>
            </div>
            <span className="text-amber-500 transition-transform group-active:translate-x-1">→</span>
          </button>
        </Reveal>
      )}

      {/* ===== メインCTA ===== */}
      <Reveal i={5}>
        <section className="space-y-3">
          <button
            onClick={() => startQuiz({ mode: 'random', limit: 10 })}
            className="group relative w-full overflow-hidden rounded-3xl bg-brand-500 py-4 text-base font-bold text-white shadow-lift transition active:scale-[0.98]"
          >
            <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-white/20 blur-md transition-transform duration-700 group-hover:translate-x-[260%]" />
            <span className="relative">⚡ すぐに10問解く</span>
          </button>
          <button
            onClick={() => navigate('checklist')}
            className="w-full rounded-3xl border-2 border-navy-700/90 bg-white/70 py-4 text-base font-bold text-navy-800 backdrop-blur transition active:scale-[0.98]"
          >
            ✅ 直前チェックを始める
          </button>
        </section>
      </Reveal>
    </div>
  )
}
