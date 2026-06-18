import { useMemo } from 'react'
import type { StudyStore } from '../hooks/useStudyStats'
import { StatCard } from '../components/StatCard'
import { ProgressBar } from '../components/ProgressBar'
import { ProgressRing } from '../components/ProgressRing'
import { SectionTitle } from '../components/SectionTitle'
import { questions } from '../data/questions'
import { checklist } from '../data/checklist'
import { studyPlan } from '../data/studyPlan'
import { checklistRate, computeStats } from '../utils/statsUtils'

interface Props {
  store: StudyStore
}

export function AnalyticsPage({ store }: Props) {
  const { state, resetAll } = store
  const stats = useMemo(() => computeStats(state, questions), [state])
  const chkRate = useMemo(
    () => checklistRate(state.checklist, checklist.length),
    [state.checklist]
  )
  const coverage = Math.round((stats.uniqueAnswered / questions.length) * 100)

  const handleReset = () => {
    if (
      window.confirm('すべての学習記録（進捗・復習・チェック）を消去します。よろしいですか？')
    ) {
      resetAll()
    }
  }

  return (
    <div className="space-y-6">
      {/* ===== サマリー：正答率リング ===== */}
      <section className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-navy-800 to-navy-600 p-6 text-white shadow-card">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-400/25 blur-3xl" />
        <div className="relative flex items-center gap-5">
          <ProgressRing
            value={stats.correctRate}
            centerLabel={`${stats.correctRate}%`}
            caption="正答率"
            gradient="mint"
            size={104}
          />
          <div className="min-w-0 flex-1 space-y-2.5">
            <div>
              <p className="font-display text-[11px] uppercase tracking-eyebrow text-white/55">Total</p>
              <p className="text-sm text-white/85">
                延べ <span className="font-display text-xl font-semibold tnum">{stats.totalAnswered}</span> 問を学習
              </p>
            </div>
            <div>
              <div className="mb-1 flex justify-between text-[11px] text-white/70">
                <span>カバー率</span>
                <span className="tnum">{coverage}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-300 to-brand-500 transition-all duration-700"
                  style={{ width: `${coverage}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 主要指標 */}
      <section className="grid grid-cols-2 gap-3">
        <StatCard label="連続学習日数" value={stats.streak} unit="日" icon="🔥" accent="brand" />
        <StatCard
          label="解いた問題数"
          value={`${stats.uniqueAnswered}/${questions.length}`}
          icon="📚"
          accent="navy"
        />
      </section>

      {/* 分野別正答率 */}
      <section className="card p-5">
        <SectionTitle eyebrow="By Field" title="分野別正答率" />
        <div className="space-y-3.5">
          {stats.byCategory.map((c) => (
            <ProgressBar
              key={c.category}
              value={c.rate}
              label={c.category}
              caption={c.answered === 0 ? '未着手' : `${c.rate}%`}
              color={c.rate >= 70 ? 'mint' : 'brand'}
              size="sm"
            />
          ))}
        </div>
      </section>

      {/* 苦手分野ランキング */}
      <section className="card p-5">
        <SectionTitle eyebrow="Weak Points" title="苦手分野ランキング" />
        {stats.weakTopics.length === 0 ? (
          <p className="py-2 text-center text-xs text-ink-faint">
            苦手の記録はまだありません。
          </p>
        ) : (
          <ol className="space-y-2.5">
            {stats.weakTopics.slice(0, 5).map((t, i) => (
              <li key={t.topic} className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-rose-50 font-display text-sm font-semibold text-rose-500">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">{t.topic}</p>
                  <p className="text-[11px] text-ink-faint">{t.category}</p>
                </div>
                <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-bold text-rose-500 tnum">
                  {t.wrong}回
                </span>
              </li>
            ))}
          </ol>
        )}
      </section>

      {/* 達成系 */}
      <section className="grid grid-cols-2 gap-3">
        <StatCard
          label="7日間プラン完了"
          value={state.completedPlans}
          unit="回"
          icon="🗓️"
          accent="brand"
          sub={`${studyPlan.filter((d) => state.plan[d.day]?.done).length}/7日 完了中`}
        />
        <StatCard label="直前チェック達成" value={chkRate} unit="%" icon="✅" accent="mint" />
      </section>

      {/* 励まし */}
      {stats.weakTopics.length > 0 && stats.reviewCount === 0 && (
        <p className="rounded-3xl bg-gradient-to-br from-mint-50 to-mint-100/50 p-4 text-center text-sm font-medium text-mint-700 ring-1 ring-mint-200">
          🎉 復習リストを克服しました！苦手が確実に減っています。
        </p>
      )}

      {/* リセット */}
      <section className="pt-1">
        <button
          onClick={handleReset}
          className="w-full rounded-2xl border border-rose-200 bg-white/70 py-2.5 text-xs font-semibold text-rose-500 backdrop-blur transition active:scale-[0.98]"
        >
          学習記録をリセット
        </button>
      </section>
    </div>
  )
}
