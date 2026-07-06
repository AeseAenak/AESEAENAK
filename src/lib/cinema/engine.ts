/* Cinema engine orchestrator — boots all subsystems in the correct order */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initBackground } from "./background";
import { initCursor } from "./cursor";
import { initLoader } from "./loader";
import { initScroll, runHeroIntro } from "./scroll";
import { initInteractions } from "./interactions";
import { initReel3D } from "./three";

gsap.registerPlugin(ScrollTrigger);

export function bootCinema(): () => void {
  const cleanups: Array<() => void> = [];
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  // 1. background atmosphere (dust + spotlight)
  cleanups.push(initBackground(prefersReduced));

  // 2. custom cursor
  cleanups.push(initCursor(prefersReduced, finePointer));

  // 3. section interactions (posters, gallery, seating, schedule, registration)
  cleanups.push(initInteractions(prefersReduced));

  // 4. three.js reel
  cleanups.push(initReel3D(prefersReduced));

  // 5. smooth scroll + reveals (registered while stage hidden)
  const scroll = initScroll(prefersReduced);
  cleanups.push(scroll.cleanup);

  // 6. loader + curtain reveal -> then hero intro + refresh
  let heroRun = false;
  const onReveal = () => {
    if (heroRun) return;
    heroRun = true;
    runHeroIntro(prefersReduced);
    // recalc scroll positions now that stage is visible & scroll unlocked
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };
  cleanups.push(initLoader(prefersReduced, onReveal));

  return () => cleanups.forEach((c) => c());
}
