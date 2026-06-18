import { useMemo } from 'react'
import type { StudyStore } from '../hooks/useStudyStats'
import { ProgressBar } from '../components/ProgressBar'
import { studyPlan } from '../data/studyPlan'

interface Props {
  store: StudyStore
}

export function PlanPage({ store }: Props) {
  const { state, togglePlanTask, setPlanMemo } = store

  const doneDays = useMemo(
    () => studyPlan.filter((d) => state.plan[d.day]?.done).length,
    [state.plan]
  )
  const overall = Math.round((doneDays / studyPlan.length) * 100)

  return (
    <div className="space-y-5">
      {/* 全体進捗 */}
      <section className="card p-5">
        <div className="mb-2.5 flex items-end justify-between">
          <div>
            <p className="eyebrow">7-Day Plan</p>
            <h2 className="mt-0.5 text-[15px] font-bold text-ink">プランの進捗</h2>
          </div>
          <span className="font-display text-lg font-semibold text-brand-600 tnum">
            {doneDays}/{studyPlan.length}
            <span className="text-xs text-ink-faint"> 日</span>
          </span>
        </div>
        <ProgressBar value={overall} color="mint" />
        {overall === 100 && (
          <p className="mt-3 animate-pop-in rounded-xl bg-mint-50 p-3 text-center text-sm font-bold text-mint-600">
            🏆 7日間プラン完走！自信を持って本番へ。
          </p>
        )}
      </section>

      {/* 各日 */}
      <section className="space-y-3">
        {studyPlan.map((day) => {
          const prog = state.plan[day.day] ?? {
            checkedTasks: [],
            done: false,
            memo: '',
          }
          return (
            <div
              key={day.day}
              className={`rounded-3xl border bg-white/85 p-4 shadow-soft backdrop-blur-sm transition ${
                prog.done ? 'border-mint-300 ring-1 ring-mint-200' : 'border-white/70'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                      prog.done
                        ? 'bg-mint-500 text-white'
                        : 'bg-navy-50 text-navy-600'
                    }`}
                  >
                    {prog.done ? '✓' : day.day}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-navy-800">
                      {day.day}日目：{day.title}
                    </h3>
                    <p className="text-[11px] text-navy-500/70">{day.theme}</p>
                  </div>
                </div>
                <span className="text-[11px] text-navy-400">{day.estimatedMinutes}分</span>
              </div>

              {/* タスク */}
              <ul className="mt-3 space-y-2">
                {day.tasks.map((task, i) => {
                  const checked = prog.checkedTasks.includes(i)
                  return (
                    <li key={i}>
                      <button
                        onClick={() => togglePlanTask(day.day, i, day.tasks.length)}
                        className="flex w-full items-start gap-2.5 text-left"
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md border text-[11px] ${
                            checked
                              ? 'border-mint-500 bg-mint-500 text-white'
                              : 'border-navy-200 bg-white'
                          }`}
                        >
                          {checked ? '✓' : ''}
                        </span>
                        <span
                          className={`text-sm ${
                            checked
                              ? 'text-navy-400 line-through'
                              : 'text-navy-700'
                          }`}
                        >
                          {task}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>

              {/* メモ */}
              <textarea
                value={prog.memo}
                onChange={(e) => setPlanMemo(day.day, e.target.value)}
                placeholder="メモ（気づき・覚えにくい論点など）"
                rows={2}
                className="mt-3 w-full resize-none rounded-xl border border-navy-100 bg-navy-50/40 px-3 py-2 text-xs text-navy-700 outline-none focus:border-brand-300"
              />
            </div>
          )
        })}
      </section>
    </div>
  )
}
