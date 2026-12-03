import { useEffect, useState } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { navItems, profile } from '../data/site';
import { useSmoothScroll } from '../context/smoothScroll';
import FootballIcon from './FootballIcon';

const Navbar = () => {
  const [activeId, setActiveId] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);

      const ids = ['hero', ...navItems.map((n) => n.href.slice(1))];
      const threshold = y + 180;
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.offsetTop <= threshold) {
          setActiveId(ids[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    scrollTo(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'bg-pitch-void/85 backdrop-blur-md border-b border-chalk/10'
            : 'bg-gradient-to-b from-pitch-void/80 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-4">
          {/* Brand Monogram */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero');
            }}
            className="flex items-center gap-3 group shrink-0"
            aria-label="Dipin Dev Home"
          >
            <span className="w-8 h-8 rounded-sm border border-floodlight/40 bg-stadium-charcoal flex items-center justify-center font-display font-bold text-sm tracking-wider text-floodlight group-hover:bg-floodlight group-hover:text-pitch-void transition-colors">
              DD
            </span>
            <div className="leading-none">
              <span className="block font-display font-bold text-base tracking-wider text-chalk uppercase">
                {profile.name}
              </span>
              <span className="block font-mono text-[10px] tracking-widest text-muted-chalk uppercase">
                {profile.navSubtitle}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-0.5" aria-label="Primary navigation">
            {navItems.map((item) => {
              const isActive = activeId === item.href.slice(1);
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className={`kick-press px-2 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors rounded-sm inline-flex items-center gap-1.5 ${
                    isActive
                      ? 'text-floodlight bg-floodlight/10 border border-floodlight/25'
                      : 'text-muted-chalk hover:text-chalk border border-transparent'
                  }`}
                >
                  {isActive && (
                    <span className="animate-football-spin-slow inline-flex shrink-0">
                      <FootballIcon size={11} />
                    </span>
                  )}
                  <span className="text-floodlight/60">{item.num}</span>
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Status + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className="hidden sm:inline-flex items-center gap-2 border border-chalk/15 bg-stadium-charcoal/90 hover:border-floodlight/60 px-3 py-1.5 rounded-sm font-mono text-[11px] text-chalk transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-floodlight animate-pulse" />
              <span>OPEN TO OPPORTUNITIES</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="xl:hidden p-2 rounded-sm border border-chalk/15 bg-stadium-charcoal text-chalk hover:border-floodlight/60 transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Scroll Progress Bar */}
        <div className="h-[2px] w-full bg-chalk/5">
          <div
            className="h-full bg-floodlight transition-[width] duration-75"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>
      </header>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 xl:hidden">
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <nav
            className="absolute right-0 top-16 bottom-0 w-72 bg-stadium-charcoal border-l border-chalk/10 p-6 flex flex-col justify-between overflow-y-auto"
            aria-label="Mobile navigation"
          >
            <div className="space-y-1.5">
              {navItems.map((item) => {
                const isActive = activeId === item.href.slice(1);
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => handleNavClick(item.href)}
                    className={`kick-press w-full text-left px-3 py-2.5 rounded-sm font-mono text-xs uppercase tracking-wider flex items-center justify-between transition-colors ${
                      isActive
                        ? 'bg-floodlight/10 text-floodlight border border-floodlight/30'
                        : 'text-muted-chalk hover:text-chalk hover:bg-pitch-void/50'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      {isActive && <FootballIcon size={12} />}
                      <span>{item.name}</span>
                    </span>
                    <span className="text-[10px] text-floodlight/70">{item.num}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-6 border-t border-chalk/10 flex items-center gap-5">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-chalk hover:text-floodlight transition-colors"
                aria-label="GitHub"
              >
                <FaGithub className="w-5 h-5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-chalk hover:text-floodlight transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="text-muted-chalk hover:text-floodlight transition-colors"
                aria-label="Email"
              >
                <FaEnvelope className="w-5 h-5" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};

export default Navbar;
