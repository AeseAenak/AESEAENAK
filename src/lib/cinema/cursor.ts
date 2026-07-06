/* Custom cursor: glowing dot + ring, morphs over interactive zones */
import { gsap } from "gsap";

export function initCursor(reducedMotion: boolean, finePointer: boolean) {
  const cursor = document.querySelector<HTMLElement>("[data-cursor]");
  if (!cursor || !finePointer) return () => {};

  document.documentElement.classList.add("cursor-ready");

  const xTo = gsap.quickTo(cursor, "x", { duration: reducedMotion ? 0 : 0.5, ease: "power3.out" });
  const yTo = gsap.quickTo(cursor, "y", { duration: reducedMotion ? 0 : 0.5, ease: "power3.out" });

  const onMove = (e: MouseEvent) => {
    xTo(e.clientX);
    yTo(e.clientY);
  };
  window.addEventListener("mousemove", onMove, { passive: true });

  const onDown = () => cursor.classList.add("is-down");
  const onUp = () => cursor.classList.remove("is-down");
  window.addEventListener("mousedown", onDown);
  window.addEventListener("mouseup", onUp);

  const onLeave = () => cursor.classList.add("is-hidden");
  const onEnter = () => cursor.classList.remove("is-hidden");
  document.body.addEventListener("mouseleave", onLeave);
  document.body.addEventListener("mouseenter", onEnter);

  // hover state tracking via event delegation
  const states = ["is-hover", "is-play", "is-ticket", "is-aperture"];
  const onOver = (e: MouseEvent) => {
    const target = (e.target as HTMLElement)?.closest<HTMLElement>("[data-cursor], a, button, input, select, [data-poster], [data-film__media], .c-polaroid, .c-filmstrip__frame");
    if (!target) return;
    cursor.classList.remove(...states);
    const type = target.getAttribute("data-cursor");
    if (type === "play") cursor.classList.add("is-play");
    else if (type === "ticket") cursor.classList.add("is-ticket");
    else if (type === "aperture") cursor.classList.add("is-aperture");
    else cursor.classList.add("is-hover");
  };
  const onOut = (e: MouseEvent) => {
    const related = (e.relatedTarget as HTMLElement)?.closest?.("[data-cursor], a, button, input, select, [data-poster], .c-polaroid, .c-filmstrip__frame");
    if (!related) cursor.classList.remove(...states);
  };
  document.addEventListener("mouseover", onOver);
  document.addEventListener("mouseout", onOut);

  return () => {
    window.removeEventListener("mousemove", onMove);
    window.removeEventListener("mousedown", onDown);
    window.removeEventListener("mouseup", onUp);
    document.body.removeEventListener("mouseleave", onLeave);
    document.body.removeEventListener("mouseenter", onEnter);
    document.removeEventListener("mouseover", onOver);
    document.removeEventListener("mouseout", onOut);
    document.documentElement.classList.remove("cursor-ready");
  };
}
