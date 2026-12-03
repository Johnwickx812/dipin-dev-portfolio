import { useEffect, useRef, useState } from 'react';
import FootballIcon from './FootballIcon';
import { useSmoothScroll } from '../context/smoothScroll';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, label, .project-card';
const NATIVE_INPUT_SELECTOR =
  'input, textarea, select, [contenteditable="true"], canvas';

const FootballCursor = () => {
  const { prefersReducedMotion } = useSmoothScroll();
  const [fineCapable, setFineCapable] = useState(() => {
    if (typeof window === 'undefined') return false;
    const coarseOnly =
      window.matchMedia('(pointer: coarse)').matches &&
      !window.matchMedia('(any-pointer: fine)').matches;
    const touchDevice =
      navigator.maxTouchPoints > 0 &&
      !window.matchMedia('(any-pointer: fine)').matches;
    return !coarseOnly && !touchDevice;
  });

  const enabled = fineCapable && !prefersReducedMotion;

  const mainRef = useRef(null);
  const ringRef = useRef(null);
  const trailRefs = useRef([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const coarseQuery = window.matchMedia('(pointer: coarse)');
    const fineAnyQuery = window.matchMedia('(any-pointer: fine)');
    const updateCapability = () => {
      const coarseOnly = coarseQuery.matches && !fineAnyQuery.matches;
      const touchDevice = navigator.maxTouchPoints > 0 && !fineAnyQuery.matches;
      setFineCapable(!coarseOnly && !touchDevice);
    };

    coarseQuery.addEventListener('change', updateCapability);
    fineAnyQuery.addEventListener('change', updateCapability);
    return () => {
      coarseQuery.removeEventListener('change', updateCapability);
      fineAnyQuery.removeEventListener('change', updateCapability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('football-cursor-active');
      return;
    }

    const state = {
      targetX: -100,
      targetY: -100,
      x: -100,
      y: -100,
      ringX: -100,
      ringY: -100,
      trails: [
        { x: -100, y: -100 },
        { x: -100, y: -100 },
        { x: -100, y: -100 },
      ],
      angle: 0,
      scale: 1,
      targetScale: 1,
      ringScale: 1,
      targetRingScale: 1,
      visible: false,
      inNativeInput: false,
      isInteractive: false,
      isDown: false,
      rafId: 0,
      lastMoveTime: 0,
    };

    const startLoop = () => {
      if (!state.rafId) {
        state.rafId = requestAnimationFrame(tick);
      }
    };

    const tick = (now) => {
      const dx = state.targetX - state.x;
      const dy = state.targetY - state.y;

      state.x += dx * 0.34;
      state.y += dy * 0.34;
      state.ringX += (state.targetX - state.ringX) * 0.16;
      state.ringY += (state.targetY - state.ringY) * 0.16;

      // Velocity-driven ball spin
      const speed = Math.hypot(dx, dy);
      if (speed > 0.1) {
        state.angle += (dx * 0.8 + dy * 0.35) * 0.9;
      }

      // Smooth spring scale on hover / click kick
      state.targetScale = state.isDown ? 0.68 : state.isInteractive ? 0.86 : 1;
      state.targetRingScale = state.isDown ? 0.82 : state.isInteractive ? 1.48 : 1;
      state.scale += (state.targetScale - state.scale) * 0.24;
      state.ringScale += (state.targetRingScale - state.ringScale) * 0.2;

      // Trailing dots follow behind main ball
      let prevX = state.x;
      let prevY = state.y;
      state.trails.forEach((pt, idx) => {
        const factor = 0.28 - idx * 0.055;
        pt.x += (prevX - pt.x) * factor;
        pt.y += (prevY - pt.y) * factor;
        prevX = pt.x;
        prevY = pt.y;
        const el = trailRefs.current[idx];
        if (el) {
          const opacity = state.visible && !state.inNativeInput && speed > 0.35
            ? Math.min(0.42 - idx * 0.1, speed * 0.025)
            : 0;
          el.style.opacity = opacity.toFixed(3);
          el.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) translate(-50%, -50%) scale(${1 - idx * 0.22})`;
        }
      });

      const showCursor = state.visible && !state.inNativeInput;
      if (mainRef.current) {
        mainRef.current.style.opacity = showCursor ? '1' : '0';
        mainRef.current.style.transform = `translate3d(${state.x}px, ${state.y}px, 0) translate(-50%, -50%) rotate(${state.angle.toFixed(1)}deg) scale(${state.scale.toFixed(3)})`;
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = showCursor ? (state.isInteractive ? '0.85' : '0.4') : '0';
        ringRef.current.style.transform = `translate3d(${state.ringX}px, ${state.ringY}px, 0) translate(-50%, -50%) scale(${state.ringScale.toFixed(3)})`;
      }

      // Pause loop when cursor settles to avoid idle GPU work
      const settled =
        speed < 0.05 &&
        Math.abs(state.targetX - state.ringX) < 0.1 &&
        Math.abs(state.targetScale - state.scale) < 0.005 &&
        now - state.lastMoveTime > 250;

      if (settled) {
        state.rafId = 0;
      } else {
        state.rafId = requestAnimationFrame(tick);
      }
    };

    const updateTargetFlags = (target) => {
      if (!(target instanceof Element)) return;
      const inInput = Boolean(target.closest(NATIVE_INPUT_SELECTOR));
      state.inNativeInput = inInput;
      state.isInteractive = !inInput && Boolean(target.closest(INTERACTIVE_SELECTOR));

      if (inInput || !state.visible) {
        document.documentElement.classList.remove('football-cursor-active');
      } else {
        document.documentElement.classList.add('football-cursor-active');
      }
    };

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') {
        state.visible = false;
        document.documentElement.classList.remove('football-cursor-active');
        startLoop();
        return;
      }
      state.targetX = e.clientX;
      state.targetY = e.clientY;
      state.visible = true;
      state.lastMoveTime = performance.now();
      updateTargetFlags(e.target);
      startLoop();
    };

    const onPointerDown = (e) => {
      if (e.pointerType === 'touch') {
        state.visible = false;
        document.documentElement.classList.remove('football-cursor-active');
        return;
      }
      state.isDown = true;
      state.lastMoveTime = performance.now();
      updateTargetFlags(e.target);
      startLoop();
    };

    const onPointerUp = () => {
      state.isDown = false;
      state.lastMoveTime = performance.now();
      startLoop();
    };

    const onMouseLeave = () => {
      state.visible = false;
      document.documentElement.classList.remove('football-cursor-active');
      startLoop();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      if (state.rafId) cancelAnimationFrame(state.rafId);
      document.documentElement.classList.remove('football-cursor-active');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      data-football-cursor="true"
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden"
    >
      {/* Motion Trail Dots */}
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          ref={(el) => {
            trailRefs.current[i] = el;
          }}
          className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-floodlight/70 will-change-transform opacity-0"
        />
      ))}

      {/* Tactical Outer Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border border-floodlight/65 will-change-transform opacity-0 transition-[border-color] duration-150"
      />

      {/* Football SVG Cursor */}
      <div
        ref={mainRef}
        className="fixed top-0 left-0 will-change-transform opacity-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]"
      >
        <FootballIcon size={22} />
      </div>
    </div>
  );
};

export default FootballCursor;
