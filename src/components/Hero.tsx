import { useRef } from 'react';
import Nav from './Nav';
import { useVideoOnEnter } from '../hooks/useVideoOnEnter';
import { poster, swordSrc } from '../lib/swordVideo';

/** Abertura: o vídeo toca assim que a página abre e termina parado no último quadro. */
export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  useVideoOnEnter(video, section, swordSrc);

  return (
    <header ref={section} id="inicio" className="relative z-10 h-dvh min-h-[480px] overflow-hidden bg-[#0b0f0d] text-paper">
      <h1 className="sr-only">Maria Clara Pereira</h1>
      <Nav />
      <video
        ref={video}
        poster={poster}
        aria-hidden="true"
        muted
        playsInline
        preload="auto"
        className="block w-full h-full object-cover max-md:object-contain max-md:scale-[1.8]"
      />
    </header>
  );
}
