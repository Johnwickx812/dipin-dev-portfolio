import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { profile } from '../data/site';
import { useSmoothScroll } from '../context/smoothScroll';
import StadiumFallback from './three/StadiumFallback';
import FootballIcon from './FootballIcon';

const StadiumCanvas = lazy(() => import('./three/StadiumCanvas'));

const Hero = ({ ready = true }) => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const passBallRef = useRef(null);
  const passArcRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);
  const { scrollTo, prefersReducedMotion } = useSmoothScroll();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !ready || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, contentRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, ready]);

  // Curved quadratic Bezier trajectory pass across the stadium backdrop
  useEffect(() => {
    if (prefersReducedMotion || !isVisible || !passBallRef.current) return;

    const proxy = { t: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 2.8 });
      tl.fromTo(
        proxy,
        { t: 0 },
        {
          t: 1,
          duration: 3.4,
          ease: 'power1.inOut',
          onUpdate: () => {
            const t = proxy.t;
            const omt = 1 - t;
            // Quadratic Bezier curve across stadium sky (normalized 1000x400 viewBox space)
            const x = omt * omt * 60 + 2 * omt * t * 500 + t * t * 940;
            const y = omt * omt * 310 + 2 * omt * t * 55 + t * t * 220;
            const scale = 0.72 + Math.sin(t * Math.PI) * 0.42;
            const opacity = Math.sin(t * Math.PI) * 0.55;

            if (passBallRef.current) {
              passBallRef.current.setAttribute('opacity', opacity.toFixed(3));
              passBallRef.current.setAttribute(
                'transform',
                `translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${(t * 540).toFixed(1)}) scale(${scale.toFixed(3)})`
              );
            }
          },
        }
      );

      if (passArcRef.current) {
        tl.fromTo(
          passArcRef.current,
          { strokeDashoffset: 1100, opacity: 0 },
          { strokeDashoffset: 0, opacity: 0.28, duration: 2.0, ease: 'power1.out' },
          0
        ).to(passArcRef.current, { opacity: 0, duration: 1.2 }, 2.1);
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [isVisible, prefersReducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden flex items-start md:items-center pt-24 pb-64 md:pt-20 md:pb-16"
    >
      {/* 3D Stadium + Football Scene (Lazy-loaded, pauses off-screen) */}
      <Suspense fallback={<StadiumFallback />}>
        <StadiumCanvas isVisible={isVisible} reducedMotion={prefersReducedMotion} />
      </Suspense>

      {/* Subtle Stadium Floodlight Sweeping Beam */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="absolute -top-24 left-[18%] w-[360px] h-[125%] pointer-events-none bg-gradient-to-b from-floodlight/[0.08] via-floodlight/[0.02] to-transparent blur-2xl animate-floodlight-sweep z-[1]"
        />
      )}

      {/* Curved Passing Football Trajectory Accent (behind foreground copy) */}
      {!prefersReducedMotion && (
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 400"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-12 md:top-16 w-full h-72 md:h-96 pointer-events-none z-[2] opacity-80"
        >
          <path
            ref={passArcRef}
            d="M 60 310 Q 500 55 940 220"
            fill="none"
            stroke="#c8f169"
            strokeWidth="1.5"
            strokeDasharray="6 8"
            opacity="0"
          />
          <g ref={passBallRef} opacity="0">
            <g transform="translate(-12, -12)">
              <FootballIcon size={24} />
            </g>
          </g>
        </svg>
      )}

      {/* Directional contrast scrim so DIPIN DEV typography stays crisp and unobstructed */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-[3] bg-gradient-to-b from-pitch-void/95 via-pitch-void/72 to-transparent md:bg-gradient-to-r md:from-pitch-void/94 md:via-pitch-void/72 md:to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32 pointer-events-none z-[3] bg-gradient-to-t from-pitch-void to-transparent"
      />

      {/* Editorial Foreground */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-7xl mx-auto w-full px-5 md:px-10"
      >
        <div className="max-w-2xl">
          <h1 className="hero-reveal font-display font-extrabold uppercase text-[clamp(3.75rem,10vw,7.75rem)] leading-[0.88] tracking-editorial text-chalk mb-5">
            DIPIN
            <span className="block text-floodlight">DEV</span>
          </h1>

          <div className="hero-reveal inline-flex items-center gap-2.5 border border-floodlight/30 bg-pitch-void/85 px-3.5 py-2 rounded-sm mb-5">
            <span className="w-2 h-2 rounded-full bg-floodlight shrink-0" />
            <span className="font-mono text-[11px] md:text-xs uppercase tracking-[0.12em] text-floodlight">
              {profile.headline}
            </span>
          </div>

          <p className="hero-reveal text-sm md:text-base text-chalk/85 max-w-xl leading-relaxed mb-5">
            {profile.heroIntro}
          </p>

          <p className="hero-reveal font-mono text-xs text-muted-chalk mb-8 tracking-wide">
            {profile.supportingTech.join(' · ')}
          </p>

          <div className="hero-reveal flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollTo('#projects')}
              className="kick-press group inline-flex items-center gap-3 bg-floodlight text-pitch-void font-mono text-xs font-semibold uppercase tracking-widest px-6 py-3.5 rounded-sm hover:bg-chalk transition-colors"
            >
              <span className="inline-flex transition-transform duration-300 group-hover:rotate-180">
                <FootballIcon size={14} />
              </span>
              <span>Explore My Projects</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('#about')}
              className="kick-press inline-flex items-center gap-2 border border-chalk/25 bg-pitch-void/75 text-chalk font-mono text-xs uppercase tracking-widest px-5 py-3.5 rounded-sm hover:border-floodlight hover:text-floodlight transition-colors"
            >
              <span>About Me</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('#contact')}
              className="kick-press inline-flex items-center gap-2 border border-chalk/15 bg-pitch-void/60 text-muted-chalk font-mono text-xs uppercase tracking-widest px-5 py-3.5 rounded-sm hover:border-chalk/40 hover:text-chalk transition-colors"
            >
              <span>Contact Me</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Stadium Prompt */}
      <div className="absolute bottom-5 left-5 right-5 md:left-10 md:right-10 z-10 flex items-center justify-between text-[11px] font-mono text-muted-chalk pointer-events-none">
        <span className="hidden sm:inline tracking-widest uppercase">
          BCA GRADUATE · ENTRY-LEVEL CLOUD &amp; SUPPORT CANDIDATE
        </span>
        <span className="tracking-widest uppercase ml-auto text-floodlight/80">
          SCROLL TO EXPLORE ↓
        </span>
      </div>
    </section>
  );
};

export default Hero;
