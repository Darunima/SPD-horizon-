import { Info } from 'lucide-react';
import { animate, motion, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { AI_CAPABILITIES, IMPACT_METRICS } from '../data/spdContent';
import { GlassTiltCard } from './GlassTiltCard';

function AnimatedCounter({
  target,
  suffix,
}: {
  target: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setDisplay(target);
      return;
    }

    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(latest) {
        setDisplay(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [isInView, target]);

  return (
    <span ref={ref} className="font-mono-tabular">
      {display}
      {suffix}
    </span>
  );
}

export function AiAndImpactSection() {
  const [activeAiId, setActiveAiId] = useState(AI_CAPABILITIES[0].id);
  const activeAi =
    AI_CAPABILITIES.find((c) => c.id === activeAiId) ?? AI_CAPABILITIES[0];

  return (
    <section id="ai-solutions" className="relative border-b border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section 9: How AI Powers Our Solutions */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-sky-400">
            How AI Powers Our Solutions
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white text-balance sm:text-4xl">
            Five intelligence layers working quietly behind your operations.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-2.5 lg:col-span-5">
            {AI_CAPABILITIES.map((cap, idx) => {
              const selected = cap.id === activeAiId;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setActiveAiId(cap.id)}
                  className={`flex min-h-[54px] items-center justify-between rounded-xl border px-5 py-3.5 text-left transition-all duration-200 cursor-pointer ${
                    selected
                      ? 'caustic-rim border-sky-400/50 bg-slate-900/90 text-white shadow-[0_8px_24px_rgba(14,165,233,0.16)]'
                      : 'border-white/10 bg-slate-950/40 text-slate-300 hover:border-white/20 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono-tabular text-xs text-sky-400">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-base font-medium">
                      {cap.title}
                    </span>
                  </div>
                  <span
                    className={`text-xs transition-opacity ${
                      selected ? 'text-amber-300 opacity-100' : 'text-slate-500 opacity-70'
                    }`}
                  >
                    {selected ? 'Active' : 'Inspect'}
                  </span>
                </button>
              );
            })}
          </div>

          <GlassTiltCard
            caustic
            className="flex flex-col justify-between rounded-2xl p-7 lg:col-span-7 sm:p-9"
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-sky-400">
                  Capability Blueprint · {activeAi.title}
                </p>
                <h3 className="mt-2.5 font-display text-2xl font-semibold text-white">
                  {activeAi.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {activeAi.summary}
                </p>

                <div className="mt-7 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-slate-400">Inputs Connected</p>
                    <p className="mt-1 text-sm font-medium text-slate-100">
                      {activeAi.inputLabel}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Operational Output</p>
                    <p className="mt-1 text-sm font-medium text-cyan-300">
                      {activeAi.outputLabel}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 space-y-2.5 border-t border-white/10 pt-5">
                {activeAi.sampleRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 rounded-lg bg-white/[0.03] px-4 py-2.5 text-xs sm:text-sm"
                  >
                    <span className="text-slate-400">{row.label}</span>
                    <span className="font-mono-tabular font-medium text-slate-100">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </GlassTiltCard>
        </div>

        {/* Section 10: Impact Metrics with Illustrative Indicators Label */}
        <div className="mt-20">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-wide text-sky-400">
                Illustrative Impact Indicators
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                Designed to move operational efficiency and pipeline speed.
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <Info className="h-4 w-4 shrink-0 text-amber-300" />
              <span>Illustrative indicators only — not guaranteed results</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {IMPACT_METRICS.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="h-full"
              >
                <GlassTiltCard caustic={idx === 1} className="h-full rounded-2xl p-7">
                  <p className="font-display text-4xl font-bold tracking-tight electric-gradient-text sm:text-5xl">
                    <AnimatedCounter target={metric.target} suffix={metric.suffix} />
                  </p>
                  <h4 className="mt-3 font-display text-lg font-semibold text-white">
                    {metric.label}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {metric.detail}
                  </p>
                  <p className="mt-4 border-t border-white/10 pt-3 text-[11px] text-slate-400">
                    Illustrative indicator · Outcomes vary by workflow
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
