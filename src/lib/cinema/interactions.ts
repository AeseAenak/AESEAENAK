/* Section interactions: poster tilt, gallery lightbox, seating, schedule, passes, ripple, barcode */
import { gsap } from "gsap";

export function initInteractions(reducedMotion: boolean) {
  const cleanups: Array<() => void> = [];

  /* ---------- Poster 3D tilt ---------- */
  document.querySelectorAll<HTMLElement>("[data-poster]").forEach((poster) => {
    const img = poster.querySelector<HTMLElement>(".c-poster__img");
    const play = poster.querySelector<HTMLElement>(".c-poster__play");
    if (reducedMotion) return;
    const rotX = gsap.quickTo(poster, "rotationX", { duration: 0.6, ease: "power3.out" });
    const rotY = gsap.quickTo(poster, "rotationY", { duration: 0.6, ease: "power3.out" });
    const imgX = gsap.quickTo(img, "x", { duration: 0.6, ease: "power3.out" });
    const imgY = gsap.quickTo(img, "y", { duration: 0.6, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      const r = poster.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      rotX(-py * 12);
      rotY(px * 12);
      imgX(px * 14);
      imgY(py * 14);
      if (play) gsap.to(play, { x: px * 18, y: py * 18, duration: 0.5, ease: "power3.out" });
    };
    const onLeave = () => {
      rotX(0); rotY(0); imgX(0); imgY(0);
      if (play) gsap.to(play, { x: 0, y: 0, duration: 0.5, ease: "power3.out" });
    };
    poster.addEventListener("mousemove", onMove);
    poster.addEventListener("mouseleave", onLeave);
    cleanups.push(() => { poster.removeEventListener("mousemove", onMove); poster.removeEventListener("mouseleave", onLeave); });
  });

  /* ---------- Polaroid subtle tilt on cursor ---------- */
  document.querySelectorAll<HTMLElement>("[data-polaroid]").forEach((p) => {
    const base = (p.style.transform || "").match(/rotate\(([-\d.]+)deg\)/);
    const baseR = base ? parseFloat(base[1]) : 0;
    p.addEventListener("mouseenter", () => gsap.to(p, { rotate: 0, duration: 0.5, ease: "power3.out" }));
    p.addEventListener("mouseleave", () => gsap.to(p, { rotate: baseR, duration: 0.5, ease: "power3.out" }));
  });

  /* ---------- Lightbox ---------- */
  const lightbox = document.querySelector<HTMLElement>("[data-lightbox]");
  const lbImg = document.querySelector<HTMLElement>("[data-lightbox-img]") as HTMLImageElement;
  const lbCap = document.querySelector<HTMLElement>("[data-lightbox-cap]");
  const lbClose = document.querySelector<HTMLElement>("[data-lightbox-close]");

  const openLightbox = (src: string, cap: string) => {
    if (!lightbox || !lbImg) return;
    lbImg.src = src;
    if (lbCap) lbCap.textContent = cap;
    lightbox.classList.add("is-open");
    document.documentElement.style.overflow = "hidden";
  };
  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    document.documentElement.style.overflow = "";
  };

  const lbTargets = document.querySelectorAll<HTMLElement>("[data-polaroid], .c-filmstrip__frame");
  lbTargets.forEach((t) => {
    t.addEventListener("click", () => {
      const src = t.getAttribute("data-img");
      const cap = t.getAttribute("data-cap") || "";
      if (src) openLightbox(src, cap);
    });
  });
  lbClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeLightbox(); };
  window.addEventListener("keydown", onKey);
  cleanups.push(() => window.removeEventListener("keydown", onKey));

  /* ---------- Filmstrip drag / wheel scrub ---------- */
  const stripTrack = document.querySelector<HTMLElement>("[data-filmstrip-track]");
  if (stripTrack && !reducedMotion) {
    let offset = 0;
    const max = () => Math.max(0, stripTrack.scrollWidth - stripTrack.parentElement!.clientWidth);
    const onWheel = (e: WheelEvent) => {
      // only hijack when hovering the strip
      if ((e.target as HTMLElement)?.closest("[data-filmstrip]")) {
        e.preventDefault();
        offset = gsap.utils.clamp(-max(), 0, offset - e.deltaY * 0.6);
        gsap.to(stripTrack, { x: offset, duration: 0.6, ease: "power3.out" });
      }
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    cleanups.push(() => window.removeEventListener("wheel", onWheel));
  }

  /* ---------- Schedule day switch ---------- */
  const days = document.querySelectorAll<HTMLElement>("[data-day]");
  days.forEach((d) => {
    d.addEventListener("click", () => {
      days.forEach((x) => x.classList.remove("is-active"));
      d.classList.add("is-active");
    });
  });

  /* ---------- Seating grid ---------- */
  const seats = document.querySelector<HTMLElement>("[data-seats]");
  if (seats && !seats.dataset.built) {
    seats.dataset.built = "1";
    const rows = ["A", "B", "C", "D", "E", "F", "G", "H"];
    const cols = 14;
    const occupied = new Set(["A3", "A4", "B7", "C10", "D2", "D3", "E8", "F11", "F12", "G5", "H9", "H10"]);
    rows.forEach((row) => {
      const rowEl = document.createElement("div");
      rowEl.className = "c-seatrow";
      const label = document.createElement("span");
      label.textContent = row;
      label.style.cssText = "font-family:var(--font-mono);font-size:.55rem;color:var(--stone);width:14px;text-align:center;align-self:center;";
      rowEl.appendChild(label);
      for (let c = 1; c <= cols; c++) {
        const seat = document.createElement("button");
        seat.className = "c-seat";
        seat.type = "button";
        seat.setAttribute("aria-label", `Seat ${row}${c}`);
        seat.dataset.cursor = "link";
        const id = `${row}${c}`;
        if (occupied.has(id)) seat.classList.add("is-occupied");
        seat.addEventListener("click", () => {
          if (seat.classList.contains("is-occupied")) return;
          seat.classList.toggle("is-selected");
        });
        rowEl.appendChild(seat);
      }
      const label2 = label.cloneNode(true) as HTMLSpanElement;
      rowEl.appendChild(label2);
      seats.appendChild(rowEl);
    });
  }

  /* ---------- Registration passes ---------- */
  document.querySelectorAll<HTMLElement>("[data-pass]").forEach((p) => {
    p.addEventListener("click", () => {
      document.querySelectorAll<HTMLElement>("[data-pass]").forEach((x) => x.classList.remove("is-active"));
      p.classList.add("is-active");
    });
  });

  /* ---------- Ticket form submit ---------- */
  const ticket = document.querySelector<HTMLElement>("[data-ticket]");
  if (ticket) {
    const onSubmit = (e: Event) => {
      e.preventDefault();
      // dramatic ticket tear animation
      const stub = ticket.querySelector<HTMLElement>(".c-ticket__stub");
      gsap.timeline()
        .to(ticket, { scale: 0.985, duration: 0.2, ease: "power2.in" })
        .to(stub, { x: -12, rotate: -1.5, duration: 0.5, ease: "back.out(1.6)" })
        .to(stub, { x: 0, rotate: 0, duration: 0.5, ease: "elastic.out(1,0.5)" });
    };
    ticket.addEventListener("submit", onSubmit);
    cleanups.push(() => ticket.removeEventListener("submit", onSubmit));
  }

  /* ---------- Barcode ---------- */
  const barcode = document.querySelector<HTMLElement>("[data-barcode]");
  if (barcode && !barcode.dataset.built) {
    barcode.dataset.built = "1";
    let html = "";
    for (let i = 0; i < 48; i++) {
      const h = 12 + Math.round(Math.random() * 24);
      const w = Math.random() > 0.5 ? 2 : 1;
      const o = Math.random() > 0.25 ? 0.85 : 0.3;
      html += `<i style="height:${h}px;width:${w}px;opacity:${o}"></i>`;
    }
    barcode.innerHTML = html;
  }

  /* ---------- Ripple on buttons ---------- */
  document.querySelectorAll<HTMLElement>("[data-ripple]").forEach((btn) => {
    const onRipple = (e: MouseEvent) => {
      const r = btn.getBoundingClientRect();
      const size = Math.max(r.width, r.height);
      const ripple = document.createElement("span");
      ripple.className = "c-ripple";
      ripple.style.width = ripple.style.height = size + "px";
      ripple.style.left = (e.clientX - r.left - size / 2) + "px";
      ripple.style.top = (e.clientY - r.top - size / 2) + "px";
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    };
    btn.addEventListener("click", onRipple);
    cleanups.push(() => btn.removeEventListener("click", onRipple));
  });

  /* ---------- Projector light brightens on card hover ---------- */
  const beam = document.querySelector<HTMLElement>("[data-projector-beam]");
  if (beam && !reducedMotion) {
    document.querySelectorAll<HTMLElement>("[data-poster], [data-film]").forEach((card) => {
      const enter = () => gsap.to(beam, { opacity: 1, duration: 0.6, ease: "power2.out" });
      const leave = () => gsap.to(beam, { opacity: 0.7, duration: 0.6, ease: "power2.out" });
      card.addEventListener("mouseenter", enter);
      card.addEventListener("mouseleave", leave);
      cleanups.push(() => { card.removeEventListener("mouseenter", enter); card.removeEventListener("mouseleave", leave); });
    });
  }

  /* ---------- Brochure open / close (supports multiple brochures) ---------- */
  const brochures = document.querySelectorAll<HTMLElement>("[data-brochure]");
  const brochureOverlay = document.querySelector<HTMLElement>("[data-brochure-overlay]");
  const brochureIframe = document.querySelector<HTMLIFrameElement>("[data-brochure-iframe]");
  const brochureClose = document.querySelector<HTMLElement>("[data-brochure-close]");
  const brochureDownload = document.querySelector<HTMLAnchorElement>(".c-brochure__download");
  const brochureViewerTitle = document.querySelector<HTMLElement>("[data-brochure-viewer-title]");

  if (brochures.length && brochureOverlay && brochureIframe) {
    const openBrochure = (pdf: string, title: string) => {
      brochureIframe.src = pdf;
      if (brochureDownload) brochureDownload.href = pdf;
      if (brochureViewerTitle) brochureViewerTitle.textContent = title;
      brochureOverlay.classList.add("is-open");
      document.documentElement.style.overflow = "hidden";
    };
    const closeBrochure = () => {
      brochureOverlay.classList.remove("is-open");
      document.documentElement.style.overflow = "";
      setTimeout(() => { if (!brochureOverlay.classList.contains("is-open")) brochureIframe.src = ""; }, 500);
    };

    brochures.forEach((b) => {
      const pdf = b.getAttribute("data-pdf") || "";
      const title = b.getAttribute("data-title") || "Brochure";
      const handler = () => openBrochure(pdf, title);
      b.addEventListener("click", handler);
      cleanups.push(() => b.removeEventListener("click", handler));
    });

    brochureClose?.addEventListener("click", closeBrochure);
    brochureOverlay.addEventListener("click", (e) => {
      if (e.target === brochureOverlay || (e.target as HTMLElement).closest("[data-brochure-close]")) closeBrochure();
    });
    const onBrochureKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && brochureOverlay.classList.contains("is-open")) closeBrochure();
    };
    window.addEventListener("keydown", onBrochureKey);

    // subtle 3D tilt on each card following the cursor
    if (!reducedMotion) {
      document.querySelectorAll<HTMLElement>("[data-brochure-card]").forEach((card) => {
        const rotX = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3.out" });
        const rotY = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3.out" });
        const onMove = (e: MouseEvent) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          rotX(-py * 8);
          rotY(px * 10);
        };
        const onLeave = () => { rotX(0); rotY(0); };
        card.addEventListener("mousemove", onMove);
        card.addEventListener("mouseleave", onLeave);
        cleanups.push(() => { card.removeEventListener("mousemove", onMove); card.removeEventListener("mouseleave", onLeave); });
      });
    }

    cleanups.push(() => {
      brochureClose?.removeEventListener("click", closeBrochure);
      brochureOverlay.removeEventListener("click", closeBrochure as EventListener);
      window.removeEventListener("keydown", onBrochureKey);
    });
  }

  return () => cleanups.forEach((c) => c());
}
