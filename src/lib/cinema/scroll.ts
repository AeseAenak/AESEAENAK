/* Smooth scrolling (Lenis) + GSAP ScrollTrigger cinematic reveals + text splitting */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

export function initScroll(reducedMotion: boolean) {
  const cleanups: Array<() => void> = [];
  const progress = document.querySelector<HTMLElement>("[data-progress]");

  /* ---------- Lenis smooth scroll ---------- */
  let lenis: Lenis | null = null;
  if (!reducedMotion) {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => {
      lenis!.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    cleanups.push(() => {
      gsap.ticker.remove(raf);
      lenis?.destroy();
    });
  }

  /* ---------- Progress bar ---------- */
  if (progress) {
    const stProg = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        gsap.set(progress, { width: (self.progress * 100) + "%" });
      },
    });
    cleanups.push(() => stProg.kill());
  }

  /* ---------- Hide hero chrome (scrolldown / side) after hero ---------- */
  const scrolldown = document.querySelector<HTMLElement>("[data-scrolldown]");
  const side = document.querySelector<HTMLElement>("[data-side]");
  if (scrolldown || side) {
    const stChrome = ScrollTrigger.create({
      trigger: "#about",
      start: "top 80%",
      onEnter: () => {
        gsap.to([scrolldown, side], { autoAlpha: 0, duration: 0.5, ease: "power2.out" });
      },
      onLeaveBack: () => {
        gsap.to([scrolldown, side], { autoAlpha: 1, duration: 0.5, ease: "power2.out" });
      },
    });
    cleanups.push(() => stChrome.kill());
  }

  /* ---------- Text splitting ---------- */
  const splitInstances: SplitType[] = [];

  // line-mask reveals
  document.querySelectorAll<HTMLElement>("[data-split='lines']").forEach((el) => {
    const split = new SplitType(el, { types: "lines", tagName: "span" });
    splitInstances.push(split);
    split.lines?.forEach((line) => {
      if (!line) return;
      const inner = document.createElement("span");
      inner.style.display = "block";
      inner.style.transform = "translateY(110%)";
      inner.style.willChange = "transform";
      inner.innerHTML = line.innerHTML;
      line.style.overflow = "hidden";
      line.style.paddingBottom = "0.06em";
      line.innerHTML = "";
      line.appendChild(inner);
    });
    if (reducedMotion) {
      split.lines?.forEach((l) => { const i = l?.firstElementChild as HTMLElement; if (i) i.style.transform = "none"; });
      return;
    }
    gsap.to(el.querySelectorAll(".line > span"), {
      y: "0%",
      duration: 1.1,
      ease: "power4.out",
      stagger: 0.12,
      scrollTrigger: { trigger: el, start: "top 82%" },
    });
  });

  // word reveals for narration/sub
  document.querySelectorAll<HTMLElement>("[data-reveal-words]").forEach((el) => {
    const split = new SplitType(el, { types: "words", tagName: "span" });
    splitInstances.push(split);
    if (reducedMotion) return;
    gsap.from(split.words, {
      opacity: 0.08,
      duration: 0.8,
      ease: "power2.out",
      stagger: 0.04,
      scrollTrigger: { trigger: el, start: "top 82%" },
    });
  });

  /* ---------- Generic fade-up reveals ---------- */
  document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((el) => {
    const kids = Array.from(el.children) as HTMLElement[];
    if (reducedMotion) { gsap.set(kids, { opacity: 1, y: 0 }); return; }
    gsap.from(kids, {
      opacity: 0,
      y: 36,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.08,
      scrollTrigger: { trigger: el, start: "top 80%" },
    });
  });

  /* ---------- Timeline items ---------- */
  document.querySelectorAll<HTMLElement>("[data-tl-item]").forEach((el) => {
    if (reducedMotion) { el.classList.add("is-in"); return; }
    ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      onEnter: () => el.classList.add("is-in"),
    });
    gsap.from(el, {
      opacity: 0,
      x: -40,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
  });

  /* ---------- Parallax on featured films media ---------- */
  if (!reducedMotion) {
    document.querySelectorAll<HTMLElement>("[data-film] .c-film__media img").forEach((img) => {
      gsap.fromTo(img, { yPercent: -8 }, {
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: img.closest(".c-film"), start: "top bottom", end: "bottom top", scrub: true },
      });
    });
  }

  /* ---------- Light sweep on section heads ---------- */
  if (!reducedMotion) {
    document.querySelectorAll<HTMLElement>(".c-section__head").forEach((head) => {
      gsap.from(head.querySelector(".c-kicker"), {
        opacity: 0,
        x: -20,
        duration: 0.8,
        scrollTrigger: { trigger: head, start: "top 85%" },
      });
    });
  }

  /* ---------- Credits roll ---------- */
  const creditsTrack = document.querySelector<HTMLElement>("[data-credits-track]");
  if (creditsTrack && !reducedMotion) {
    gsap.to(creditsTrack, {
      yPercent: -70,
      ease: "none",
      scrollTrigger: {
        trigger: "[data-credits-roll]",
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });
  }

  /* ---------- Marquee ---------- */
  const marquee = document.querySelector<HTMLElement>("[data-marquee]");
  if (marquee && !reducedMotion) {
    const m = gsap.to(marquee, { xPercent: -50, duration: 26, ease: "none", repeat: -1 });
    cleanups.push(() => m.kill());
  }

  /* ---------- Projector beam reaction to scroll ---------- */
  const beam = document.querySelector<HTMLElement>("[data-projector-beam]");
  if (beam && !reducedMotion) {
    ScrollTrigger.create({
      trigger: "[data-projector]",
      start: "top bottom",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        const r = self.progress;
        gsap.set(beam, { rotation: (r - 0.5) * 16, opacity: 0.5 + r * 0.5 });
      },
    });
  }

  return {
    lenis,
    cleanup: () => {
      cleanups.forEach((c) => c());
      splitInstances.forEach((s) => s.revert());
      ScrollTrigger.getAll().forEach((s) => s.kill());
    },
  };
}

/* ---------- Hero intro: runs after curtain reveal ---------- */
export function runHeroIntro(reducedMotion: boolean) {
  const title = document.querySelector<HTMLElement>("[data-hero-title]");
  const edition = document.querySelector<HTMLElement>("[data-hero-edition]");
  const sub = document.querySelector<HTMLElement>(".c-hero__sub");
  const tag = document.querySelector<HTMLElement>(".c-hero__tag");
  const pre = document.querySelector<HTMLElement>(".c-hero__pre");
  const cta = document.querySelector<HTMLElement>(".c-hero__cta");
  const meta = document.querySelector<HTMLElement>(".c-hero__meta");

  if (reducedMotion) {
    gsap.set([pre, title, sub, tag, cta, meta, edition], { opacity: 1, y: 0, clearProps: "all" });
    return;
  }

  const tl = gsap.timeline({ delay: 0.1 });

  if (title) {
    // split chars manually to keep accent span
    const chars: HTMLElement[] = [];
    const walk = (node: Node) => {
      if (node.nodeType === 3) {
        const text = node.textContent || "";
        const frag = document.createDocumentFragment();
        for (const ch of text) {
          if (ch === " ") { frag.appendChild(document.createTextNode(" ")); continue; }
          const span = document.createElement("span");
          span.className = "char";
          span.style.display = "inline-block";
          span.textContent = ch;
          frag.appendChild(span);
          chars.push(span);
        }
        node.parentNode?.replaceChild(frag, node);
      } else if (node.nodeType === 1) {
        const el = node as HTMLElement;
        if (el.classList?.contains("accent")) {
          el.style.display = "inline-block";
          chars.push(el);
          return;
        }
        Array.from(el.childNodes).forEach(walk);
      }
    };
    Array.from(title.childNodes).forEach(walk);
    gsap.set(chars, { yPercent: 120, opacity: 0, rotateZ: 6 });
    tl.to(chars, { yPercent: 0, opacity: 1, rotateZ: 0, duration: 1.1, ease: "power4.out", stagger: 0.04 }, 0);
  }

  tl.from(pre, { opacity: 0, y: 20, duration: 0.8, ease: "power3.out" }, 0.2);
  tl.from(meta, { opacity: 0, duration: 1, ease: "power2.out" }, 0.3);
  tl.from(edition, { opacity: 0, y: 16, duration: 0.9, ease: "power3.out" }, "-=0.6");
  tl.from(sub, { opacity: 0, y: 20, duration: 0.9, ease: "power3.out" }, "-=0.5");
  tl.from(tag, { opacity: 0, y: 10, duration: 0.7, ease: "power3.out" }, "-=0.5");
  tl.from(cta?.children || [], { opacity: 0, y: 24, duration: 0.7, ease: "power3.out", stagger: 0.1 }, "-=0.4");
}
