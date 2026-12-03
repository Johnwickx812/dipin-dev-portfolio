import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FootballIcon from './FootballIcon';
import { useSmoothScroll } from '../context/smoothScroll';

gsap.registerPlugin(ScrollTrigger);

const SectionHeading = ({ number, title, kicker }) => {
  const rootRef = useRef(null);
  const ballRef = useRef(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useEffect(() => {
    if (prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      if (ballRef.current) {
        gsap.fromTo(
          ballRef.current,
          { rotate: -180, scale: 0.7, opacity: 0 },
          {
            rotate: 0,
            scale: 1,
            opacity: 1,
            duration: 0.7,
            ease: 'back.out(1.6)',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: rootRef.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      gsap.from('.heading-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top 86%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div ref={rootRef} className="mb-12 md:mb-14">
      <div className="flex items-center gap-3 mb-3">
        <span ref={ballRef} className="inline-flex shrink-0">
          <FootballIcon size={15} />
        </span>
        <span className="heading-reveal font-mono text-xs font-semibold text-floodlight tracking-[0.2em]">
          {number}
        </span>
        <span className="heading-reveal h-px w-8 bg-floodlight/50" />
        {kicker && (
          <span className="heading-reveal font-mono text-[11px] uppercase tracking-[0.18em] text-muted-chalk">
            {kicker}
          </span>
        )}
      </div>
      <h2 className="heading-reveal font-display font-bold uppercase text-4xl md:text-6xl leading-[0.95] tracking-editorial text-chalk">
        {title}
      </h2>
    </div>
  );
};

export default SectionHeading;
