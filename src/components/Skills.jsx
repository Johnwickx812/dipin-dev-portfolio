import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from './SectionHeading';
import { skillCategories } from '../data/site';
import { useSmoothScroll } from '../context/smoothScroll';

gsap.registerPlugin(ScrollTrigger);

const LEVEL_STYLES = {
  'Hands-on experience': 'text-floodlight border-floodlight/35 bg-floodlight/10',
  'Project experience': 'text-chalk border-chalk/25 bg-chalk/5',
  'Learning / fundamentals': 'text-tactical-amber border-tactical-amber/35 bg-tactical-amber/10',
};

const LEVEL_SHORT = {
  'Hands-on experience': 'HANDS-ON',
  'Project experience': 'PROJECT',
  'Learning / fundamentals': 'LEARNING',
};

const Skills = () => {
  const sectionRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [activeLevel, setActiveLevel] = useState('ALL');
  const { prefersReducedMotion } = useSmoothScroll();

  const filteredCategories =
    activeCategory === 'ALL'
      ? skillCategories
      : skillCategories.filter((cat) => cat.category === activeCategory);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.skills-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-24 md:py-32 px-5 md:px-10 max-w-7xl mx-auto border-t border-chalk/10"
    >
      <SectionHeading
        number="02"
        title="Technical Skills"
        kicker="Verified Experience & Learning Areas"
      />

      {/* Experience Distinction Legend & Filter */}
      <div className="skills-reveal mb-8 bg-stadium-charcoal border border-chalk/10 p-4 md:p-5 rounded-sm flex flex-wrap items-center justify-between gap-4">
        <div className="font-mono text-[11px] text-muted-chalk">
          SKILL DEPTH LEGEND (NO INVENTED PERCENTAGES OR CERTIFICATIONS):
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveLevel('ALL')}
            className={`font-mono text-[11px] px-3 py-1.5 rounded-sm border transition-colors ${
              activeLevel === 'ALL'
                ? 'border-floodlight bg-floodlight text-pitch-void font-semibold'
                : 'border-chalk/15 bg-pitch-void text-muted-chalk hover:text-chalk'
            }`}
          >
            All Levels
          </button>
          {Object.keys(LEVEL_STYLES).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setActiveLevel(activeLevel === lvl ? 'ALL' : lvl)}
              className={`font-mono text-[11px] px-3 py-1.5 rounded-sm border transition-colors ${
                activeLevel === lvl
                  ? 'border-floodlight bg-floodlight/20 text-floodlight font-semibold'
                  : `${LEVEL_STYLES[lvl]} hover:opacity-90`
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div className="skills-reveal flex flex-wrap gap-2 mb-8">
        <button
          type="button"
          onClick={() => setActiveCategory('ALL')}
          className={`font-mono text-xs px-3.5 py-2 rounded-sm transition-colors border ${
            activeCategory === 'ALL'
              ? 'border-floodlight bg-floodlight/15 text-floodlight font-semibold'
              : 'border-chalk/15 bg-tunnel-card text-muted-chalk hover:border-chalk/40 hover:text-chalk'
          }`}
        >
          All Categories ({skillCategories.length})
        </button>
        {skillCategories.map((cat) => (
          <button
            key={cat.category}
            type="button"
            onClick={() => setActiveCategory(cat.category)}
            className={`font-mono text-xs px-3.5 py-2 rounded-sm transition-colors border ${
              activeCategory === cat.category
                ? 'border-floodlight bg-floodlight/15 text-floodlight font-semibold'
                : 'border-chalk/15 bg-tunnel-card text-muted-chalk hover:border-chalk/40 hover:text-chalk'
            }`}
          >
            {cat.category}
          </button>
        ))}
      </div>

      {/* Categories Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCategories.map((category, idx) => {
          const visibleSkills =
            activeLevel === 'ALL'
              ? category.skills
              : category.skills.filter((s) => s.level === activeLevel);

          if (visibleSkills.length === 0) return null;

          return (
            <div
              key={category.category}
              className="min-w-0 skills-reveal bg-tunnel-card border border-chalk/10 p-5 rounded-sm hover:border-chalk/30 transition-colors"
            >
              <div className="flex items-center justify-between border-b border-chalk/10 pb-3 mb-4">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-floodlight font-semibold">
                  {category.category}
                </h3>
                <span className="font-mono text-[10px] text-muted-chalk">0{idx + 1}</span>
              </div>

              <ul className="space-y-2.5">
                {visibleSkills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center justify-between gap-2 text-sm text-chalk/90"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-floodlight/70 shrink-0" />
                      <span className="truncate">{skill.name}</span>
                    </span>
                    <span
                      className={`font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-sm border shrink-0 ${
                        LEVEL_STYLES[skill.level]
                      }`}
                      title={skill.level}
                    >
                      {LEVEL_SHORT[skill.level]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
