import { useSyncExternalStore } from 'react';
import { content } from '../../src/i18n/content';
import Blade, { type Pose } from '../../src/components/Blade';
import photo from './perfil.webp';

const t = content.pt.hero;
const alt = 'Foto de Maria Clara Pereira';

const query = matchMedia('(max-width: 760px)');
function useNarrow() {
  return useSyncExternalStore(
    (onChange) => {
      query.addEventListener('change', onChange);
      return () => query.removeEventListener('change', onChange);
    },
    () => query.matches
  );
}

function Nav() {
  return (
    <nav className="nav" aria-label="Principal">
      <span>@ZeninnDev</span>
      <span className="nav-links">
        <a href="#projetos">Projetos</a>
        <a href="#sobre">Sobre</a>
        <a href="#contato">Contato</a>
      </span>
    </nav>
  );
}

function Actions() {
  return (
    <div className="actions">
      <a className="btn btn-solid" href="#projetos">
        {t.viewProjects}
      </a>
      <a className="btn" href="#contato">
        {t.getInTouch}
      </a>
    </div>
  );
}

/* Poses fora dos componentes: a referência precisa ser estável. */
const golpe = {
  wide: {
    from: { x: 0.75, y: 0.75, len: 0.8, angle: -2.2, roll: 1.4 },
    rest: { x: 0.083, y: 0, len: 0.66, angle: -1.95, roll: 0.25 },
  },
  narrow: {
    from: { x: 0.9, y: 0.6, len: 1.2, angle: -2.4, roll: 1.4 },
    rest: { x: 0, y: 0.02, len: 1.1, angle: -2.81, roll: 0.25 },
  },
} satisfies Record<string, { from: Pose; rest: Pose }>;

/** O corte é o acontecimento: a lâmina passa e abre a foto. */
export function Golpe() {
  const pose = golpe[useNarrow() ? 'narrow' : 'wide'];
  return (
    <header className="hero golpe">
      <Nav />
      <div className="golpe-photo">
        <img src={photo} alt={alt} />
      </div>
      <Blade from={pose.from} rest={pose.rest} duration={950} />
      <div className="golpe-text">
        <h1>
          Maria Clara
          <br />
          Pereira
        </h1>
        <p>{t.role}</p>
        <Actions />
      </div>
    </header>
  );
}

const repouso = {
  wide: {
    from: { x: 0.24, y: 0.1, len: 0.72, angle: 0.95, roll: -1.2 },
    rest: { x: 0.22, y: 0.02, len: 0.66, angle: 1.02, roll: 0.35 },
  },
  narrow: {
    from: { x: 0.2, y: 0.24, len: 1, angle: 0.55, roll: -1.2 },
    rest: { x: 0.04, y: 0.2, len: 0.96, angle: 0.62, roll: 0.35 },
  },
} satisfies Record<string, { from: Pose; rest: Pose }>;

/** A lâmina é um objeto em exposição: calma, reage ao ponteiro. */
export function Repouso() {
  const pose = repouso[useNarrow() ? 'narrow' : 'wide'];
  return (
    <header className="hero repouso">
      <Nav />
      <Blade from={pose.from} rest={pose.rest} duration={1200} follow />
      <div className="repouso-text">
        <img src={photo} alt={alt} />
        <h1>
          Maria Clara
          <br />
          Pereira
        </h1>
        <p>
          {t.role}. {t.statusValue}.
        </p>
        <Actions />
      </div>
    </header>
  );
}

const fenda = {
  wide: {
    from: { x: -1.1, y: -0.12, len: 0.9, angle: 0.11, roll: 1.5 },
    rest: { x: 0, y: 0, len: 0.94, angle: 0.11, roll: 0.2 },
  },
  narrow: {
    from: { x: -1.4, y: -0.1, len: 1.15, angle: 0.11, roll: 1.5 },
    rest: { x: 0, y: 0, len: 1.08, angle: 0.11, roll: 0.2 },
  },
} satisfies Record<string, { from: Pose; rest: Pose }>;

function Name() {
  return (
    <>
      <span>Maria</span>
      <span>Clara</span>
      <span>Pereira</span>
    </>
  );
}

/** A tipografia é o alvo: o nome é cortado ao meio e a lâmina fica na fenda. */
export function Fenda() {
  const pose = fenda[useNarrow() ? 'narrow' : 'wide'];
  return (
    <header className="hero fenda">
      <Nav />
      <div className="fenda-stage">
        <h1 aria-label="Maria Clara Pereira">
          <span className="half top" aria-hidden="true">
            <Name />
          </span>
          <span className="half bottom" aria-hidden="true">
            <Name />
          </span>
        </h1>
        <Blade from={pose.from} rest={pose.rest} duration={900} />
      </div>
      <div className="fenda-foot">
        <img src={photo} alt={alt} />
        <p>
          {t.role}. {t.statusValue}.
        </p>
        <Actions />
      </div>
    </header>
  );
}
