/* Loader sequence + cinematic curtain reveal (signature interaction) */
import { gsap } from "gsap";

export function initLoader(reducedMotion: boolean, onReveal: () => void) {
  const loader = document.querySelector<HTMLElement>("[data-loader]");
  const curtain = document.querySelector<HTMLElement>("[data-curtain]");
  const valance = document.querySelector<HTMLElement>("[data-curtain-valance]");
  const rays = document.querySelector<HTMLElement>("[data-curtain-rays]");
  const stage = document.querySelector<HTMLElement>("[data-stage]");
  const nav = document.querySelector<HTMLElement>("[data-nav]");
  const side = document.querySelector<HTMLElement>("[data-side]");
  const scrolldown = document.querySelector<HTMLElement>("[data-scrolldown]");
  const navLive = document.querySelector<HTMLElement>("[data-nav-live]");

  if (!loader || !curtain || !stage) {
    onReveal();
    return () => {};
  }

  // lock scroll during intro (without collapsing document height)
  const lockScroll = () => {
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
  };
  const unlockScroll = () => {
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  };
  lockScroll();

  if (reducedMotion) {
    gsap.set([loader, curtain, valance, rays], { autoAlpha: 0 });
    gsap.set(stage, { autoAlpha: 1 });
    unlockScroll();
    onReveal();
    return () => {};
  }

  const dot = loader.querySelector<HTMLElement>("[data-loader-dot]");
  const beam = loader.querySelector<HTMLElement>("[data-loader-beam]");
  const countdown = loader.querySelector<HTMLElement>("[data-loader-countdown]");
  const num = loader.querySelector<HTMLElement>("[data-loader-num]");
  const ring = loader.querySelector<HTMLElement>("[data-loader-ring]");
  const progress = loader.querySelector<HTMLElement>("[data-loader-progress] span");
  const left = curtain.querySelector<HTMLElement>("[data-curtain-left]");
  const right = curtain.querySelector<HTMLElement>("[data-curtain-right]");

  const tl = gsap.timeline({
    onComplete: () => {
      onReveal();
    },
  });

  // 1. tiny projector light appears
  tl.set(dot, { opacity: 0, scale: 0 });
  tl.to(dot, { opacity: 1, scale: 1, duration: 0.9, ease: "power2.out" });
  tl.to(dot, { scale: 1.4, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 1 }, ">-0.2");

  // 2. countdown 3..2..1
  const runCount = (val: string) => {
    tl.add(() => { if (num) num.textContent = val; });
    tl.fromTo(num, { scale: 1.6, opacity: 0, filter: "blur(8px)" }, { scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.45, ease: "power3.out" });
    tl.to(ring, { rotation: "+=240", duration: 0.8, ease: "power2.inOut", transformOrigin: "50% 50%" }, "<");
    tl.to(num, { scale: 0.7, opacity: 0, filter: "blur(6px)", duration: 0.4, ease: "power2.in" }, "+=0.15");
  };

  tl.to(countdown, { opacity: 1, duration: 0.3 });
  runCount("3");
  runCount("2");
  runCount("1");

  // progress bar mirrors countdown
  tl.to(progress, { width: "100%", duration: 3.0, ease: "power1.inOut" }, "<2.0");

  // 3. beam expands
  tl.to(beam, { opacity: 1, duration: 0.4 }, "-=0.3");
  tl.fromTo(beam, { width: 0, rotation: -8 }, { width: "140vw", rotation: 0, duration: 1.1, ease: "power3.out" }, "<");
  tl.to(beam, { rotation: "+=4", duration: 6, ease: "sine.inOut", repeat: -1, yoyo: true });

  // 4. fade out countdown + dot
  tl.to([countdown, dot, progress?.parentElement || []], { opacity: 0, duration: 0.5 }, ">-0.2");

  // 5. fade loader to reveal curtains
  tl.to(loader, { opacity: 0, duration: 0.7, ease: "power2.inOut", onComplete: () => gsap.set(loader, { display: "none" }) });

  // 6. valance drops
  tl.fromTo(valance, { yPercent: -100 }, { yPercent: 0, duration: 0.8, ease: "power3.out" }, "-=0.3");

  // 7. light rays begin
  tl.to(rays, { opacity: 1, duration: 1.6, ease: "power2.out" }, "<0.2");

  // 8. CURTAINS OPEN — heavy velvet, dramatic, slight bounce
  tl.to(left, { xPercent: -100, duration: 1.9, ease: "back.out(1.15)" }, "<0.1");
  tl.to(right, { xPercent: 100, duration: 1.9, ease: "back.out(1.15)" }, "<");
  // subtle fold shimmer during open
  tl.to([left, right], { scaleY: 0.985, duration: 0.6, ease: "sine.inOut", yoyo: true, repeat: 1 }, "<");

  // 9. stage fades in like a movie begins
  tl.to(stage, { opacity: 1, duration: 1.2, ease: "power2.out" }, "<0.3");

  // 10. UI chrome eases in
  tl.to([nav, side, scrolldown, navLive].filter(Boolean) as HTMLElement[], { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.1 }, "-=0.6");

  // 11. brighten rays then fade
  tl.to(rays, { opacity: 0.0, duration: 1.4, ease: "power2.out" }, "-=0.8");

  // 12. release curtains
  tl.to(curtain, { autoAlpha: 0, duration: 0.4 });
  tl.to(valance, { autoAlpha: 0, duration: 0.4 }, "<");
  tl.add(() => unlockScroll());

  // safety: ensure onReveal runs even if timeline interrupted
  let revealed = false;
  const guard = () => {
    if (!revealed) { revealed = true; }
  };
  tl.eventCallback("onComplete", () => { guard(); onReveal(); });

  return () => {
    tl.kill();
    gsap.set([loader, curtain, valance, rays], { clearProps: "all" });
    unlockScroll();
  };
}
