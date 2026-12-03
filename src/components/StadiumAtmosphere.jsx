import { useSmoothScroll } from '../context/smoothScroll';

const MOTES = [
  { left: '12%', top: '18%', delay: '0s', duration: '14s', size: 3 },
  { left: '28%', top: '62%', delay: '-3s', duration: '18s', size: 2 },
  { left: '48%', top: '34%', delay: '-6s', duration: '16s', size: 3 },
  { left: '66%', top: '76%', delay: '-2s', duration: '20s', size: 2 },
  { left: '82%', top: '24%', delay: '-9s', duration: '15s', size: 3 },
  { left: '91%', top: '58%', delay: '-5s', duration: '19s', size: 2 },
];

/**
 * Lightweight, GPU-composited stadium floodlight atmosphere and subtle floating particles.
 */
const StadiumAtmosphere = () => {
  const { prefersReducedMotion } = useSmoothScroll();

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* Subtle overhead stadium floodlight ambient wash */}
      <div className="absolute -top-48 left-1/4 w-[420px] h-[420px] rounded-full bg-floodlight/[0.025] blur-3xl" />
      <div className="absolute top-1/3 -right-40 w-[380px] h-[380px] rounded-full bg-floodlight/[0.02] blur-3xl" />

      {!prefersReducedMotion &&
        MOTES.map((mote, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-floodlight/25 animate-mote-float will-change-transform"
            style={{
              left: mote.left,
              top: mote.top,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              animationDelay: mote.delay,
              animationDuration: mote.duration,
            }}
          />
        ))}
    </div>
  );
};

export default StadiumAtmosphere;
