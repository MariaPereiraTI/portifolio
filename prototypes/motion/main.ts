import * as THREE from 'three';
import './style.css';
import trackfund from './trackfund3.webp';
import chainplay from './chainplay.webp';
import xiaolee from './xiaolee.mp4';

const EDGE = 0xd9f2b8;
const CUT = THREE.MathUtils.degToRad(16);
const along = new THREE.Vector2(Math.cos(CUT), Math.sin(CUT));
const normal = new THREE.Vector2(-Math.sin(CUT), Math.cos(CUT));

/* ---------- curvas ---------- */
const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
const span = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const outQuart = (v: number) => 1 - (1 - v) ** 4;
const inOut = (v: number) => (v < 0.5 ? 4 * v ** 3 : 1 - (-2 * v + 2) ** 3 / 2);
/** pseudoaleatório estável: a mesma cena em qualquer execução */
const rand = (i: number) => ((Math.sin(i * 91.7 + 13.3) * 43758.5453) % 1 + 1) % 1;

/* ---------- corte: divide um retângulo pela linha, preservando a textura ---------- */
type P = { x: number; y: number };
function halves(cx: number, cy: number, w: number, h: number) {
  const rect: P[] = [
    { x: cx - w / 2, y: cy - h / 2 },
    { x: cx + w / 2, y: cy - h / 2 },
    { x: cx + w / 2, y: cy + h / 2 },
    { x: cx - w / 2, y: cy + h / 2 },
  ];
  return [1, -1].map((side) => {
    const out: P[] = [];
    rect.forEach((a, i) => {
      const b = rect[(i + 1) % 4];
      const da = side * (a.x * normal.x + a.y * normal.y);
      const db = side * (b.x * normal.x + b.y * normal.y);
      if (da >= 0) out.push(a);
      if (da * db < 0) {
        const k = da / (da - db);
        out.push({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k });
      }
    });
    if (out.length < 3) return null;
    const pos: number[] = [];
    const uv: number[] = [];
    for (let i = 1; i < out.length - 1; i++) {
      for (const p of [out[0], out[i], out[i + 1]]) {
        pos.push(p.x - cx, p.y - cy, 0);
        uv.push((p.x - cx) / w + 0.5, (p.y - cy) / h + 0.5);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    return g;
  });
}

/* ---------- traço de luz ---------- */
function slashLine() {
  const group = new THREE.Group();
  const layers = [
    [0.05, 1],
    [0.22, 0.28],
    [0.7, 0.08],
  ].map(([thick, alpha]) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(1, thick).translate(0.5, 0, 0),
      new THREE.MeshBasicMaterial({ color: EDGE, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
    );
    m.userData.alpha = alpha;
    group.add(m);
    return m;
  });
  group.rotation.z = CUT;
  return {
    group,
    /** desenha da esquerda para a direita e depois apaga */
    set(length: number, draw: number, alpha: number) {
      group.position.set((-along.x * length) / 2, (-along.y * length) / 2, group.position.z);
      group.scale.x = Math.max(length * draw, 0.001);
      layers.forEach((m) => (m.material.opacity = m.userData.alpha * alpha));
      group.visible = alpha > 0.001 && draw > 0;
    },
  };
}

async function main() {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.querySelector<HTMLCanvasElement>('#scene')!;
  const record = new URLSearchParams(location.search).has('record');
  if (still) return document.body.classList.add('still');

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0c110d);
  const fog = new THREE.Fog(0x0c110d, 1, 100);
  scene.fog = fog;
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 400);
  const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));

  await document.fonts.load('900 200px Archivo');

  /* ---------- mídia ---------- */
  const video = document.createElement('video');
  Object.assign(video, { src: xiaolee, muted: true, loop: true, playsInline: true, preload: 'auto' });
  await new Promise((ok) => video.addEventListener('loadeddata', ok, { once: true }));
  const loader = new THREE.TextureLoader();
  const media: [THREE.Texture, number][] = [
    [new THREE.VideoTexture(video), video.videoWidth / video.videoHeight],
    ...(await Promise.all(
      [trackfund, chainplay].map(async (src): Promise<[THREE.Texture, number]> => {
        const t = await loader.loadAsync(src);
        return [t, t.image.width / t.image.height];
      })
    )),
  ];
  media.forEach(([t]) => (t.colorSpace = THREE.SRGBColorSpace));

  /* ---------- nome em volume ---------- */
  const glyphs = new Map<string, { tex: THREE.Texture; w: number }>();
  const SIZE = 256;
  const BOX = 320; // altura da textura de cada letra
  const UNIT = 1 / 100; // pixels de textura para unidades da cena
  function glyph(ch: string) {
    let g = glyphs.get(ch);
    if (g) return g;
    const c = document.createElement('canvas');
    const ctx = c.getContext('2d')!;
    const font = `900 ${SIZE}px Archivo`;
    ctx.font = font;
    const w = Math.ceil(ctx.measureText(ch).width * 0.66) + 12;
    c.width = w;
    c.height = BOX;
    ctx.font = font;
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.translate(w / 2, 0);
    ctx.scale(0.66, 1); // condensa como o eixo de largura da Archivo
    ctx.fillText(ch, 0, SIZE);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    glyphs.set(ch, (g = { tex, w }));
    return g;
  }

  const name = new THREE.Group();
  scene.add(name);
  type Piece = { obj: THREE.Group; x: number; y: number; side: number; i: number };
  let pieces: Piece[] = [];
  let nameW = 1;
  let nameH = 1;

  const DEPTH = 9;
  const paint = new Map<string, THREE.MeshBasicMaterial>();
  function material(ch: string, layer: number) {
    const id = ch + layer;
    let m = paint.get(id);
    if (!m) {
      const color =
        layer === 0 ? new THREE.Color(0xeef0e6) : new THREE.Color(0x6f8f62).lerp(new THREE.Color(0x1d2b22), layer / DEPTH);
      paint.set(id, (m = new THREE.MeshBasicMaterial({ map: glyph(ch).tex, color, alphaTest: 0.5, side: THREE.DoubleSide })));
    }
    return m;
  }

  function buildName(lines: string[]) {
    pieces.forEach((p) => (p.obj.children[0] as THREE.Mesh).geometry.dispose());
    name.clear();
    pieces = [];
    const lineH = 2.05;
    const widths = lines.map((l) => [...l].reduce((s, ch) => s + glyph(ch).w * UNIT, 0));
    nameW = Math.max(...widths);
    nameH = lines.length * lineH;
    let i = 0;
    lines.forEach((line, row) => {
      let x = -widths[row] / 2;
      const y = ((lines.length - 1) / 2 - row) * lineH;
      for (const ch of line) {
        const w = glyph(ch).w * UNIT;
        const cx = x + w / 2;
        x += w;
        if (ch === ' ') continue;
        halves(cx, y, w, BOX * UNIT).forEach((geo, s) => {
          if (!geo) return;
          const obj = new THREE.Group();
          for (let layer = 0; layer < DEPTH; layer++) {
            const mesh = new THREE.Mesh(geo, material(ch, layer));
            mesh.position.z = -layer * 0.055;
            obj.add(mesh);
          }
          name.add(obj);
          pieces.push({ obj, x: cx, y, side: s === 0 ? 1 : -1, i });
        });
        i++;
      }
    });
  }

  /* ---------- traço, faíscas e projetos ---------- */
  const slash = slashLine();
  slash.group.position.z = 0.3;
  scene.add(slash.group);

  const COUNT = 260;
  const sparkPos = new Float32Array(COUNT * 3);
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
  const sparks = new THREE.Points(
    sparkGeo,
    new THREE.PointsMaterial({ color: EDGE, size: 0.11, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  sparks.frustumCulled = false;
  scene.add(sparks);

  const projects = media.map(([map, ratio], index) => {
    const h = 10;
    const w = h * ratio;
    const group = new THREE.Group();
    const parts = halves(0, 0, w, h).map((geo, s) => {
      const mesh = new THREE.Mesh(geo!, new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide }));
      group.add(mesh);
      return { mesh, side: s === 0 ? 1 : -1 };
    });
    const line = slashLine();
    line.group.position.z = 0.05;
    group.add(line.group);
    group.position.z = -34 * (index + 1);
    scene.add(group);
    return { group, parts, line, w, h, dist: 20 };
  });

  /* ---------- enquadramento ---------- */
  let dist = 20;
  let narrow = false;
  function resize() {
    const width = innerWidth;
    const height = innerHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    narrow = width <= 760;
    buildName(narrow ? ['MARIA', 'CLARA', 'PEREIRA'] : ['MARIA CLARA', 'PEREIRA']);
    dist = Math.max(nameW / 0.86 / (2 * tan * camera.aspect), nameH / 0.62 / (2 * tan));
    projects.forEach((p) => {
      p.dist = Math.max(p.w / (narrow ? 0.86 : 0.5) / (2 * tan * camera.aspect), p.h / (narrow ? 0.52 : p.w < p.h ? 0.82 : 0.72) / (2 * tan));
      const viewH = 2 * tan * p.dist;
      p.group.position.x = narrow ? 0 : viewH * camera.aspect * 0.18;
      p.group.position.y = narrow ? viewH * 0.17 : 0;
    });
  }

  /* quando a câmera chega (in) e sai (out) de cada projeto, em fração da rolagem */
  const stops = [
    { in: 0.3, out: 0.45 },
    { in: 0.58, out: 0.73 },
    { in: 0.86, out: 2 },
  ];
  const captions = [...document.querySelectorAll<HTMLElement>('.caption')];
  const intro = document.querySelector<HTMLElement>('.intro')!;
  const pointer = { x: 0, y: 0 };

  function cameraZ(p: number) {
    const keys: [number, number][] = [[0, dist], [0.05, dist]];
    projects.forEach((pr, i) => {
      const z = pr.group.position.z + pr.dist;
      keys.push([stops[i].in, z], [Math.min(stops[i].out, 1), z]);
    });
    const n = keys.findIndex(([k]) => p <= k);
    if (n <= 0) return keys[n < 0 ? keys.length - 1 : 0][1];
    const [a, za] = keys[n - 1];
    const [b, zb] = keys[n];
    return za + (zb - za) * inOut(span(p, a, b));
  }

  /** A cena é função só do tempo (abertura) e da rolagem: dá para gravar quadro a quadro. */
  function render(t: number, p: number) {
    const open = inOut(span(p, 0.03, 0.22));
    const reach = nameW * 1.6;

    /* abertura: traço de luz, faíscas e letras que chegam girando */
    pieces.forEach(({ obj, x, y, side, i }) => {
      const k = outQuart(span(t, 0.5 + i * 0.045, 1.6 + i * 0.045));
      const away = 1 - k;
      const settle = 0.09 * outQuart(span(t, 1.75, 2.1)); // o corte "abre" o nome já montado
      const slide = side * (settle + open * nameW * 0.75);
      const lift = side * (settle * 0.6 + open * nameH * 1.1);
      obj.position.set(
        x + along.x * slide + normal.x * lift + away * (rand(i) - 0.5) * 16,
        y + along.y * slide + normal.y * lift + away * (rand(i + 7) - 0.5) * 12,
        away * (rand(i + 3) * 18 - 6) + open * side * 3
      );
      obj.rotation.set(
        away * (rand(i + 1) - 0.5) * 5 + open * side * -0.9,
        away * (rand(i + 2) - 0.5) * 6 + open * side * 0.5,
        away * (rand(i + 4) - 0.5) * 2 + open * side * 0.25
      );
      obj.visible = t > 0.5 + i * 0.045;
    });
    name.visible = p < 0.3;

    const first = span(t, 1.62, 1.85);
    const again = span(p, 0.008, 0.05);
    if (p > 0.008) slash.set(reach, outQuart(again), 1 - span(p, 0.08, 0.16));
    else if (t < 1.4) slash.set(reach, outQuart(span(t, 0.1, 0.45)), 1 - span(t, 0.55, 1.1));
    else slash.set(reach, outQuart(first), 1 - span(t, 1.9, 2.5));

    const age = p > 0.015 ? span(p, 0.015, 0.2) * 1.6 : t - (t < 1.4 ? 0.3 : 1.72);
    sparks.visible = age > 0 && age < 1.2 && p < 0.25;
    (sparks.material as THREE.PointsMaterial).opacity = 1 - span(age, 0.3, 1.2);
    for (let i = 0; i < COUNT; i++) {
      const u = (rand(i) - 0.5) * nameW * 1.3;
      const v = (rand(i + 500) - 0.5) * 14;
      const slow = (1 - Math.exp(-3 * Math.max(age, 0))) / 3;
      sparkPos[i * 3] = along.x * u + (normal.x * v + along.x * 4) * slow;
      sparkPos[i * 3 + 1] = along.y * u + (normal.y * v + along.y * 4) * slow - 2.5 * age * age;
      sparkPos[i * 3 + 2] = (rand(i + 900) - 0.5) * 12 * slow + 0.2;
    }
    sparkGeo.attributes.position.needsUpdate = true;

    /* projetos: chegam partidos, fecham o corte e se abrem na saída */
    projects.forEach((pr, i) => {
      const { in: a, out: b } = stops[i];
      const arrive = outQuart(span(p, a - 0.1, a + 0.015));
      const leave = inOut(span(p, b, b + 0.09));
      const split = 1 - arrive + leave;
      pr.group.visible = p > a - 0.14 && p < b + 0.1;
      pr.parts.forEach(({ mesh, side }) => {
        const d = side * split;
        mesh.position.set(along.x * d * pr.w * 1.1, along.y * d * pr.w * 1.1 + normal.y * d * pr.h * 0.35, d * 2);
        mesh.rotation.set(-d * 0.45, d * 0.55, d * 0.12);
      });
      /* giro leve enquanto o projeto está em cena */
      pr.group.rotation.y = (narrow ? 0 : -0.16) + (span(p, a - 0.1, b) - 0.6) * 0.12 + pointer.x * 0.12;
      pr.group.rotation.x = pointer.y * 0.08;
      pr.line.set(pr.w * 1.8, outQuart(span(p, a - 0.03, a + 0.01)), 1 - span(p, a + 0.01, a + 0.05));

      const shown = span(p, a - 0.035, a + 0.01) * (1 - span(p, b, b + 0.035));
      captions[i].style.opacity = String(shown);
      captions[i].style.visibility = shown > 0.01 ? 'visible' : 'hidden';
    });

    const introAlpha = span(t, 1.9, 2.4) * (1 - span(p, 0.01, 0.06));
    intro.style.opacity = String(introAlpha);
    intro.style.visibility = introAlpha > 0.01 ? 'visible' : 'hidden';

    camera.position.set(pointer.x * 1.6, -pointer.y * 1.1, cameraZ(p) + (1 - outQuart(span(t, 0, 2.6))) * 5);
    camera.lookAt(0, 0, camera.position.z - dist);
    camera.position.x *= 0.6;
    /* névoa relativa ao plano em foco: o que está longe some no escuro */
    fog.near = Math.max(dist, ...projects.map((pr) => pr.dist)) + 3;
    fog.far = fog.near + 24;
    renderer.render(scene, camera);
  }

  resize();
  addEventListener('resize', resize);

  if (record) {
    (window as unknown as { frame: (t: number, p: number, v: number) => Promise<void> }).frame = async (t, p, v) => {
      if (Math.abs(video.currentTime - v) > 0.001) {
        await new Promise((ok) => {
          video.addEventListener('seeked', ok, { once: true });
          video.currentTime = v;
        });
      }
      media[0][0].needsUpdate = true;
      render(t, p);
    };
    return;
  }

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    pointer.x = e.clientX / innerWidth - 0.5;
    pointer.y = e.clientY / innerHeight - 0.5;
  });
  const progress = () => clamp(scrollY / (document.documentElement.scrollHeight - innerHeight));
  let start = performance.now();
  let last = start;
  let p = progress();
  document.querySelector('#replay')!.addEventListener('click', () => {
    scrollTo(0, 0);
    p = 0;
    start = performance.now();
  });
  renderer.setAnimationLoop((now) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    p += (progress() - p) * (1 - Math.exp(-dt * 9)); // rolagem amortecida
    if (p > 0.18 && p < 0.55) {
      if (video.paused) video.play().catch(() => {});
    } else video.pause();
    render((now - start) / 1000, p);
  });
}

main().catch((error) => {
  console.error(error);
  document.body.classList.add('still');
});
