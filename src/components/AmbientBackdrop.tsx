import { motion, useScroll, useTransform } from 'motion/react';
import { useEffect, useState } from 'react';

function ParallaxHexagon({
  size,
  className,
  stroke,
  speed = 1,
}: {
  size: number;
  className: string;
  stroke: string;
  speed?: number;
}) {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -140 * speed]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 35 * speed]);

  return (
    <motion.div
      style={{ y, rotate, width: size, height: size }}
      className={`pointer-events-none absolute ${className}`}
    >
      <svg viewBox="0 0 120 120" fill="none" className="h-full w-full">
        <path
          d="M60 8L105 34V86L60 112L15 86V34L60 8Z"
          stroke={stroke}
          strokeWidth="2.5"
          fill="rgba(15, 23, 42, 0.18)"
        />
      </svg>
    </motion.div>
  );
}

export function AmbientBackdrop() {
  const [cursor, setCursor] = useState({ x: 50, y: 18 });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    let raf = 0;
    const handleMove = (e: PointerEvent) => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        setCursor({ x, y });
        raf = 0;
      });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleMove);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#030712]"
    >
      {/* Top animated deep-cobalt & cyan horizon aurora */}
      <div
        className="horizon-aurora absolute -top-[26%] left-1/2 h-[780px] w-[1240px] rounded-full blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(29,78,216,0.48) 0%, rgba(14,165,233,0.2) 44%, rgba(3,7,18,0) 76%)',
        }}
      />

      {/* Canary-amber & cyan caustic light prism floating mid-left */}
      <div
        className="caustic-drift absolute top-[28%] -left-[12%] h-[520px] w-[520px] rounded-full opacity-25 blur-[135px]"
        style={{
          background:
            'radial-gradient(circle, rgba(250,204,21,0.16) 0%, rgba(56,189,248,0.22) 48%, transparent 75%)',
        }}
      />

      {/* Bottom-right electric cyan atmospheric glow */}
      <div
        className="caustic-drift absolute -bottom-[22%] -right-[10%] h-[640px] w-[720px] rounded-full opacity-28 blur-[145px]"
        style={{
          background:
            'radial-gradient(circle, rgba(6,182,212,0.38) 0%, rgba(30,64,175,0.18) 52%, transparent 76%)',
        }}
      />

      {/* Cursor-following specular spotlight */}
      <div
        className="hidden md:block absolute h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[115px] transition-transform duration-300 ease-out"
        style={{
          left: `${cursor.x}%`,
          top: `${cursor.y}%`,
          background:
            'radial-gradient(circle, rgba(56,189,248,0.3) 0%, rgba(250,204,21,0.08) 38%, rgba(37,99,235,0.12) 55%, transparent 75%)',
        }}
      />

      {/* Scroll-parallax floating geometric hexagons */}
      <ParallaxHexagon
        size={140}
        className="top-[18%] left-[4%] opacity-25"
        stroke="rgba(56, 189, 248, 0.45)"
        speed={1.2}
      />
      <ParallaxHexagon
        size={96}
        className="top-[48%] right-[5%] opacity-25"
        stroke="rgba(250, 204, 21, 0.32)"
        speed={1.5}
      />
      <ParallaxHexagon
        size={180}
        className="top-[74%] left-[8%] opacity-20"
        stroke="rgba(59, 130, 246, 0.35)"
        speed={0.9}
      />

      {/* Subtle architectural coordinate grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(226,232,240,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(226,232,240,0.45) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse at 50% 25%, black 30%, transparent 82%)',
        }}
      />
    </div>
  );
}
