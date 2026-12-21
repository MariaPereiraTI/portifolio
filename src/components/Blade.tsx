import { useEffect, useRef, useState } from 'react';

/** Posição em frações da área: x/y de -0.5 a 0.5 (y para cima), len em frações da largura. */
export interface Pose {
  x: number;
  y: number;
  len: number;
  /** radianos, ou uma linha da área (frações da largura e da altura) que desce para a esquerda */
  angle: number | { dx: number; dy: number };
  /** giro no próprio eixo: revela o chanfro */
  roll?: number;
}

interface BladeProps {
  rest: Pose;
  from?: Pose;
  duration?: number;
  /** inclina levemente a lâmina conforme o ponteiro */
  follow?: boolean;
}

/**
 * Lâmina original: um gume, ponta inclinada e cabo com pontos de sutura.
 * three.js é carregado depois do texto. Só renderiza quando algo muda.
 */
export default function Blade({ rest, from, duration = 1100, follow }: BladeProps) {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import('three');
      const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js');
      if (disposed) return;

      let renderer: import('three').WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        setFailed(true);
        return;
      }
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
      scene.environment = env.texture;
      const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 200);
      camera.position.z = 40;

      const key = new THREE.DirectionalLight(0xdff5c8, 2.2);
      key.position.set(-6, 8, 10);
      const rim = new THREE.DirectionalLight(0x6f9e62, 3);
      rim.position.set(8, -6, 4);
      scene.add(key, rim);

      const steel = new THREE.MeshStandardMaterial({ color: 0xcfd6cf, metalness: 1, roughness: 0.22 });
      const darkSteel = new THREE.MeshStandardMaterial({ color: 0x5d6b60, metalness: 1, roughness: 0.42 });
      const wrap = new THREE.MeshStandardMaterial({ color: 0x1d2b22, metalness: 0.1, roughness: 0.85 });
      const thread = new THREE.MeshStandardMaterial({ color: 0xa8b89a, metalness: 0.2, roughness: 0.6 });

      // Modelo com 10 unidades de comprimento, centrado na origem, ponta em +x.
      const blade = new THREE.Group();
      const outline = new THREE.Shape();
      outline.moveTo(-2, -0.3);
      outline.quadraticCurveTo(1.5, -0.55, 4.1, -0.34);
      outline.lineTo(5, 0.42);
      outline.lineTo(-2, 0.3);
      outline.closePath();
      const body = new THREE.Mesh(
        new THREE.ExtrudeGeometry(outline, {
          depth: 0.04,
          bevelEnabled: true,
          bevelThickness: 0.07,
          bevelSize: 0.09,
          bevelSegments: 1,
          curveSegments: 40,
        }),
        steel
      );
      body.position.z = -0.02;

      const spine = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.07, 0.22), darkSteel);
      spine.position.set(0.8, 0.14, 0);

      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.05, 0.42), darkSteel);
      guard.position.x = -2.08;

      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 2.8, 24), wrap);
      grip.rotation.z = Math.PI / 2;
      grip.position.x = -3.55;

      const pommel = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.2, 24), darkSteel);
      pommel.rotation.z = Math.PI / 2;
      pommel.position.x = -5;

      const stitch = new THREE.BoxGeometry(0.07, 0.56, 0.07);
      for (let i = 0; i < 7; i++) {
        const s = new THREE.Mesh(stitch, thread);
        s.position.set(-4.7 + i * 0.38, 0, 0.24);
        s.rotation.z = i % 2 ? 0.55 : -0.55;
        blade.add(s);
      }
      blade.add(body, spine, guard, grip, pommel);
      scene.add(blade);

      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const start = performance.now();
      const pointer = { x: 0, y: 0 };
      const eased = { x: 0, y: 0 };
      let frame = 0;
      let visible = true;
      let width = 1;
      let height = 1;

      const draw = (now: number) => {
        frame = 0;
        const t = reduced || !from ? 1 : Math.min((now - start) / duration, 1);
        const k = 1 - Math.pow(1 - t, 4);
        const a = from ?? rest;
        const mix = (p: number, q: number) => p + (q - p) * k;

        eased.x += (pointer.x - eased.x) * 0.07;
        eased.y += (pointer.y - eased.y) * 0.07;

        const worldH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        const worldW = worldH * camera.aspect;
        const angleOf = (p: Pose) =>
          typeof p.angle === 'number' ? p.angle : Math.atan2(-p.angle.dy * worldH, -p.angle.dx * worldW);
        blade.position.set(mix(a.x, rest.x) * worldW, mix(a.y, rest.y) * worldH, 0);
        blade.scale.setScalar((mix(a.len, rest.len) * worldW) / 10);
        blade.rotation.set(0, 0, mix(angleOf(a), angleOf(rest)) + eased.x * 0.04);
        blade.rotateX(mix(a.roll ?? 0, rest.roll ?? 0) + eased.x * 0.5 + eased.y * 0.3);
        renderer.render(scene, camera);

        const settling = Math.abs(pointer.x - eased.x) + Math.abs(pointer.y - eased.y) > 0.002;
        if (t < 1 || settling) request();
      };
      const request = () => {
        if (!frame && visible) frame = requestAnimationFrame(draw);
      };

      const resize = new ResizeObserver(() => {
        width = el.clientWidth || 1;
        height = el.clientHeight || 1;
        renderer.setSize(width, height);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        request();
      });
      resize.observe(el);

      const view = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        request();
      });
      view.observe(el);

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        pointer.x = e.clientX / innerWidth - 0.5;
        pointer.y = e.clientY / innerHeight - 0.5;
        request();
      };
      if (follow && !reduced) addEventListener('pointermove', onMove);

      cleanup = () => {
        cancelAnimationFrame(frame);
        resize.disconnect();
        view.disconnect();
        removeEventListener('pointermove', onMove);
        scene.traverse((o) => {
          if (o instanceof THREE.Mesh) o.geometry.dispose();
        });
        [steel, darkSteel, wrap, thread].forEach((m) => m.dispose());
        env.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
        renderer.domElement.remove();
      };
    })().catch(() => setFailed(true));

    return () => {
      disposed = true;
      cleanup();
    };
  }, [rest, from, duration, follow]);

  return (
    <div ref={host} aria-hidden="true" className="blade">
      {failed && <span className="blade-fallback" />}
    </div>
  );
}
