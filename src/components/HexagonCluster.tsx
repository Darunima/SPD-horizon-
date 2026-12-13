import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import type { MouseEvent } from 'react';

export function SpdHexMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="spdBlueTop" x1="8" y1="6" x2="36" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="spdBlueBot" x1="8" y1="30" x2="36" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id="spdSilver" x1="28" y1="16" x2="58" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>
      </defs>

      <path
        d="M22 6L34.1 13V27L22 34L9.9 27V13L22 6Z"
        stroke="url(#spdBlueTop)"
        strokeWidth="5.2"
        strokeLinejoin="round"
      />
      <path
        d="M22 30L34.1 37V51L22 58L9.9 51V37L22 30Z"
        stroke="url(#spdBlueBot)"
        strokeWidth="5.2"
        strokeLinejoin="round"
      />
      <path
        d="M42 18L54.1 25V39L42 46L29.9 39V25L42 18Z"
        stroke="url(#spdSilver)"
        strokeWidth="5.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FloatingHex({
  size,
  stroke,
  fill = 'rgba(15, 23, 42, 0.45)',
  rimGlow = 'rgba(56, 189, 248, 0.32)',
  className = '',
  delay = 0,
  duration = 7,
  depth = 18,
  zOffset = 0,
}: {
  size: number;
  stroke: string;
  fill?: string;
  rimGlow?: string;
  className?: string;
  delay?: number;
  duration?: number;
  depth?: number;
  zOffset?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.82, y: 20 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [-depth * 0.48, depth * 0.48, -depth * 0.48],
        rotateZ: [-2.5, 2.5, -2.5],
      }}
      transition={{
        opacity: { duration: 0.7, delay },
        scale: { duration: 0.7, delay },
        y: { duration, repeat: Infinity, ease: 'easeInOut', delay },
        rotateZ: { duration: duration * 1.25, repeat: Infinity, ease: 'easeInOut', delay },
      }}
      className={`absolute ${className}`}
      style={{ width: size, height: size, transform: `translateZ(${zOffset}px)` }}
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="h-full w-full"
        style={{ filter: `drop-shadow(0 20px 38px ${rimGlow})` }}
      >
        <path
          d="M60 10L103.3 35V85L60 110L16.7 85V35L60 10Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="11.5"
          strokeLinejoin="round"
        />
        <path
          d="M60 16L98 38V82L60 104L22 82V38L60 16Z"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
}

export function HexagonCluster() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const smoothX = useSpring(mx, { stiffness: 130, damping: 20 });
  const smoothY = useSpring(my, { stiffness: 130, damping: 20 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mx.set(px);
    my.set(py);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex h-[400px] w-full items-center justify-center sm:h-[460px] lg:h-[520px]"
      style={{ perspective: 1200 }}
    >
      {/* Orbital glass trajectory rings + canary-cyan caustic halo */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          className="h-[340px] w-[340px] rounded-full border border-dashed border-sky-400/20 sm:h-[410px] sm:w-[410px]"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          className="absolute h-[250px] w-[250px] rounded-full border border-blue-400/25 sm:h-[300px] sm:w-[300px]"
        />
        <div
          className="absolute h-[280px] w-[280px] rounded-full opacity-55 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(37,99,235,0.52) 0%, rgba(56,189,248,0.28) 45%, rgba(250,204,21,0.14) 68%, transparent 80%)',
          }}
        />
      </div>

      {/* Interactive 3D Hexagon Constellation */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative h-[340px] w-[340px] sm:h-[380px] sm:w-[380px]"
      >
        {/* Top Cobalt Hexagon */}
        <FloatingHex
          size={158}
          stroke="#2563EB"
          fill="rgba(30, 58, 138, 0.28)"
          rimGlow="rgba(37, 99, 235, 0.45)"
          className="left-[32px] top-[20px] z-10"
          delay={0.08}
          duration={7}
          depth={16}
          zOffset={20}
        />

        {/* Bottom Deep Midnight Blue Hexagon */}
        <FloatingHex
          size={158}
          stroke="#1D4ED8"
          fill="rgba(15, 23, 42, 0.72)"
          rimGlow="rgba(56, 189, 248, 0.35)"
          className="left-[32px] top-[156px] z-10"
          delay={0.22}
          duration={8.2}
          depth={14}
          zOffset={10}
        />

        {/* Foreground Silver-Cyan Interlocking Hexagon */}
        <FloatingHex
          size={176}
          stroke="#F8FAFC"
          fill="rgba(14, 165, 233, 0.16)"
          rimGlow="rgba(250, 204, 21, 0.24)"
          className="right-[18px] top-[76px] z-20"
          delay={0.35}
          duration={6.4}
          depth={24}
          zOffset={45}
        />

        {/* Canary-Gold & Cyan Accent Satellite Hexagons */}
        <FloatingHex
          size={64}
          stroke="#FDE047"
          fill="rgba(250, 204, 21, 0.08)"
          rimGlow="rgba(250, 204, 21, 0.32)"
          className="right-[16px] top-[14px] z-0 opacity-80"
          delay={0.5}
          duration={8.6}
          depth={14}
          zOffset={30}
        />

        <FloatingHex
          size={58}
          stroke="#38BDF8"
          fill="rgba(56, 189, 248, 0.1)"
          rimGlow="rgba(56, 189, 248, 0.35)"
          className="bottom-[22px] right-[44px] z-0 opacity-85"
          delay={0.65}
          duration={7.8}
          depth={12}
          zOffset={15}
        />
      </motion.div>
    </div>
  );
}
