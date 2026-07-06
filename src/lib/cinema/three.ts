/* Three.js: floating cinematic film reel in the hero (subtle, performant) */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function initReel3D(reducedMotion: boolean) {
  const mount = document.querySelector<HTMLElement>("[data-reel3d]");
  if (!mount) return () => {};

  let THREE: typeof import("three");
  const cleanups: Array<() => void> = [];

  (async () => {
    THREE = await import("three");
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 7);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const size = () => {
      const s = Math.max(1, mount.clientWidth);
      renderer.setSize(s, s);
      camera.aspect = 1;
      camera.updateProjectionMatrix();
    };
    size();
    mount.appendChild(renderer.domElement);

    // reel group
    const reel = new THREE.Group();
    scene.add(reel);

    const darkMat = new THREE.MeshStandardMaterial({ color: 0x14161D, metalness: 0.8, roughness: 0.4 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xB93B45, metalness: 0.85, roughness: 0.35, emissive: 0x3A0F12, emissiveIntensity: 0.5 });

    // outer rim (torus)
    const rim = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.16, 24, 80), darkMat);
    reel.add(rim);

    // inner rim
    const rim2 = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.08, 18, 60), darkMat);
    reel.add(rim2);

    // disc (thin cylinder)
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.05, 0.08, 64), darkMat);
    disc.rotation.x = Math.PI / 2;
    reel.add(disc);

    // sprocket holes around outer rim
    const holeGeo = new THREE.BoxGeometry(0.12, 0.18, 0.18);
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const hole = new THREE.Mesh(holeGeo, goldMat);
      hole.position.set(Math.cos(a) * 1.9, Math.sin(a) * 1.9, 0);
      hole.rotation.z = a;
      reel.add(hole);
    }

    // spokes
    const spokeGeo = new THREE.BoxGeometry(0.06, 3.0, 0.06);
    for (let i = 0; i < 6; i++) {
      const spoke = new THREE.Mesh(spokeGeo, darkMat);
      spoke.rotation.z = (i / 6) * Math.PI;
      reel.add(spoke);
    }

    // hub
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.22, 32), goldMat);
    hub.rotation.x = Math.PI / 2;
    reel.add(hub);
    const hubCap = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.3, 24), darkMat);
    hubCap.rotation.x = Math.PI / 2;
    reel.add(hubCap);

    // film strip trailing off the reel
    const stripGeo = new THREE.PlaneGeometry(0.5, 4);
    const stripMat = new THREE.MeshStandardMaterial({ color: 0x050506, metalness: 0.6, roughness: 0.5, side: THREE.DoubleSide });
    const strip = new THREE.Mesh(stripGeo, stripMat);
    strip.position.set(2.3, -1.6, 0.2);
    strip.rotation.z = -0.3;
    reel.add(strip);

    // lighting
    const key = new THREE.DirectionalLight(0xF6F2EA, 2.0);
    key.position.set(3, 4, 5);
    scene.add(key);
    const rimLight = new THREE.DirectionalLight(0xB93B45, 0.55);
    rimLight.position.set(-4, -2, 2);
    scene.add(rimLight);
    scene.add(new THREE.AmbientLight(0x444444, 0.6));

    // initial state
    reel.rotation.x = -0.5;
    reel.rotation.y = 0.3;
    reel.scale.setScalar(0.0001);

    // intro
    if (!reducedMotion) {
      gsap.to(reel.scale, { x: 1, y: 1, z: 1, duration: 1.6, ease: "power3.out", delay: 0.2 });
      gsap.to(reel.rotation, { x: -0.2, y: 0.1, duration: 2, ease: "power2.out", delay: 0.2 });
    } else {
      reel.scale.setScalar(1);
    }

    // mouse parallax
    let mx = 0, my = 0;
    const onMouse = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5);
      my = (e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", onMouse, { passive: true });
    cleanups.push(() => window.removeEventListener("mousemove", onMouse));

    // scroll: reel drifts and rotates
    let scrollProg = 0;
    if (!reducedMotion) {
      const st = ScrollTrigger.create({
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => { scrollProg = self.progress; },
      });
      cleanups.push(() => st.kill());
    }

    let running = true;
    let raf = 0;
    const onVis = () => { running = !document.hidden; if (running && !raf) animate(); };
    document.addEventListener("visibilitychange", onVis);
    cleanups.push(() => document.removeEventListener("visibilitychange", onVis));

    let startT = performance.now();
    const animate = () => {
      if (!running) { raf = 0; return; }
      const t = (performance.now() - startT) / 1000;
      if (!reducedMotion) {
        reel.rotation.z += 0.004;
      }
      // gentle float + mouse parallax + scroll
      reel.position.y = Math.sin(t * 0.6) * 0.12 - scrollProg * 1.5;
      reel.position.x = mx * 0.6;
      reel.rotation.x = -0.2 + my * 0.3 + scrollProg * 0.4;
      reel.rotation.y = 0.1 + mx * 0.4 - scrollProg * 0.6;
      const op = Math.max(0, 0.55 - scrollProg * 0.9);
      renderer.domElement.style.opacity = String(op);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    animate();
    cleanups.push(() => { running = false; if (raf) cancelAnimationFrame(raf); });

    const onResize = () => size();
    window.addEventListener("resize", onResize);
    cleanups.push(() => window.removeEventListener("resize", onResize));
    cleanups.push(() => {
      renderer.dispose();
      mount.removeChild(renderer.domElement);
      scene.traverse((obj: any) => {
        if (obj.geometry) obj.geometry.dispose?.();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m: any) => m.dispose?.());
          else obj.material.dispose?.();
        }
      });
    });
  })();

  return () => cleanups.forEach((c) => c());
}
