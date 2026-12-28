import { useEffect, useState } from 'react';
import LanguageSwitcher from './LanguageSwitcher';
import { focusRing } from '../lib/interaction';
import { useContent } from '../i18n/content';

const link = `no-underline transition-colors duration-200 ${focusRing}`;
/** sublinhado que se desenha ao passar o mouse e fica marcado na seção ativa */
const draw =
  'bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size,color] duration-300 ease-out-strong hover:bg-[length:100%_1px]';

const SECTIONS = ['projetos', 'sobre', 'trajetoria'];

/** Menu fixo: some ao rolar para baixo, volta ao rolar para cima, e marca a seção em que você está. */
export default function Nav() {
  const t = useContent();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setSolid(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > innerHeight * 0.6 && y > last);
        last = y;
      }
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const nodes = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  const links = [
    { id: 'projetos', label: t.nav.projects },
    { id: 'sobre', label: t.nav.about },
    { id: 'trajetoria', label: t.nav.experience },
  ];

  return (
    <nav
      aria-label={t.nav.mainNav}
      className={`fixed inset-x-0 top-0 z-30 transition-[transform,background-color,backdrop-filter] duration-300 ease-out-strong ${
        hidden && !open ? '-translate-y-full' : 'translate-y-0'
      } ${solid || open ? 'bg-ink/75 backdrop-blur-md' : 'bg-gradient-to-b from-ink/80 to-transparent'}`}
    >
      <div className="flex items-center justify-between gap-4 px-[5vw] py-3 text-[15px]">
        <a href="#inicio" aria-label={t.nav.home} className={`${link} text-paper hover:text-sage`}>
          @ZeninnDev
        </a>
        <div className="flex items-center gap-3 md:gap-7">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              aria-current={active === l.id ? 'true' : undefined}
              className={`hidden md:inline ${link} ${draw} ${active === l.id ? 'bg-[length:100%_1px] text-paper' : 'text-bone/80 hover:text-paper'}`}
            >
              {l.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="hero-mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            className={`md:hidden h-11 px-2 text-paper transition-transform duration-150 ease-out-strong active:scale-[0.97] ${focusRing}`}
          >
            Menu
          </button>
          <LanguageSwitcher />
          <a
            href="#contato"
            className={`inline-flex h-11 items-center bg-paper px-4 font-semibold text-ink no-underline transition-transform duration-150 ease-out-strong active:scale-[0.97] ${focusRing}`}
          >
            {t.nav.contact}
          </a>
        </div>
      </div>
      <div
        id="hero-mobile-menu"
        className={`md:hidden flex flex-col px-[5vw] transition-[opacity,transform,visibility] duration-200 ease-out-strong ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'
        }`}
      >
        {links.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            onClick={() => setOpen(false)}
            className={`flex min-h-[48px] items-center border-t border-paper/15 text-paper ${link}`}
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
