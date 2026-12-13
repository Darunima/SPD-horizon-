import { ArrowRight, Compass } from 'lucide-react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import type { MouseEvent, ReactNode } from 'react';
import { BRAND } from '../data/spdContent';
import { HexagonCluster } from './HexagonCluster';

function MagneticButton({
  children,
  onClick,
  className = '',
}: {
  children: ReactNode;
  onClick: () => void;
  className?: string;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18 });
  const sy = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.18);
    y.set(dy * 0.18);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      type="button"
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      className={className}
    >
      {children}
    </motion.button>
  );
}

export function HeroSection({
  onBookClick,
  onExploreServices,
}: {
  onBookClick: () => void;
  onExploreServices: () => void;
}) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs font-medium tracking-wide text-sky-300/90"
            >
              SPD HORIZON · Coimbatore, Tamil Nadu · AI-Powered Business Solutions
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-display text-[clamp(2.25rem,4.5vw,3.85rem)] font-bold leading-[1.08] tracking-tight text-balance silver-gradient-text"
            >
              Your Business. Our Intelligence.{' '}
              <span className="electric-gradient-text">A Smarter Horizon.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              We partner with ambitious businesses to turn fragmented spreadsheets, manual follow-ups,
              and operational blind spots into unified AI-driven consulting, automation, and
              real-time decision systems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={onBookClick}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_36px_rgba(37,99,235,0.42)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
              >
                <span>Book Free 15-Min Consultation</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </MagneticButton>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/15 bg-slate-900/60 px-6 py-3 text-sm font-medium text-slate-200 backdrop-blur-md transition-colors duration-200 hover:border-sky-400/40 hover:bg-slate-900/90 hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
              >
                <Compass className="h-4 w-4 text-sky-400 shrink-0" />
                <span>Explore 7 Core Services</span>
              </button>
            </motion.div>

            {/* Unboxed Metadata Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs text-slate-400"
            >
              <span>7 Integrated Business Practices</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span>Pilot-First Deployment Model</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span>Transparent Scoping from {BRAND.location}</span>
            </motion.div>
          </div>

          {/* Right 3D Floating Geometric Hexagon Cluster */}
          <div className="lg:col-span-5">
            <HexagonCluster />
          </div>
        </div>
      </div>
    </section>
  );
}
