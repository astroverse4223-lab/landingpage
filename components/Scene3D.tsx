"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type Scene3DProps = {
  /** density of ambient particles */
  density?: number;
  /** show energy rings + wireframe spheres */
  intensity?: "low" | "med" | "high";
  /** color theme */
  variant?: "hero" | "section";
};

export default function Scene3D({
  density = 1,
  intensity = "med",
  variant = "hero",
}: Scene3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.06);

    const camera = new THREE.PerspectiveCamera(
      55,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100,
    );
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(dpr);
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    /* ───── Lights ───── */
    const ambient = new THREE.AmbientLight(0x223355, 0.55);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0x00d4ff, 60, 60, 2);
    keyLight.position.set(6, 4, 4);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x8a2be2, 50, 60, 2);
    rimLight.position.set(-6, -3, 3);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x00ffff, 24, 50, 2);
    fillLight.position.set(0, 6, -2);
    scene.add(fillLight);

    /* ───── Wireframe sphere (centerpiece) ───── */
    const sphereGeo = new THREE.IcosahedronGeometry(2.4, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });
    const sphere = new THREE.Mesh(sphereGeo, wireMat);
    scene.add(sphere);

    /* Outer wireframe — neon */
    const outerGeo = new THREE.IcosahedronGeometry(3.1, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x8a2be2,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const outer = new THREE.Mesh(outerGeo, outerMat);
    scene.add(outer);

    /* Inner glow sphere */
    const innerGeo = new THREE.SphereGeometry(1.6, 48, 48);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x002a3a,
      transparent: true,
      opacity: 0.35,
    });
    const inner = new THREE.Mesh(innerGeo, innerMat);
    scene.add(inner);

    /* ───── Energy rings ───── */
    const rings: THREE.Mesh[] = [];
    const ringConfigs = [
      { r: 4.2, tube: 0.012, color: 0x00ffff, tilt: [0.4, 0.3, 0] as const, speed: 0.0028 },
      { r: 4.8, tube: 0.008, color: 0x8a2be2, tilt: [0.6, 0.8, 0.2] as const, speed: -0.0021 },
      { r: 5.4, tube: 0.006, color: 0x00d4ff, tilt: [1.2, 0.1, 0.5] as const, speed: 0.0017 },
    ];
    ringConfigs.forEach(({ r, tube, color, tilt, speed }) => {
      const geo = new THREE.TorusGeometry(r, tube, 16, 220);
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.85,
      });
      const ring = new THREE.Mesh(geo, mat);
      ring.rotation.set(tilt[0], tilt[1], tilt[2]);
      ring.userData.speed = speed;
      scene.add(ring);
      rings.push(ring);
    });

    /* ───── Floating holographic panels ───── */
    const panels: THREE.Group[] = [];
    const panelCount = intensity === "high" ? 8 : intensity === "med" ? 6 : 4;
    for (let i = 0; i < panelCount; i++) {
      const grp = new THREE.Group();
      const w = 0.7 + Math.random() * 0.6;
      const h = w * (0.6 + Math.random() * 0.4);
      const geo = new THREE.PlaneGeometry(w, h);
      const colors = [0x00d4ff, 0x8a2be2, 0x00ffff];
      const mat = new THREE.MeshBasicMaterial({
        color: colors[i % colors.length],
        transparent: true,
        opacity: 0.08,
        side: THREE.DoubleSide,
      });
      const plane = new THREE.Mesh(geo, mat);
      grp.add(plane);

      // wireframe edge
      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(geo),
        new THREE.LineBasicMaterial({
          color: colors[i % colors.length],
          transparent: true,
          opacity: 0.55,
        }),
      );
      grp.add(edges);

      const angle = (i / panelCount) * Math.PI * 2;
      const radius = 4.5 + Math.random() * 1.5;
      grp.position.set(
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 3,
        Math.sin(angle) * radius,
      );
      grp.lookAt(0, 0, 0);
      grp.userData.basePos = grp.position.clone();
      grp.userData.phase = Math.random() * Math.PI * 2;
      grp.userData.floatAmp = 0.15 + Math.random() * 0.25;
      grp.userData.floatSpeed = 0.4 + Math.random() * 0.4;

      scene.add(grp);
      panels.push(grp);
    }

    /* ───── Particle field ───── */
    const particleCount = Math.floor(800 * density * (isMobile ? 0.5 : 1));
    const positions = new Float32Array(particleCount * 3);
    const colorsArr = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0x00d4ff),
      new THREE.Color(0x00ffff),
      new THREE.Color(0x8a2be2),
    ];
    for (let i = 0; i < particleCount; i++) {
      const r = 6 + Math.random() * 14;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      const c = palette[Math.floor(Math.random() * palette.length)];
      colorsArr[i * 3] = c.r;
      colorsArr[i * 3 + 1] = c.g;
      colorsArr[i * 3 + 2] = c.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(colorsArr, 3));
    const pMat = new THREE.PointsMaterial({
      size: isMobile ? 0.04 : 0.06,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    /* ───── Floating project icons (icosahedrons around scene) ───── */
    const icons: THREE.Mesh[] = [];
    const iconCount = 5;
    for (let i = 0; i < iconCount; i++) {
      const g = new THREE.IcosahedronGeometry(0.18, 0);
      const m = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x00ffff : 0xb14bff,
        transparent: true,
        opacity: 0.95,
      });
      const mesh = new THREE.Mesh(g, m);
      const a = (i / iconCount) * Math.PI * 2;
      const rad = 5.8;
      mesh.position.set(Math.cos(a) * rad, Math.sin(a) * 2.2, Math.sin(a) * rad);
      mesh.userData.baseY = mesh.position.y;
      mesh.userData.phase = a;
      scene.add(mesh);
      icons.push(mesh);
    }

    /* ───── Mouse parallax ───── */
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMouseMove = (e: MouseEvent) => {
      const rect = mount.getBoundingClientRect();
      mouse.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouse.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    /* ───── Resize ───── */
    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    /* ───── Animation loop ───── */
    let rafId = 0;
    const start = performance.now();
    const tick = () => {
      const t = (performance.now() - start) / 1000;

      // smooth mouse
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      if (variant === "hero") {
        camera.position.x = mouse.x * 0.6;
        camera.position.y = -mouse.y * 0.4;
        camera.lookAt(0, 0, 0);
      }

      // sphere rotation
      sphere.rotation.y = t * 0.15;
      sphere.rotation.x = Math.sin(t * 0.3) * 0.1;
      outer.rotation.y = -t * 0.08;
      outer.rotation.x = t * 0.05;
      inner.scale.setScalar(1 + Math.sin(t * 1.4) * 0.04);

      // rings
      rings.forEach((r, i) => {
        r.rotation.z += r.userData.speed;
        const pulse = 0.6 + Math.sin(t * 1.5 + i) * 0.4;
        (r.material as THREE.MeshBasicMaterial).opacity = 0.4 + pulse * 0.4;
      });

      // panels float
      panels.forEach((p) => {
        const ud = p.userData;
        p.position.y = ud.basePos.y + Math.sin(t * ud.floatSpeed + ud.phase) * ud.floatAmp;
        p.rotation.z = Math.sin(t * 0.2 + ud.phase) * 0.08;
      });

      // icons orbit
      icons.forEach((ic, i) => {
        const a = t * 0.25 + ic.userData.phase;
        ic.position.x = Math.cos(a) * 5.8;
        ic.position.z = Math.sin(a) * 5.8;
        ic.position.y = ic.userData.baseY + Math.sin(t * 1.2 + i) * 0.3;
        ic.rotation.x = t * 0.6;
        ic.rotation.y = t * 0.9;
      });

      // particles slow drift
      particles.rotation.y = t * 0.02;
      particles.rotation.x = Math.sin(t * 0.1) * 0.1;

      // light orbit
      keyLight.position.x = Math.cos(t * 0.5) * 7;
      keyLight.position.z = Math.sin(t * 0.5) * 7;
      rimLight.position.x = Math.cos(t * 0.4 + Math.PI) * 7;
      rimLight.position.z = Math.sin(t * 0.4 + Math.PI) * 7;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };

    if (reduce) {
      // single render for reduced-motion users
      renderer.render(scene, camera);
    } else {
      tick();
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      mount.removeChild(renderer.domElement);
      renderer.dispose();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
        const mat = (obj as THREE.Mesh).material as THREE.Material | THREE.Material[];
        if (mat) {
          (Array.isArray(mat) ? mat : [mat]).forEach((m) => m.dispose());
        }
      });
    };
  }, [density, intensity, variant]);

  return <div ref={mountRef} className="absolute inset-0 w-full h-full" aria-hidden />;
}
