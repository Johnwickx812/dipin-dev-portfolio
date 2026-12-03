import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaGithub, FaLinkedin, FaEnvelope, FaFileAlt } from 'react-icons/fa';
import { profile } from '../data/site';
import { useSmoothScroll } from '../context/smoothScroll';

gsap.registerPlugin(ScrollTrigger);

const links = [
  { name: 'Email', href: `mailto:${profile.email}`, icon: FaEnvelope, note: profile.email },
  { name: 'GitHub', href: profile.github, icon: FaGithub, note: profile.githubLabel },
  { name: 'LinkedIn', href: profile.linkedin, icon: FaLinkedin, note: profile.linkedinLabel },
  {
    name: 'Resume',
    href: '/resume.pdf',
    icon: FaFileAlt,
    note: 'Add public/resume.pdf when ready',
    placeholder: true,
  },
];

const Contact = () => {
  const sectionRef = useRef(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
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
      id="contact"
      ref={sectionRef}
      className="py-24 md:py-32 px-5 md:px-10 max-w-7xl mx-auto border-t border-chalk/10"
    >
      <div className="grid lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-7">
          <div className="contact-reveal flex items-center gap-3 mb-4">
            <span className="font-mono text-xs font-semibold text-floodlight tracking-[0.2em]">
              10
            </span>
            <span className="h-px w-8 bg-floodlight/50" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-chalk">
              Contact
            </span>
          </div>

          <h2 className="contact-reveal font-display font-extrabold uppercase text-5xl md:text-7xl leading-[0.9] tracking-editorial text-chalk mb-6">
            LET&apos;S <span className="text-floodlight">CONNECT</span>
          </h2>

          <p className="contact-reveal text-muted-chalk text-base md:text-lg max-w-xl leading-relaxed mb-8">
            Interested in Cloud Support, Application Support, Technical Support and
            AI-assisted software development opportunities. I am open to suitable entry-level
            opportunities where I can apply my technical skills and continue learning.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="contact-reveal inline-flex items-center gap-3 bg-floodlight text-pitch-void font-mono text-xs font-bold uppercase tracking-widest px-6 py-4 rounded-sm hover:bg-chalk transition-colors"
          >
            <FaEnvelope className="w-4 h-4" />
            <span>{profile.email}</span>
          </a>
        </div>

        <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
          {links.map((link) => {
            const Icon = link.icon;
            const className =
              'contact-reveal border border-chalk/12 bg-stadium-charcoal p-4 rounded-sm flex items-center gap-4 transition-colors hover:border-floodlight/45';
            const body = (
              <>
                <div className="p-2.5 rounded-sm bg-floodlight/10 text-floodlight border border-floodlight/25 shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="block text-chalk font-medium text-sm">{link.name}</span>
                  <span className="block text-muted-chalk text-xs font-mono mt-0.5 truncate">
                    {link.note}
                  </span>
                </div>
              </>
            );

            if (link.placeholder) {
              return (
                <div key={link.name} className={`${className} opacity-80 border-dashed`}>
                  {body}
                </div>
              );
            }

            return (
              <a
                key={link.name}
                href={link.href}
                target={link.name === 'Email' ? undefined : '_blank'}
                rel={link.name === 'Email' ? undefined : 'noopener noreferrer'}
                className={className}
              >
                {body}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Contact;
