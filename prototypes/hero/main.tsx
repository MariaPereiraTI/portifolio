import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom/client';
import { Golpe, Repouso, Fenda } from './variants';
import './styles.css';
import './picker.css';

const variants = [
  { name: 'Golpe', View: Golpe },
  { name: 'Repouso', View: Repouso },
  { name: 'Fenda', View: Fenda },
];

const requested = Number(new URLSearchParams(location.search).get('v'));

function Harness() {
  const [current, setCurrent] = useState(requested >= 1 && requested <= variants.length ? requested - 1 : 0);
  const [run, setRun] = useState(0);
  const [ready, setReady] = useState(false);
  const picker = useRef<HTMLElement>(null);
  const highlight = useRef<HTMLSpanElement>(null);

  const select = useCallback((i: number) => {
    setCurrent(i);
    const url = new URL(location.href);
    url.searchParams.set('v', String(i + 1));
    history.replaceState(null, '', url);
  }, []);

  useLayoutEffect(() => {
    const move = () => {
      const el = picker.current?.querySelectorAll<HTMLElement>('.proto-picker-item')[current];
      if (!el || !highlight.current) return;
      highlight.current.style.width = `${el.offsetWidth}px`;
      highlight.current.style.transform = `translateX(${el.offsetLeft}px)`;
    };
    move();
    addEventListener('resize', move);
    return () => removeEventListener('resize', move);
  }, [current]);

  useEffect(() => {
    requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const num = Number(e.key);
      if (num >= 1 && num <= variants.length) select(num - 1);
      else if (e.key === 'ArrowRight') select((current + 1) % variants.length);
      else if (e.key === 'ArrowLeft') select((current - 1 + variants.length) % variants.length);
      else if (e.key === 'r' || e.key === 'R') setRun((r) => r + 1);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [current, select]);

  const { View } = variants[current];

  return (
    <>
      <main key={`${current}-${run}`}>
        <View />
      </main>
      <nav ref={picker} className="proto-picker" aria-label="Prototype variants" data-ready={ready ? '' : undefined}>
        <span ref={highlight} className="proto-picker-highlight" aria-hidden="true" />
        {variants.map((v, i) => (
          <button
            key={v.name}
            className="proto-picker-item"
            data-active={i === current ? '' : undefined}
            aria-current={i === current ? 'true' : undefined}
            onClick={() => select(i)}
          >
            {v.name}
          </button>
        ))}
        <span className="proto-picker-divider" aria-hidden="true" />
        <button
          className="proto-picker-item proto-picker-replay"
          aria-label="Replay animation (R)"
          onClick={() => setRun((r) => r + 1)}
        >
          ↻
        </button>
      </nav>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(<Harness />);
