import Nav from './Nav';

/** Abertura: uma tela só com o menu; a animação aparece no fundo fixo da página (ScrollBackground). */
export default function Hero() {
  return (
    <header id="inicio" className="relative z-10 h-dvh min-h-[480px]">
      <h1 className="sr-only">Maria Clara Pereira</h1>
      <Nav />
    </header>
  );
}
