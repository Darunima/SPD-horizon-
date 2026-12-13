import { ArrowRight, Check, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { CORE_SERVICES, WORKFLOW_STAGES } from '../data/spdContent';
import { GlassTiltCard } from './GlassTiltCard';

export function ServicesAndWorkflowSection({
  onSelectServiceForQuote,
}: {
  onSelectServiceForQuote: (serviceTitle: string) => void;
}) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(CORE_SERVICES[0].id);
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);

  const selectedService =
    CORE_SERVICES.find((s) => s.id === selectedServiceId) ?? CORE_SERVICES[0];
  const activeStage = WORKFLOW_STAGES[activeStageIdx];

  return (
    <section id="services" className="relative border-b border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section 5: All Seven Core Services */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-sky-400">
              Our Seven Core Services
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white text-balance sm:text-4xl">
              End-to-end capabilities engineered around measurable business outcomes.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate-400">
            Select any practice below to inspect deliverables and applied AI integration.
          </p>
        </div>

        {/* Asymmetric Bento Grid for 7 Services */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {CORE_SERVICES.map((service, index) => {
            const isSelected = service.id === selectedServiceId;
            const colSpan =
              service.span === 'wide' ? 'lg:col-span-2' : 'lg:col-span-1';

            return (
              <motion.button
                key={service.id}
                type="button"
                onClick={() => setSelectedServiceId(service.id)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className={`glass-surface glass-surface-hover group flex flex-col justify-between rounded-2xl p-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${colSpan} ${
                  isSelected
                    ? 'caustic-rim border-sky-400/50 bg-slate-900/90'
                    : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tabular text-xs font-medium text-sky-400">
                      {service.number}.
                    </span>
                    <ChevronRight
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isSelected
                          ? 'translate-x-0.5 text-amber-300'
                          : 'text-slate-500 group-hover:translate-x-0.5 group-hover:text-slate-300'
                      }`}
                    />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {service.shortDesc}
                  </p>
                </div>

                <p className="mt-5 border-t border-white/10 pt-3.5 text-xs text-slate-400">
                  AI Focus · <span className="text-slate-200">{service.aiAngle}</span>
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* Active Service Inspector Strip */}
        <GlassTiltCard caustic className="mt-6 rounded-2xl p-6 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono-tabular text-xs text-sky-400">
                Service {selectedService.number} · Practice Breakdown
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                {selectedService.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {selectedService.shortDesc}
              </p>
            </div>

            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-slate-400">Core Deliverables</p>
              <ul className="mt-3 space-y-2.5">
                {selectedService.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex lg:col-span-2 lg:justify-end">
              <button
                type="button"
                onClick={() => onSelectServiceForQuote(selectedService.title)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600/80 to-cyan-500/80 px-4 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:brightness-110 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Inquire Scope</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </GlassTiltCard>

        {/* Section 6: How We Work — Five-Stage Process with Animated Wave Conduit */}
        <div id="process" className="mt-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-sky-400">
              How We Work · Five-Stage Process
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white text-balance sm:text-4xl">
              Understand → Identify → Design → Implement → Monitor
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              From discovery to continuous improvement — a proven methodology for every engagement.
            </p>
          </div>

          {/* Animated Wave Conduit SVG (Desktop) inspired by Page 4 of Portfolio */}
          <div className="relative mt-10">
            <svg
              aria-hidden="true"
              viewBox="0 0 1120 110"
              fill="none"
              className="pointer-events-none hidden w-full lg:block"
            >
              <defs>
                <linearGradient id="waveFlowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#1D4ED8" />
                  <stop offset="50%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#FDE047" />
                </linearGradient>
              </defs>
              <path
                d="M 20 55 C 75 5, 175 5, 224 55 C 273 105, 373 105, 448 55 C 523 5, 610 5, 672 55 C 734 105, 834 105, 896 55 C 958 5, 1050 5, 1100 55"
                stroke="rgba(56, 189, 248, 0.16)"
                strokeWidth="2.5"
              />
              <motion.path
                d="M 20 55 C 75 5, 175 5, 224 55 C 273 105, 373 105, 448 55 C 523 5, 610 5, 672 55 C 734 105, 834 105, 896 55 C 958 5, 1050 5, 1100 55"
                stroke="url(#waveFlowGrad)"
                strokeWidth="2.5"
                strokeDasharray="16 14"
                initial={{ strokeDashoffset: 0 }}
                animate={{ strokeDashoffset: -120 }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
              />
            </svg>

            <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {WORKFLOW_STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIdx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    className={`glass-surface glass-surface-hover flex flex-col justify-between rounded-2xl p-5 text-left cursor-pointer transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                      isActive
                        ? 'caustic-rim border-cyan-400/55 bg-slate-900/90'
                        : 'opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tabular text-xs font-semibold text-sky-400">
                          Stage {stage.step}
                        </span>
                        <span className="text-[11px] text-slate-400">{stage.duration}</span>
                      </div>
                      <h3 className="mt-3 font-display text-lg font-semibold text-white">
                        {stage.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        {stage.summary}
                      </p>
                    </div>
                    <div className="mt-4 h-0.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-amber-300 transition-all duration-300 ${
                          isActive ? 'w-full' : 'w-0'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Outcome Readout */}
          <div className="glass-surface mt-5 flex flex-col justify-between gap-4 rounded-2xl px-6 py-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono-tabular text-xs text-cyan-300">
                Stage {activeStage.step} · {activeStage.title} ({activeStage.duration})
              </p>
              <p className="mt-1 text-sm font-medium text-white">
                Key Deliverable:{' '}
                <span className="text-slate-300 font-normal">{activeStage.outcome}</span>
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setActiveStageIdx((prev) =>
                    prev === 0 ? WORKFLOW_STAGES.length - 1 : prev - 1
                  )
                }
                className="min-h-[40px] rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10 cursor-pointer whitespace-nowrap"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveStageIdx((prev) => (prev + 1) % WORKFLOW_STAGES.length)
                }
                className="min-h-[40px] rounded-lg border border-sky-400/30 bg-sky-500/15 px-3 py-1.5 text-xs font-medium text-sky-200 hover:bg-sky-500/25 cursor-pointer whitespace-nowrap"
              >
                Next Stage
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
