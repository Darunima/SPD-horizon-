import { motion } from 'motion/react';
import { useState } from 'react';
import { FOUNDERS, type Founder } from '../data/spdContent';
import { GlassTiltCard } from './GlassTiltCard';

function FounderPortrait({ founder }: { founder: Founder }) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950/50 to-slate-950 p-6 text-center">
        <span className="font-display text-3xl font-bold text-sky-300">
          {founder.name.slice(0, 2).toUpperCase()}
        </span>
        <span className="mt-2 text-xs text-slate-400">{founder.name}</span>
      </div>
    );
  }

  return (
    <img
      src={founder.image}
      alt={`${founder.name} — ${founder.role}`}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className="h-[114%] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    />
  );
}

export function FoundersSection() {
  return (
    <section id="founders" className="relative border-b border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-sky-400">
            Meet the Founders
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white text-balance sm:text-4xl">
            Surjith · Prajeeth · Darunima
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Every SPD Horizon engagement is led directly by our founding team—uniting full-cycle
            technical execution, operational systems design, and strategic business advisory.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {FOUNDERS.map((founder, idx) => (
            <motion.div
              key={founder.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <GlassTiltCard
                caustic={founder.name === 'Darunima'}
                className="group h-full overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[4/4.2] w-full overflow-hidden border-b border-white/10 bg-slate-900">
                  <FounderPortrait founder={founder} />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#030712]/85 via-[#030712]/25 to-transparent"
                  />
                </div>

                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                    {founder.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-sky-400">
                    {founder.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {founder.focus}
                  </p>
                </div>
              </GlassTiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
