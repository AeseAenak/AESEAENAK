/* Loader sequence + interactive clapperboard clap reveal (signature interaction) */
import { gsap } from "gsap";

export function initLoader(reducedMotion: boolean, onReveal: () => void) {
  const loader = document.querySelector<HTMLElement>("[data-loader]");
  const clapper = document.querySelector<HTMLElement>("[data-clapper]");
  const board = document.querySelector<HTMLElement>("[data-clapper-board]");
  const flash = document.querySelector<HTMLElement>("[data-clapper-flash]");
  const stage = document.querySelector<HTMLElement>("[data-stage]");
  const nav = document.querySelector<HTMLElement>("[data-nav]");
  const side = document.querySelector<HTMLElement>("[data-side]");
  const scrolldown = document.querySelector<HTMLElement>("[data-scrolldown]");
  const navLive = document.querySelector<HTMLElement>("[data-nav-live]");

  if (!loader || !clapper || !stage) {
    onReveal();
    return () => {};
  }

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
    gsap.set([loader, clapper, flash], { autoAlpha: 0 });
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

  let revealed = false;
  let clapTimeline: gsap.core.Timeline | null = null;
  let autoTimer: ReturnType<typeof setTimeout> | null = null;

  /* ---------- CLAP → REVEAL ---------- */
  const runClap = () => {
    if (revealed || clapTimeline) return;
    revealed = true;

    // close the stick — smooth weighted settle handled by the CSS transition
    clapper.classList.add("is-clapped");

    clapTimeline = gsap.timeline({
      onComplete: () => {
        unlockScroll();
        onReveal();
      },
    });

    // soft warm bloom on impact — peaks just after the stick lands
    clapTimeline.fromTo(flash, { opacity: 0 }, { opacity: 0.9, duration: 0.12, ease: "power2.out" }, 0.12);
    clapTimeline.to(flash, { opacity: 0, duration: 0.6, ease: "power2.out" });

    // hold the closed board for a beat so the clap registers, then lift it away gracefully
    clapTimeline.to(board, { y: -10, duration: 0.34, ease: "power2.out" }, 0.34);
    clapTimeline.to(board, {
      y: "-115vh",
      scale: 0.9,
      rotation: -5,
      opacity: 0,
      duration: 1.05,
      ease: "power3.in",
    }, 0.68);

    // stage gently fades in behind the departing board
    clapTimeline.to(stage, { opacity: 1, duration: 1.2, ease: "power2.out" }, 0.62);

    // UI chrome eases in
    clapTimeline.to(
      [nav, side, scrolldown, navLive].filter(Boolean) as HTMLElement[],
      { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.09 },
      0.95
    );

    // release the clapperboard overlay
    clapTimeline.to(clapper, { autoAlpha: 0, duration: 0.5, ease: "power2.out" }, 1.15);
  };

  /* ---------- INTERACTION WIRING ---------- */
  const trigger = () => {
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
    runClap();
  };
  const onKey = (e: KeyboardEvent) => {
    if (revealed || clapTimeline) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      trigger();
    }
  };
  // only listen once the clapperboard is active
  const attachInteraction = () => {
    clapper.addEventListener("click", trigger);
    clapper.addEventListener("keydown", onKey);
    // auto-clap fallback so a user is never stuck
    autoTimer = setTimeout(trigger, 10000);
  };

  /* ---------- LOADING TIMELINE ---------- */
  const tl = gsap.timeline({
    onComplete: () => {
      // reveal the clapperboard and hand control to the user
      clapper.classList.add("is-active");
      attachInteraction();
    },
  });

  // 1. tiny projector light appears
  tl.set(dot, { opacity: 0, scale: 0 });
  tl.to(dot, { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" });
  tl.to(dot, { scale: 1.4, duration: 0.35, ease: "sine.inOut", yoyo: true, repeat: 1 }, ">-0.1");

  // 2. countdown 3..2..1
  const runCount = (val: string) => {
    tl.add(() => { if (num) num.textContent = val; });
    tl.fromTo(num, { scale: 1.6, opacity: 0, filter: "blur(8px)" }, { scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.32, ease: "power3.out" });
    tl.to(ring, { rotation: "+=240", duration: 0.55, ease: "power2.inOut", transformOrigin: "50% 50%" }, "<");
    tl.to(num, { scale: 0.7, opacity: 0, filter: "blur(6px)", duration: 0.28, ease: "power2.in" }, "+=0.08");
  };

  tl.to(countdown, { opacity: 1, duration: 0.25 });
  runCount("3");
  runCount("2");
  runCount("1");

  // progress bar — absolute start, spans the countdown
  tl.to(progress, { width: "100%", duration: 2.2, ease: "power1.inOut" }, 1.2);

  // 3. beam expands (finite sway so the timeline can complete)
  tl.to(beam, { opacity: 1, duration: 0.35 }, "-=0.4");
  tl.fromTo(beam, { width: 0, rotation: -8 }, { width: "140vw", rotation: 0, duration: 0.85, ease: "power3.out" }, "<");
  tl.to(beam, { rotation: "+=4", duration: 0.6, ease: "sine.inOut", yoyo: true, repeat: 1 });

  // 4. fade out countdown + dot
  tl.to([countdown, dot, progress?.parentElement || []], { opacity: 0, duration: 0.4 }, ">-0.15");

  // 5. fade the loader away — the clapperboard (already in DOM, opacity 0) takes over
  tl.to(loader, { opacity: 0, duration: 0.55, ease: "power2.inOut", onComplete: () => gsap.set(loader, { display: "none" }) });

  return () => {
    tl.kill();
    clapTimeline?.kill();
    if (autoTimer) clearTimeout(autoTimer);
    clapper.removeEventListener("click", trigger);
    clapper.removeEventListener("keydown", onKey);
    gsap.set([loader, clapper, flash], { clearProps: "all" });
    unlockScroll();
  };
}
