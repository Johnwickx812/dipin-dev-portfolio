import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaGithub, FaExternalLinkAlt, FaServer } from 'react-icons/fa';
import SectionHeading from './SectionHeading';
import { projects } from '../data/site';
import { useSmoothScroll } from '../context/smoothScroll';

gsap.registerPlugin(ScrollTrigger);

const ProjectCard = ({ project, index, prefersReducedMotion }) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const cardRef = useRef(null);

  const gallery = project.gallery || [];
  const currentImg = gallery[activeImageIdx]?.src || project.image;
  const currentLabel = gallery[activeImageIdx]?.label || project.title;

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -3.5;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 3.5;
    cardRef.current.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = '';
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="project-card group border border-chalk/12 bg-stadium-charcoal rounded-sm overflow-hidden transition-[border-color,box-shadow,transform] duration-300 ease-out hover:border-floodlight/50 hover:shadow-[0_14px_40px_-16px_rgba(200,241,105,0.22)] will-change-transform"
    >
      <div className="grid lg:grid-cols-12">
        {/* Visual Preview Column */}
        <div
          className={`min-w-0 lg:col-span-6 bg-pitch-void/70 border-b lg:border-b-0 ${
            index % 2 === 1 ? 'lg:order-2 lg:border-l' : 'lg:border-r'
          } border-chalk/10 p-5 md:p-6 flex flex-col justify-between gap-4`}
        >
          <div className="relative overflow-hidden rounded-sm border border-chalk/10 bg-tunnel-card aspect-[16/10] flex items-center justify-center">
            {currentImg && (
              <>
                <img
                  src={currentImg}
                  alt={currentLabel}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-pitch-void/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-wider bg-pitch-void/85 border border-chalk/15 text-chalk px-2.5 py-1 rounded-sm">
                  {currentLabel}
                </span>
              </>
            )}
          </div>

          {/* Multi-screenshot switcher */}
          {gallery.length > 1 && (
            <div className="flex flex-wrap gap-1.5">
              {gallery.map((item, idx) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`font-mono text-[10px] px-2.5 py-1 rounded-sm border transition-colors ${
                    activeImageIdx === idx
                      ? 'bg-floodlight text-pitch-void border-floodlight font-semibold'
                      : 'bg-tunnel-card text-muted-chalk border-chalk/10 hover:text-chalk hover:border-chalk/30'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Case Study Details Column */}
        <div
          className={`min-w-0 lg:col-span-6 p-6 md:p-8 flex flex-col justify-between ${
            index % 2 === 1 ? 'lg:order-1' : ''
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-floodlight bg-floodlight/10 border border-floodlight/30 px-2.5 py-1 rounded-sm">
                {project.focus}
              </span>
              <span className="font-display font-bold text-3xl text-chalk/15">
                {project.number}
              </span>
            </div>

            <h3 className="font-display font-bold uppercase text-2xl md:text-3xl text-chalk tracking-tight mb-2">
              {project.title}
            </h3>

            <p className="font-mono text-xs text-floodlight/90 mb-4">{project.tagline}</p>

            <div className="space-y-3 text-muted-chalk text-sm md:text-base leading-relaxed mb-5">
              {project.description.map((paragraph, pIdx) => (
                <p key={pIdx}>{paragraph}</p>
              ))}
            </div>

            {project.highlights && (
              <div className="mb-5">
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  className="font-mono text-[11px] uppercase tracking-wider text-chalk hover:text-floodlight transition-colors inline-flex items-center gap-2 mb-3"
                  aria-expanded={expanded}
                >
                  <span className="text-floodlight">{expanded ? '−' : '+'}</span>
                  <span>{expanded ? 'Hide Technical Highlights' : 'Inspect Technical Highlights'}</span>
                </button>

                {expanded && (
                  <ul className="space-y-2 border-l border-floodlight/35 pl-4 py-1">
                    {project.highlights.map((hl) => (
                      <li key={hl} className="text-xs md:text-sm text-chalk/85 leading-relaxed">
                        {hl}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <div>
            <div className="flex flex-wrap gap-1.5 mb-6">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[11px] text-chalk/85 bg-pitch-void border border-chalk/12 px-2.5 py-1 rounded-sm"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-4 border-t border-chalk/10 font-mono text-xs">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-chalk hover:text-floodlight transition-colors"
                  aria-label={`${project.title} GitHub`}
                >
                  <FaGithub className="w-4 h-4 text-floodlight" />
                  <span>GitHub Repository</span>
                </a>
              )}

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-chalk hover:text-floodlight transition-colors"
                  aria-label={`${project.title} live deployment`}
                >
                  <FaExternalLinkAlt className="w-3.5 h-3.5 text-floodlight" />
                  <span>Live Deployment</span>
                </a>
              )}

              {project.backendUrl && (
                <a
                  href={`${project.backendUrl}/health`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted-chalk hover:text-floodlight transition-colors"
                  aria-label={`${project.title} FastAPI backend`}
                >
                  <FaServer className="w-3.5 h-3.5 text-floodlight/70" />
                  <span>FastAPI API</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  const sectionRef = useRef(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.project-card', {
        y: 32,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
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
      id="projects"
      ref={sectionRef}
      className="py-24 md:py-32 px-5 md:px-10 max-w-7xl mx-auto border-t border-chalk/10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <SectionHeading
          number="03"
          title="Projects"
          kicker="Cloud, Support, Networking & Full-Stack"
        />
        <p className="text-muted-chalk text-sm md:text-base max-w-md md:mb-14">
          Practical projects organized around Linux telemetry, network packet inspection,
          REST APIs, PostgreSQL databases, and full-stack application development.
        </p>
      </div>

      <div className="space-y-8">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            prefersReducedMotion={prefersReducedMotion}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;
