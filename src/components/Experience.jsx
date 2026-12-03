import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa';
import SectionHeading from './SectionHeading';
import { experiences } from '../data/site';
import { useSmoothScroll } from '../context/smoothScroll';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              end: 'bottom 80%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from('.exp-item', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-24 md:py-32 px-5 md:px-10 max-w-7xl mx-auto border-t border-chalk/10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <SectionHeading
          number="08"
          title="Education & Experience"
          kicker="Verified Academic & Work History"
        />
        <p className="text-muted-chalk text-sm md:text-base max-w-md md:mb-14">
          Verified timeline covering freelance web application development, my 6-month
          Full-Stack Development internship at Softronics, and BCA education.
        </p>
      </div>

      <div className="relative pl-8 md:pl-12 max-w-4xl">
        {/* Static track */}
        <div className="absolute left-3 md:left-5 top-2 bottom-2 w-px bg-chalk/12" />
        {/* Animated GSAP scroll progress rail */}
        <div
          ref={lineRef}
          className="absolute left-3 md:left-5 top-2 bottom-2 w-[2px] bg-floodlight origin-top"
        />

        <div className="space-y-8">
          {experiences.map((exp) => {
            const isEducation = exp.type === 'Education';
            const Icon = isEducation ? FaGraduationCap : FaBriefcase;
            return (
              <article key={exp.title} className="exp-item relative">
                <div className="absolute -left-[25px] md:-left-[34px] top-6 w-3.5 h-3.5 rounded-full bg-floodlight ring-4 ring-pitch-void" />

                <div className="border border-chalk/12 bg-stadium-charcoal p-6 md:p-7 rounded-sm hover:border-floodlight/40 transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div className="flex items-start gap-3.5">
                      <div className="p-2.5 rounded-sm bg-floodlight/10 text-floodlight border border-floodlight/25 shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-floodlight block mb-1">
                          {exp.type}
                        </span>
                        <h3 className="text-xl md:text-2xl font-semibold text-chalk">
                          {exp.title}
                        </h3>
                        <p className="font-mono text-xs text-muted-chalk mt-1">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1.5">
                      <span className="font-mono text-xs text-chalk bg-pitch-void border border-chalk/15 px-3 py-1 rounded-sm">
                        {exp.period}
                      </span>
                      {exp.meta && (
                        <span className="font-mono text-xs text-floodlight bg-floodlight/10 border border-floodlight/25 px-3 py-0.5 rounded-sm">
                          {exp.meta}
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="space-y-2.5 border-t border-chalk/10 pt-4">
                    {exp.description.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-muted-chalk leading-relaxed"
                      >
                        <span className="text-floodlight font-mono text-xs mt-0.5">▸</span>
                        <span className="text-chalk/85">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
