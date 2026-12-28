import { useContent } from '../i18n/content';
import { focusRing } from '../lib/interaction';

/**
 * Abertura: nome, o que faço e uma ação. A personagem ocupa a direita (ver ScrollBackground),
 * o texto fica na coluna calma da esquerda.
 */
export default function Hero() {
  const t = useContent();
  return (
    <header id="inicio" className="relative z-10 h-dvh min-h-[560px]">
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/45 to-transparent px-[6vw] pb-[clamp(28px,6vh,64px)] pt-44">
        <h1 className="heading-condensed m-0 max-w-[8em] animate-rise text-display text-paper">Maria Clara Pereira</h1>
        <p className="m-0 mt-5 animate-rise text-[18px] text-bone/85 [animation-delay:150ms]">{t.hero.role}</p>

        <div className="mt-8 flex flex-wrap items-end gap-x-12 gap-y-6 animate-rise [animation-delay:300ms]">
          <a
            href="#projetos"
            className={`inline-flex h-12 items-center bg-paper px-6 text-[15px] font-semibold text-ink no-underline transition-[transform,background-color] duration-150 ease-out-strong hover:bg-bone active:scale-[0.97] ${focusRing}`}
          >
            {t.hero.viewProjects}
          </a>
          <dl className="m-0 flex flex-wrap gap-x-10 gap-y-3 text-[14px]">
            <div>
              <dt className="text-sage">{t.hero.status}</dt>
              <dd className="m-0 mt-0.5 text-paper">{t.hero.statusValue}</dd>
            </div>
            <div>
              <dt className="text-sage">{t.hero.education}</dt>
              <dd className="m-0 mt-0.5 text-paper">{t.hero.educationValue}</dd>
            </div>
          </dl>
        </div>
      </div>
    </header>
  );
}
