import { ArrowRight, Check, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { PRICING_CATEGORIES, WHY_CHOOSE_US } from '../data/spdContent';
import { GlassTiltCard } from './GlassTiltCard';

export function PricingAndWhyUsSection({
  onSelectPricingCategory,
}: {
  onSelectPricingCategory: (category: string) => void;
}) {
  return (
    <section id="pricing" className="relative border-b border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section 11: Transparent Pricing — Exact 5 Categories from PDF */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-sky-400">
              Affordable Pricing &amp; Trust-Building
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white text-balance sm:text-4xl">
              Clear, introductory investment ranges built for every business size.
            </h2>
          </div>
          <div className="flex items-start gap-2 text-xs text-slate-300 md:max-w-xs">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
            <span>
              Indicative introductory prices. Final quotations depend on project requirements.
            </span>
          </div>
        </div>

        {/* All 5 Pricing Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRICING_CATEGORIES.map((tier, idx) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className={`h-full ${idx === 3 ? 'lg:col-span-2' : ''}`}
            >
              <GlassTiltCard
                caustic={idx === 3}
                className="flex h-full flex-col justify-between rounded-2xl p-7"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-mono-tabular text-xs text-sky-400">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span className="text-xs text-slate-400">{tier.cadence}</span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold text-white">
                      {tier.category}
                    </h3>

                    <p className="mt-4 font-mono-tabular text-3xl font-bold tracking-tight electric-gradient-text">
                      {tier.range}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {tier.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                      {tier.includes.map((inc) => (
                        <li
                          key={inc}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPricingCategory(tier.category)}
                    className="mt-7 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:border-sky-400/50 hover:bg-sky-500/15 whitespace-nowrap cursor-pointer"
                  >
                    <span>Select {tier.category}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </button>
                </div>
              </GlassTiltCard>
            </motion.div>
          ))}
        </div>

        {/* Section 12: Why Choose Us */}
        <div className="mt-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-sky-400">
              Why Choose SPD Horizon
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white text-balance sm:text-3xl">
              Scale without expensive in-house technical teams.
            </h3>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_CHOOSE_US.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="h-full"
              >
                <GlassTiltCard className="h-full rounded-2xl p-6">
                  <span className="font-mono-tabular text-xs font-medium text-sky-400">
                    {item.number}.
                  </span>
                  <h4 className="mt-3 font-display text-base font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {item.description}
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
