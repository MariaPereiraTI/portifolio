import { FiMail, FiLinkedin, FiGithub, FiTwitter } from 'react-icons/fi';
import { socialLinks } from '../data/socialLinks';
import RevealGroup from './RevealGroup';
import { step } from '../lib/stagger';
import Section from './Section';
import { focusRingLight } from '../lib/interaction';
import { useContent } from '../i18n/content';

/** sublinhado que se desenha da esquerda para a direita ao passar o mouse */
const linkDraw =
  'bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat pb-2 transition-[background-size] duration-500 ease-out-strong hover:bg-[length:100%_1px]';

const ghostLink = `inline-flex items-center justify-center gap-2 border border-ink/35 px-7 py-4 text-sm font-medium text-ink no-underline transition-[background-color,color,transform] duration-200 ease-out-strong hover:bg-ink hover:text-paper active:scale-[0.97] ${focusRingLight}`;

export default function Contact() {
  const t = useContent();

  return (
    <Section id="contato" className="bg-paper text-ink">
      <RevealGroup>
        <h2 className="heading-condensed m-0 mb-8 max-w-[9em] text-display text-ink">
          <span className="mask-line block overflow-hidden pb-[0.14em] -mb-[0.14em]">
            <span>{t.contact.title}</span>
          </span>
        </h2>
        <p style={step(2)} className="reveal-item m-0 mb-12 max-w-[30em] text-lead text-ink/75">
          {t.contact.subtitle}
        </p>
        <a
          href={`mailto:${socialLinks.email}`}
          className={`group inline-flex items-center gap-3 break-all text-[clamp(17px,2vw,26px)] font-bold text-ink no-underline ${linkDraw} ${focusRingLight}`}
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
      </RevealGroup>
    </Section>
  );
}
