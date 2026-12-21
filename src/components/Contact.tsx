import { FiMail, FiLinkedin, FiGithub, FiTwitter } from 'react-icons/fi';
import { socialLinks } from '../data/socialLinks';
import Reveal from './Reveal';
import Section from './Section';
import { darkIconButton, focusRing } from '../lib/interaction';
import { useContent } from '../i18n/content';

const ghostLink = `inline-flex items-center justify-center gap-2 px-7 py-4 font-medium text-sm no-underline ${darkIconButton}`;

export default function Contact() {
  const t = useContent();

  return (
    <Section id="contato">
      <Reveal>
        <h2 className="heading-condensed m-0 mb-8 max-w-[9em] text-display text-paper">
          {t.contact.title}
        </h2>
        <p className="m-0 mb-12 max-w-[30em] text-lead text-bone/70">{t.contact.subtitle}</p>
        <a
          href={`mailto:${socialLinks.email}`}
          className={`group inline-flex items-center gap-3 break-all text-[clamp(17px,2vw,26px)] font-bold text-paper no-underline decoration-sage underline-offset-[10px] hover:underline ${focusRing}`}
        >
          <FiMail aria-hidden="true" className="shrink-0" />
          <span>{socialLinks.email}</span>
        </a>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className={ghostLink}>
            <FiLinkedin aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className={ghostLink}>
            <FiGithub aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a href={socialLinks.x} target="_blank" rel="noopener noreferrer" className={ghostLink}>
            <FiTwitter aria-hidden="true" />
            <span>X</span>
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
