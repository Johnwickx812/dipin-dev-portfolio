import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { profile } from '../data/site';

const socialLinks = [
  { name: 'GitHub', icon: FaGithub, href: profile.github },
  { name: 'LinkedIn', icon: FaLinkedin, href: profile.linkedin },
  { name: 'Email', icon: FaEnvelope, href: `mailto:${profile.email}` },
];

const Footer = () => {
  return (
    <footer className="py-8 px-5 md:px-10 border-t border-chalk/10 bg-pitch-void">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-muted-chalk text-xs font-mono tracking-wider">
          © 2026 {profile.name}
        </p>

        <div className="flex items-center gap-6">
          {socialLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.name}
                href={link.href}
                target={link.name === 'Email' ? '_self' : '_blank'}
                rel={link.name === 'Email' ? undefined : 'noopener noreferrer'}
                className="text-muted-chalk hover:text-floodlight transition-colors"
                aria-label={link.name}
              >
                <Icon className="w-4 h-4" />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
