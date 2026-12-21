import { useRef } from 'react';
import { useVideoOnEnter } from '../hooks/useVideoOnEnter';
import { poster, swordSrc } from '../lib/swordVideo';

/** Fundo de seção: o vídeo toca quando a seção entra na tela; escurecido para o texto ler bem. */
export default function VideoBackground() {
  const track = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  useVideoOnEnter(video, track, swordSrc);

  return (
    <div ref={track} aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none [overflow:clip]">
      <div className="sticky top-0 h-dvh">
        <video
          ref={video}
          poster={poster}
          muted
          playsInline
          preload="none"
          className="block w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/70" />
      </div>
    </div>
  );
}
