import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND, WHY_EXISTS } from '../data/spdContent';
import { GlassTiltCard } from './GlassTiltCard';

export function WhyAndAboutSection() {
  return (
    <section id="why-spd" className="relative border-b border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section 3: Why SPD Horizon Exists */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-sky-400">
            Why SPD Horizon Exists
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white text-balance sm:text-4xl">
            Closing the gap between daily effort and accessible intelligence.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {WHY_EXISTS.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <GlassTiltCard caustic={idx === 2} className="h-full rounded-2xl p-7">
                <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
                  <span className="font-mono-tabular text-xs font-medium text-sky-400">
                    {item.number}.
                  </span>
                  <span className="text-xs text-slate-400">Core Pillar</span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </GlassTiltCard>
            </motion.div>
          ))}
        </div>

        {/* Section 4: About Us, Vision & Official Portfolio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12"
        >
          <GlassTiltCard
            caustic
            className="flex flex-col justify-between rounded-2xl p-8 lg:col-span-7 sm:p-10"
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <p className="text-xs font-medium tracking-wide text-sky-400">
                  About SPD Horizon &amp; Company Vision
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white text-balance sm:text-3xl">
                  {BRAND.visionHeadline}
                </h3>
                <p className="mt-4 text-base font-medium text-sky-200/90">
                  {BRAND.visionStatement}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Headquartered in Coimbatore, Tamil Nadu, SPD Horizon is an AI Business Solutions
                  Strategist bridging practical management consulting with applied AI workflows.
                  From ready-to-use business spreadsheets to pilot automation and real-time
                  dashboards, we help growing businesses modernize without expensive in-house
                  technical teams.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400">
                  <span>{BRAND.location}</span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span>Pilot-Validated Delivery</span>
                </div>

                <a
                  href={BRAND.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-sky-400/35 bg-sky-500/15 px-4 py-2 text-xs font-semibold text-sky-100 transition-colors hover:bg-sky-500/25 whitespace-nowrap"
                >
                  <span>Visit Live Portfolio</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </GlassTiltCard>

          {/* Official Brand Logo Showcase Card */}
          <GlassTiltCard className="flex flex-col justify-between rounded-2xl p-6 lg:col-span-5 sm:p-8">
            <div className="flex h-full flex-col justify-between">
              <div className="overflow-hidden rounded-xl bg-white p-6 shadow-inner">
                <img
                  src={BRAND.logoImage}
                  alt="Official SPD HORIZON logo featuring interlocking cobalt blue and silver geometric hexagons"
                  referrerPolicy="no-referrer"
                  className="mx-auto h-44 w-full object-contain sm:h-48"
                />
              </div>
              <div className="mt-6">
                <p className="font-display text-base font-semibold text-white">
                  {BRAND.name}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  The interlocking geometric hexagons embody connected intelligence—aligning
                  strategy, technical execution, and automated workflows into one cohesive growth
                  engine.
                </p>
              </div>
            </div>
          </GlassTiltCard>
        </motion.div>
      </div>
    </section>
  );
}
