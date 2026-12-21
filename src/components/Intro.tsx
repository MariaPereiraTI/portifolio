import { FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi';
import { socialLinks } from '../data/socialLinks';
import { darkIconButton, focusRing } from '../lib/interaction';
import { useContent } from '../i18n/content';

/** Bio, formação, status e redes: o que vem logo depois da abertura. */
export default function Intro() {
  const t = useContent();

  const links = [
    { Icon: FiGithub, label: 'GitHub', href: socialLinks.github },
    { Icon: FiLinkedin, label: 'LinkedIn', href: socialLinks.linkedin },
    { Icon: FiTwitter, label: 'X', href: socialLinks.x },
    { Icon: FiMail, label: t.hero.emailLabel, href: `mailto:${socialLinks.email}` },
  ];

  return (
    <div className="snap-point relative z-10 text-paper px-[5vw] py-24 min-h-dvh flex flex-col justify-center">
      <div className="grid gap-12 md:grid-cols-[1.6fr_1fr] md:gap-20">
        <p className="m-0 max-w-[30em] text-[clamp(20px,2.2vw,30px)] leading-[1.5]">
          {t.hero.bioBefore}
          <a
            href="https://paradevs.io/software-house"
            className={`text-paper font-semibold underline decoration-olive underline-offset-4 ${focusRing}`}
          >
            ParaDevs
          </a>
          {t.hero.bioAfter}
        </p>
        <div className="flex flex-col gap-6 text-[15px]">
          <dl className="m-0 flex flex-col gap-4">
            <div>
              <dt className="text-sage">{t.hero.education}</dt>
              <dd className="m-0 mt-1">{t.hero.educationValue}</dd>
            </div>
            <div>
              <dt className="text-sage">{t.hero.status}</dt>
              <dd className="m-0 mt-1">{t.hero.statusValue}</dd>
            </div>
          </dl>
          <div className="flex gap-2">
            {links.map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className={`w-11 h-11 flex items-center justify-center ${darkIconButton}`}
              >
                <Icon size={18} aria-hidden="true" />
              </a>
            ))}
          </div>
          <span lang="ja" aria-hidden="true" className="tracking-[0.3em] text-sage text-xs" style={{ fontFamily: "'Noto Sans JP', sans-serif" }}>
            ソフトウェアエンジニア
          </span>
        </div>
      </div>
    </div>
  );
}
