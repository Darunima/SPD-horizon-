import { ArrowUpRight, CheckCircle2, MapPin } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { BUSINESS_SCENARIOS, INDUSTRIES } from '../data/spdContent';
import { GlassTiltCard } from './GlassTiltCard';

export function ScenariosAndIndustriesSection({
  onRequestScenarioConsult,
}: {
  onRequestScenarioConsult: (scenarioLabel: string) => void;
}) {
  const [activeId, setActiveId] = useState(BUSINESS_SCENARIOS[0].id);
  const activeScenario =
    BUSINESS_SCENARIOS.find((s) => s.id === activeId) ?? BUSINESS_SCENARIOS[0];

  return (
    <section id="scenarios" className="relative border-b border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section 7: Real-World Business Scenarios */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-sky-400">
              Real-World Business Scenarios
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white text-balance sm:text-4xl">
              Practical intelligence tailored to regional industry realities.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Business scenarios by city and sector"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/70 p-1.5"
          >
            {BUSINESS_SCENARIOS.map((item) => {
              const selected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(item.id)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-sm'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.sector} · {item.city}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeScenario.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10"
          >
            <GlassTiltCard caustic className="rounded-2xl p-7 sm:p-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-2 text-xs font-medium text-sky-300">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>{activeScenario.city}</span>
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                    <span>{activeScenario.sector}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold text-white text-balance sm:text-3xl">
                    {activeScenario.headline}
                  </h3>

                  <p className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs font-medium text-amber-200/95 sm:text-sm">
                    {activeScenario.flow}
                  </p>

                  <div className="mt-6 space-y-5 border-t border-white/10 pt-6">
                    <div>
                      <p className="text-xs font-medium text-slate-400">Operational Challenge</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {activeScenario.challenge}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-sky-400">SPD Horizon Solution</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                        {activeScenario.solution}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between border-t border-white/10 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:border-white/10 lg:pt-0 lg:pl-8">
                  <div>
                    <p className="text-xs font-medium text-slate-400">Deployed System Modules</p>
                    <ul className="mt-4 space-y-3">
                      {activeScenario.modules.map((mod) => (
                        <li key={mod} className="flex items-start gap-2.5 text-sm text-slate-200">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                          <span>{mod}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-400">
                      {activeScenario.illustrativeImpact}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onRequestScenarioConsult(`${activeScenario.sector} (${activeScenario.city})`)
                    }
                    className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-sky-400/35 bg-sky-500/15 px-5 py-2.5 text-xs font-semibold text-sky-100 transition-colors duration-200 hover:bg-sky-500/25 whitespace-nowrap cursor-pointer"
                  >
                    <span>Discuss a {activeScenario.sector} Pilot</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </button>
                </div>
              </div>
            </GlassTiltCard>
          </motion.div>
        </AnimatePresence>

        {/* Section 8: Industries We Serve — Exact 8 Industries from Portfolio */}
        <div className="mt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-wide text-sky-400">
                Industries We Serve
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                Eight core industries transformed with practical AI.
              </h3>
            </div>
            <p className="text-xs text-slate-400">
              Tailored workflows across every operational scale
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((industry, idx) => (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="h-full"
              >
                <GlassTiltCard className="h-full rounded-xl p-5">
                  <p className="font-mono-tabular text-xs text-sky-400">
                    {String(idx + 1).padStart(2, '0')}.
                  </p>
                  <h4 className="mt-2.5 font-display text-base font-semibold text-white">
                    {industry.name}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {industry.focus}
                  </p>
                </GlassTiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
