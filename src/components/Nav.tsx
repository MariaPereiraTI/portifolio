import { useEffect, useState } from 'react';
import LanguageSwitcher from './LanguageSwitcher';
import { focusRing } from '../lib/interaction';
import { useContent } from '../i18n/content';

const link = `no-underline text-paper hover:text-sage transition-colors duration-200 ${focusRing}`;
/** sublinhado que se desenha ao passar o mouse, só nos links do topo */
const draw =
  'bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size,color] duration-300 ease-out-strong hover:bg-[length:100%_1px]';

export default function Nav() {
  const t = useContent();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  const links = [
    { href: '#sobre', label: t.nav.about },
    { href: '#projetos', label: t.nav.projects },
    { href: '#skills', label: t.nav.skills },
    { href: '#experiencia', label: t.nav.experience },
  ];

  return (
    <nav aria-label={t.nav.mainNav} className="absolute inset-x-0 top-0 z-20 bg-gradient-to-b from-ink/80 to-transparent">
      <div className="flex items-center justify-between gap-4 px-[5vw] py-4 text-[15px]">
        <a href="#inicio" aria-label={t.nav.home} className={link}>
          @ZeninnDev
        </a>
        <div className="flex items-center gap-3 md:gap-7">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={`hidden md:inline ${link} ${draw}`}>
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
            className={`inline-flex items-center h-11 px-4 bg-paper text-ink font-semibold no-underline transition-transform duration-150 ease-out-strong active:scale-[0.97] ${focusRing}`}
          >
            {t.nav.contact}
          </a>
        </div>
      </div>
      <div
        id="hero-mobile-menu"
        className={`md:hidden flex flex-col bg-ink px-[5vw] transition-[opacity,transform,visibility] duration-200 ease-out-strong ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'
        }`}
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className={`min-h-[44px] flex items-center border-t border-night ${link}`}
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
