import { useEffect, type RefObject } from 'react';

/**
 * Toca o vídeo, do início, sempre que `trackRef` entra na tela, e pausa ao sair.
 * O vídeo roda a 24 fps como um vídeo comum e termina parado no último quadro.
 * Com movimento reduzido, mostra só o último quadro.
 */
export function useVideoOnEnter(videoRef: RefObject<HTMLVideoElement>, trackRef: RefObject<HTMLElement>, src: string) {
  useEffect(() => {
    const video = videoRef.current!;
    const track = trackRef.current!;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let loaded = false;
    let visible = false;

    const showLastFrame = () => {
      video.currentTime = Math.max(video.duration - 0.05, 0);
    };

    const load = () => {
      if (loaded) return;
      loaded = true;
      video.muted = true;
      video.preload = 'auto'; // com 'none' o navegador nunca baixa os dados
      video.src = src;
      if (reduced) video.addEventListener('loadedmetadata', showLastFrame, { once: true });
    };

    const play = () => {
      if (reduced || !visible) return;
      if (video.ended || video.currentTime > 0) video.currentTime = 0;
      video.play().catch(() => {}); // o navegador pode recusar; o pôster continua à mostra
    };

    /* começa a baixar um pouco antes de a seção chegar */
    const near = new IntersectionObserver(([entry]) => entry.isIntersecting && load(), { rootMargin: '100% 0px' });
    const view = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          load();
          if (video.readyState >= 2) play();
          else video.addEventListener('canplay', play, { once: true });
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );
    near.observe(track);
    view.observe(track);

    return () => {
      near.disconnect();
      view.disconnect();
      video.pause();
      video.removeAttribute('src');
      video.load();
    };
  }, [videoRef, trackRef, src]);
}
