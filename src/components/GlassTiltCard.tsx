import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useState, type MouseEvent, type ReactNode } from 'react';

export function GlassTiltCard({
  children,
  className = '',
  caustic = false,
}: {
  children: ReactNode;
  className?: string;
  caustic?: boolean;
}) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const smoothX = useSpring(mx, { stiffness: 220, damping: 22 });
  const smoothY = useSpring(my, { stiffness: 220, damping: 22 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mx.set(px - 0.5);
    my.set(py - 0.5);
    setSpot({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
    setSpot((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: 'preserve-3d',
      }}
      className={`glass-surface glass-surface-hover relative overflow-hidden ${
        caustic ? 'caustic-rim' : ''
      } ${className}`}
    >
      {/* Dynamic cursor-tracked specular canary/cyan sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(56, 189, 248, 0.14), rgba(250, 204, 21, 0.06) 35%, transparent 72%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
