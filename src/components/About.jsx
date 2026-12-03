import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from './SectionHeading';
import { aboutFacts, aboutParagraphs, supportWorkflow } from '../data/site';
import { useSmoothScroll } from '../context/smoothScroll';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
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
      id="about"
      ref={sectionRef}
      className="py-24 md:py-32 px-5 md:px-10 max-w-7xl mx-auto border-t border-chalk/10"
    >
      <SectionHeading number="01" title="About Me" kicker="Background & Support Workflow" />

      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Background Narrative */}
        <div className="lg:col-span-7 space-y-5">
          <div className="about-reveal space-y-4 text-muted-chalk text-base leading-relaxed">
            {aboutParagraphs.map((para, idx) => (
              <p
                key={idx}
                className={idx === 0 ? 'text-lg md:text-xl font-medium text-chalk leading-snug' : ''}
              >
                {para}
              </p>
            ))}
          </div>

          {/* Support Workflow */}
          <div className="about-reveal pt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-floodlight mb-4">
              TECHNICAL SUPPORT WORKFLOW
            </p>
            <div className="grid sm:grid-cols-5 gap-2.5">
              {supportWorkflow.map((item) => (
                <div
                  key={item.step}
                  className="bg-tunnel-card border border-chalk/10 p-3.5 rounded-sm hover:border-floodlight/40 transition-colors"
                >
                  <span className="font-mono text-[10px] text-floodlight block mb-1">
                    {item.step}
                  </span>
                  <span className="font-display font-bold uppercase text-base text-chalk block mb-1">
                    {item.label}
                  </span>
                  <span className="text-[11px] text-muted-chalk leading-snug block">
                    {item.note}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Verified Education, Experience & Achievement Cards */}
        <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
          {aboutFacts.map((fact, idx) => (
            <div
              key={fact.label}
              className="about-reveal bg-stadium-charcoal border border-chalk/10 p-5 rounded-sm flex items-start justify-between gap-4 hover:border-floodlight/40 transition-colors"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-floodlight mb-1.5">
                  {fact.label}
                </p>
                <p className="text-base md:text-lg font-semibold text-chalk">{fact.title}</p>
                {fact.note && (
                  <p className="text-xs md:text-sm text-muted-chalk mt-1 font-mono leading-relaxed">
                    {fact.note}
                  </p>
                )}
              </div>
              <span className="font-display font-bold text-2xl text-chalk/15 shrink-0">
                0{idx + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
