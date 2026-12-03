import { useEffect, useRef, useState } from 'react';
import FootballIcon from './FootballIcon';
import { useSmoothScroll } from '../context/smoothScroll';

const RING_RADIUS = 46;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const LoadingScreen = ({ onReady, onComplete }) => {
  const { prefersReducedMotion } = useSmoothScroll();
  const [progress, setProgress] = useState(18);
  const [exiting, setExiting] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  const onReadyRef = useRef(onReady);
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onReadyRef.current = onReady;
    onCompleteRef.current = onComplete;
  }, [onReady, onComplete]);

  useEffect(() => {
    if (prefersReducedMotion) {
      const t = setTimeout(() => {
        onReadyRef.current?.();
        onCompleteRef.current?.();
        setUnmounted(true);
      }, 0);
      return () => clearTimeout(t);
    }

    let cancelled = false;
    const startedAt = performance.now();
    const MIN_VISIBLE_MS = 380;
    const MAX_WAIT_MS = 850;

    const tickInterval = setInterval(() => {
      setProgress((prev) => (prev < 84 ? Math.min(84, prev + 8) : prev));
    }, 60);

    const finishLoading = () => {
      if (cancelled) return;
      clearInterval(tickInterval);
      const elapsed = performance.now() - startedAt;
      const waitRemaining = Math.max(0, MIN_VISIBLE_MS - elapsed);

      setTimeout(() => {
        if (cancelled) return;
        setProgress(100);
        setTimeout(() => {
          if (cancelled) return;
          setExiting(true);
          onReadyRef.current?.();
          setTimeout(() => {
            if (cancelled) return;
            setUnmounted(true);
            onCompleteRef.current?.();
          }, 360);
        }, 110);
      }, waitRemaining);
    };

    const docReadyPromise =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((resolve) => {
            window.addEventListener('load', resolve, { once: true });
          });

    const fontsReadyPromise = document.fonts?.ready
      ? document.fonts.ready.catch(() => {})
      : Promise.resolve();

    const safetyTimeout = new Promise((resolve) => setTimeout(resolve, MAX_WAIT_MS));

    Promise.race([
      Promise.all([docReadyPromise, fontsReadyPromise]),
      safetyTimeout,
    ]).then(finishLoading);

    return () => {
      cancelled = true;
      clearInterval(tickInterval);
    };
  }, [prefersReducedMotion]);

  if (unmounted || prefersReducedMotion) return null;

  const dashOffset = RING_CIRCUMFERENCE * (1 - progress / 100);

  return (
    <div
      aria-label="Loading portfolio"
      role="status"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-pitch-void transition-all duration-350 ${
        exiting ? 'opacity-0 scale-[1.03] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Stadium Floodlight Radial Glow & Pitch Center Circle Lines */}
      <div aria-hidden="true" className="absolute inset-0 pitch-grid-bg opacity-40" />
      <div aria-hidden="true" className="absolute inset-0 stadium-vignette" />
      <div
        aria-hidden="true"
        className="absolute w-72 h-72 rounded-full border border-chalk/10 pointer-events-none"
      />

      {/* Rotating Football + Circular Progress Ring */}
      <div className="relative w-28 h-28 flex items-center justify-center mb-7">
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 108 108">
          <circle
            cx="54"
            cy="54"
            r={RING_RADIUS}
            stroke="rgba(243, 244, 239, 0.12)"
            strokeWidth="2.5"
            fill="none"
          />
          <circle
            cx="54"
            cy="54"
            r={RING_RADIUS}
            stroke="#c8f169"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            className="transition-[stroke-dashoffset] duration-150 ease-out"
          />
        </svg>

        <div className="animate-football-spin">
          <FootballIcon size={50} />
        </div>
      </div>

      {/* Minimal Status Label */}
      <p className="relative z-10 font-mono text-xs tracking-[0.26em] text-floodlight uppercase">
        PREPARING THE PITCH...
      </p>
      <span className="relative z-10 font-mono text-[10px] text-muted-chalk mt-2 tabular-nums">
        {progress}%
      </span>
    </div>
  );
};

export default LoadingScreen;
