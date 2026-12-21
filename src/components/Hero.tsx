import Nav from './Nav';
import { useContent } from '../i18n/content';

/** Abertura: o menu e o nome, em silêncio; a ilustração é o fundo fixo da página (ScrollBackground). */
export default function Hero() {
  const t = useContent();
  return (
    <header id="inicio" className="relative z-10 h-dvh min-h-[480px]">
      <Nav />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent px-[6vw] pb-[clamp(28px,6vh,72px)] pt-40">
        <h1 className="heading-condensed m-0 max-w-[9em] animate-rise text-display text-paper">Maria Clara Pereira</h1>
        <p className="m-0 mt-4 animate-rise text-[15px] tracking-[0.02em] text-bone/70 [animation-delay:150ms]">{t.hero.role}</p>
      </div>
    </header>
  );
}
