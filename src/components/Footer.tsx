import { FiLinkedin, FiGithub, FiTwitter } from 'react-icons/fi';
import { socialLinks } from '../data/socialLinks';
import { focusRingLight } from '../lib/interaction';
import { label } from '../lib/typography';

export default function Footer() {
  return (
    <div className="relative z-10 bg-paper pb-12 pt-1 text-ink">
    <footer className="max-w-[1100px] mx-auto flex items-center justify-between flex-wrap gap-4 px-[6vw] pt-7 border-t border-ink/15">
      <div className={`text-xs text-ink/75 ${label}`}>&copy; 2026 Maria Clara Pereira</div>
      <div className="flex items-center gap-5 text-ink/75">
        <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={`-m-2.5 p-2.5 hover:text-ink transition-colors ${focusRingLight}`}>
          <FiLinkedin size={16} />
        </a>
        <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={`-m-2.5 p-2.5 hover:text-ink transition-colors ${focusRingLight}`}>
          <FiGithub size={16} />
        </a>
        <a href={socialLinks.x} target="_blank" rel="noopener noreferrer" aria-label="X" className={`-m-2.5 p-2.5 hover:text-ink transition-colors ${focusRingLight}`}>
          <FiTwitter size={16} />
        </a>
      </div>
    </footer>
    </div>
  );
}
