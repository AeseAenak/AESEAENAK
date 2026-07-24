"use client";

import { useEffect } from "react";
import { bootCinema } from "@/lib/cinema/engine";

export default function Home() {
  useEffect(() => {
    const cleanup = bootCinema();
    return cleanup;
  }, []);

  return (
    <>
      {/* ============ FIXED BACKGROUND ============ */}
      <div className="cinema-bg" aria-hidden="true">
        <div className="cinema-bg__gradient" />
        <div className="cinema-bg__spotlight" data-spotlight />
        <canvas className="cinema-bg__dust" data-dust-canvas />
        <div className="cinema-bg__scanlines" />
        <div className="cinema-bg__grain" />
        <div className="cinema-bg__vignette" />
      </div>

      {/* ============ CUSTOM CURSOR ============ */}
      <div className="c-cursor" data-cursor aria-hidden="true">
        <div className="c-cursor__ring" />
        <div className="c-cursor__dot" />
        <svg className="c-cursor__icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M8 5v14l11-7z" fill="currentColor" />
        </svg>
        <svg className="c-cursor__ticket" width="22" height="18" viewBox="0 0 24 20" fill="none">
          <path d="M2 3h20v3a2 2 0 0 0 0 8v3H2v-3a2 2 0 0 0 0-8V3z" fill="currentColor" />
          <path d="M12 3v14" stroke="rgba(0,0,0,0.3)" strokeDasharray="2 2" />
        </svg>
        <svg className="c-cursor__aperture" width="34" height="34" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="var(--gold-bright)" strokeWidth="1.2" />
          <path d="M12 3l4 6M21 12l-7 1M16 21l-4-6M3 12l7-1M8 3l4 6M3 12l7 1M8 21l4-6M21 12l-7-1" stroke="var(--gold-bright)" strokeWidth="1" />
        </svg>
      </div>

      {/* ============ LOADER ============ */}
      <div className="c-loader" data-loader>
        <div className="c-loader__beam" data-loader-beam />
        <div className="c-loader__dot" data-loader-dot />
        <div className="c-loader__countdown" data-loader-countdown>
          <div className="c-loader__ring" data-loader-ring />
          <div className="c-loader__num" data-loader-num>3</div>
          <div className="c-loader__caption">Now Showing</div>
        </div>
        <div className="c-loader__progress" data-loader-progress>
          <span />
        </div>
      </div>

      {/* ============ CURTAIN REVEAL ============ */}
      <div className="c-curtain" data-curtain aria-hidden="true">
        <div className="c-curtain__panel c-curtain__panel--left" data-curtain-left />
        <div className="c-curtain__panel c-curtain__panel--right" data-curtain-right />
      </div>
      <div className="c-curtain__valance" data-curtain-valance />
      <div className="c-curtain__rays" data-curtain-rays />

      {/* ============ NAV + INDICATORS ============ */}
      <nav className="c-nav" data-nav>
        <div className="c-nav__left">
          <a href="#hero" className="c-nav__brand" data-cursor="link">
            Ae se Ae<span>na</span>k
          </a>
          <span className="c-live" data-cursor="link" style={{ opacity: 0, willChange: "opacity" }} data-nav-live>Box Office Open</span>
        </div>
        <div className="c-nav__links">
          <a href="#about" data-cursor="link">About</a>
          <a href="#journey" data-cursor="link">Journey</a>
          <a href="#categories" data-cursor="link">Awards</a>
          <a href="#films" data-cursor="link">Films</a>
          <a href="#schedule" data-cursor="link">Schedule</a>
          <a href="#gallery" data-cursor="link">Gallery</a>
        </div>
        <a href="#register" className="c-nav__cta" data-cursor="link">Get Pass</a>
      </nav>

      <div className="c-progress" data-progress />
      <div className="c-side" data-side>
        <span className="c-side__line" />
        Reel 01 · Ae se Aenak 2025
      </div>
      <div className="c-scrolldown" data-scrolldown>
        Scroll to begin
        <span className="c-scrolldown__bar" />
      </div>

      {/* ============ STAGE ============ */}
      <main className="c-stage" data-stage>
        {/* ---------- HERO ---------- */}
        <section className="c-hero" id="hero">
          <div className="c-hero__corners">
            <span /><span /><span /><span />
          </div>
          <div className="c-hero__meta">
            <span>EST. <b>2025</b></span>
            <span><b>2</b>nd Edition</span>
            <span>Coming Soon · <b>Dates TBA</b></span>
          </div>
          <div className="c-hero__reel3d" data-reel3d />
          <div className="c-hero__inner">
            <div className="c-hero__pre">Interschool Film Festival</div>
            <h1 className="c-hero__title" data-split="chars" data-hero-title>
              Ae se Ae<span className="accent">na</span>k
            </h1>
            <div className="c-hero__edition" data-hero-edition>2.0 this year</div>
            <p className="c-hero__sub" data-reveal-words>
              Every frame tells a story — and every story deserves its spotlight.
            </p>
            <p className="c-hero__tag">Multi-City · National · Student Cinema</p>
            <div className="c-hero__cta">
              <a href="#about" className="c-btn c-btn--primary" data-ripple data-cursor="link">
                <span className="c-btn__fill" />
                Enter Festival
              </a>
              <a href="#films" className="c-btn c-btn--ghost" data-ripple data-cursor="play">
                <span className="c-btn__fill" />
                Watch Trailer
              </a>
              <a href="#register" className="c-btn c-btn--ghost" data-ripple data-cursor="ticket">
                <span className="c-btn__fill" />
                Register
              </a>
            </div>
          </div>
        </section>

        {/* ---------- BROCHURE ---------- */}
        <section className="c-section" id="about">
          <div className="c-section__head" style={{ textAlign: "center", alignItems: "center" }}>
            <span className="c-kicker"><i />The Festival Brochure<i /></span>
            <h2 className="c-section__title" data-split="lines" data-reveal>
              Read the <em>story so far.</em>
            </h2>
            <p className="c-section__sub" style={{ margin: "0 auto" }}>
              Everything about Ae se Aenak 2.0 — categories, rules, how to submit, and what to expect. Tap the brochure to open it.
            </p>
          </div>
          <div className="c-container">
            <div className="c-brochure__grid">
              {/* INTERSCHOOL */}
              <div className="c-brochure" data-brochure data-pdf="/brochure/ae-se-aenak-2.0-brochure.pdf" data-title="Interschool Brochure" data-cursor="link">
                <div className="c-brochure__card" data-brochure-card>
                  <div className="c-brochure__thumb" data-brochure-thumb>
                    <img src="/brochure/brochure-thumb.jpg" alt="Ae se Aenak 2.0 Interschool Brochure" loading="lazy" />
                    <div className="c-brochure__veil" />
                    <div className="c-brochure__shine" />
                    <div className="c-brochure__badge c-brochure__badge--inter">Inter</div>
                  </div>
                  <div className="c-brochure__meta">
                    <div className="c-brochure__label">Between Schools</div>
                    <div className="c-brochure__title">Interschool <em>Brochure</em></div>
                    <div className="c-brochure__hint">
                      <span className="c-brochure__icon" />
                      Click to open
                    </div>
                  </div>
                </div>
              </div>

              {/* INTRASCHOOL */}
              <div className="c-brochure" data-brochure data-pdf="/brochure/ae-se-aenak-2.0-intraschool-brochure.pdf" data-title="Intraschool Brochure" data-cursor="link">
                <div className="c-brochure__card" data-brochure-card>
                  <div className="c-brochure__thumb" data-brochure-thumb>
                    <img src="/brochure/brochure-thumb-intraschool.jpg" alt="Ae se Aenak 2.0 Intraschool Brochure" loading="lazy" />
                    <div className="c-brochure__veil" />
                    <div className="c-brochure__shine" />
                    <div className="c-brochure__badge c-brochure__badge--intra">Intra</div>
                  </div>
                  <div className="c-brochure__meta">
                    <div className="c-brochure__label">Within Your School</div>
                    <div className="c-brochure__title">Intraschool <em>Brochure</em></div>
                    <div className="c-brochure__hint">
                      <span className="c-brochure__icon" />
                      Click to open
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- PROJECTOR ---------- */}
        <section className="c-section" id="projector-section" style={{ paddingTop: 0 }}>
          <div className="c-container c-container--narrow" style={{ textAlign: "center" }}>
            <div className="c-projector" data-projector>
              <div className="c-projector__beam" data-projector-beam />
              <div className="c-projector__machine">
                <div className="c-projector__reel"><i /><i style={{ transform: "translateX(-50%) rotate(60deg)" }} /><i style={{ transform: "translateX(-50%) rotate(120deg)" }} /></div>
                <div className="c-projector__body">
                  <div className="c-projector__lens" />
                </div>
                <div className="c-projector__reel"><i /><i style={{ transform: "translateX(-50%) rotate(60deg)" }} /><i style={{ transform: "translateX(-50%) rotate(120deg)" }} /></div>
              </div>
            </div>
            <p className="eyebrow-dim" style={{ marginTop: "1rem" }}>35mm · 24fps · Dolby Atmos</p>
          </div>
        </section>

        {/* ---------- JOURNEY TIMELINE ---------- */}
        <section className="c-section" id="journey">
          <div className="c-section__head">
            <span className="c-kicker"><i />Storyboard<i /></span>
            <h2 className="c-section__title" data-split="lines" data-reveal>
              A festival, <em>frame by frame.</em>
            </h2>
            <p className="c-section__sub">Two editions. An unbroken reel of student cinema — each year a new scene in a story still being written.</p>
          </div>
          <div className="c-timeline" data-timeline>
            <div className="c-timeline__line" />
            {[
              { y: "2025", t: "The First Light", d: "November 10–14, 2025. The festival begins — a single reel, a stage of our own, and hearts full of stories waiting to be told. The first student voices find their spotlight.", f: "Edition 01" },
              { y: "2.0", t: "Coming Soon", d: "The second edition is on its way. New voices, new frames, new stories waiting for their spotlight. Dates to be announced — stay tuned.", f: "Edition 02" },
            ].map((it) => (
              <div className="c-timeline__item" data-tl-item key={it.y}>
                <div className="c-timeline__node" />
                <div className="c-timeline__card">
                  <div className="c-timeline__year">{it.y}</div>
                  <div>
                    <div className="c-timeline__title">{it.t}</div>
                    <div className="c-timeline__desc">{it.d}</div>
                  </div>
                  <div className="c-timeline__frame">{it.f}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- CATEGORIES ---------- */}
        <section className="c-section" id="categories">
          <div className="c-section__head">
            <span className="c-kicker"><i />The Awards<i /></span>
            <h2 className="c-section__title" data-split="lines" data-reveal>
              Nine categories. <em>One spotlight.</em>
            </h2>
            <p className="c-section__sub">Each poster is a doorway. Hover to enter — tilt to feel the weight of the frame.</p>
          </div>
          <div className="c-container">
            <div className="c-posters" data-posters>
              {[
                { n: "01", t: "Best Picture" },
                { n: "02", t: "Best Direction" },
                { n: "03", t: "Best Screenplay" },
                { n: "04", t: "Best Cinematography" },
                { n: "05", t: "Best Editing" },
                { n: "06", t: "Best Sound Design" },
                { n: "07", t: "Best Animation" },
                { n: "08", t: "Best Documentary" },
                { n: "09", t: "Audience Choice" },
              ].map((p, i) => (
                <article
                  className="c-poster"
                  data-poster
                  data-cursor="play"
                  key={p.n}
                  style={{
                    background: `linear-gradient(${150 + i * 24}deg, #1b1b20, #0a0a0c 70%)`,
                  }}
                >
                  <div
                    className="c-poster__img"
                    style={{
                      background:
                        i % 3 === 0
                          ? "radial-gradient(circle at 50% 30%, rgba(232,85,48,0.5), transparent 60%), radial-gradient(circle at 70% 90%, rgba(232,85,48,0.4), transparent 60%)"
                          : i % 3 === 1
                          ? "radial-gradient(circle at 30% 70%, rgba(255,122,77,0.4), transparent 55%), linear-gradient(180deg, #14161D, #050608)"
                          : "radial-gradient(circle at 60% 40%, rgba(232,85,48,0.45), transparent 55%), radial-gradient(circle at 20% 80%, rgba(232,85,48,0.3), transparent 60%)",
                    }}
                  />
                  <div className="c-poster__veil" />
                  <div className="c-poster__shine" />
                  <div className="c-poster__play" />
                  <div className="c-poster__content">
                    <div className="c-poster__no">No. {p.n}</div>
                    <div className="c-poster__title">{p.t}</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- FEATURED FILMS ---------- */}
        <section className="c-section" id="films">
          <div className="c-section__head">
            <span className="c-kicker"><i />Now Showing<i /></span>
            <h2 className="c-section__title" data-split="lines" data-reveal>
              Featured <em>Selections</em>
            </h2>
            <p className="c-section__sub">Hover a frame to feel it breathe. The teaser stirs beneath your gaze.</p>
          </div>
          <div className="c-container">
            <div className="c-films" data-films>
              {[
                { n: "F-001", t: "The Last Lantern", dir: "A. Mehra", run: "14:22", cat: "Drama", img: "/cinema/still-1.png", d: "A lamplighter walks a city that has forgotten how to ask for light." },
                { n: "F-002", t: "Monsoon Letters", dir: "R. Nair", run: "09:48", cat: "Poetic Doc", img: "/cinema/still-2.png", d: "Ink runs down a windowpane. A grandmother dictates her last monsoon." },
                { n: "F-003", t: "Static", dir: "K. Iyer", run: "06:30", cat: "Thriller", img: "/cinema/still-3.png", d: "Between two channels of a dead radio, a voice is still broadcasting." },
                { n: "F-004", t: "Paper Boats", dir: "S. Kaur", run: "11:05", cat: "Animation", img: "/cinema/still-4.png", d: "Folded from a child's homework, a fleet sails toward a monsoon drain." },
              ].map((f) => (
                <article className="c-film" data-film key={f.n}>
                  <div className="c-film__media" data-cursor="play">
                    <span className="c-film__reel">REEL {f.n}</span>
                    <img src={f.img} alt={f.t} loading="lazy" />
                    <div className="c-film__play" />
                    <div className="cinema-bg__grain c-grain" style={{ position: "absolute", inset: 0, opacity: 0.1 }} />
                  </div>
                  <div className="c-film__info">
                    <div className="c-film__no">{f.cat}</div>
                    <h3 className="c-film__title" data-reveal-words>{f.t}</h3>
                    <p className="c-film__desc">{f.d}</p>
                    <div className="c-film__meta">
                      <span>Dir. <b>{f.dir}</b></span>
                      <span>Runtime <b>{f.run}</b></span>
                      <span>{f.n}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- SCHEDULE ---------- */}
        <section className="c-section" id="schedule">
          <div className="c-section__head">
            <span className="c-kicker"><i />Showtimes<i /></span>
            <h2 className="c-section__title" data-split="lines" data-reveal>
              Three nights, <em>one marquee.</em>
            </h2>
          </div>
          <div className="c-container">
            <div className="c-schedule__days" data-days>
              {["Opening Night · TBA", "Main Screenings · TBA", "Awards Night · TBA"].map((d, i) => (
                <button className={`c-day ${i === 0 ? "is-active" : ""}`} data-day={i} data-cursor="link" key={d}>{d}</button>
              ))}
            </div>
            <div className="c-showtimes" data-showtimes>
              {[
                { t: "TBA", m: "Doors", h: "Grand Foyer · Welcome Reel", tag: "Soon" },
                { t: "TBA", m: "Opening Film", h: "Main Hall · To Be Announced", tag: "Soon" },
                { t: "TBA", m: "Q&A", h: "Stage · With Filmmakers", tag: "Soon" },
                { t: "TBA", m: "Late Screening", h: "Annex · To Be Announced", tag: "Soon" },
              ].map((s) => (
                <div className="c-show" key={s.t + s.m}>
                  <div className="c-show__time">{s.t}<span>{s.m}</span></div>
                  <div>
                    <div className="c-show__title">{s.m}</div>
                    <div className="c-show__hall">{s.h}</div>
                  </div>
                  <div className={`c-show__tag ${s.tag === "Soon" ? "c-show__tag--live" : ""}`}>{s.tag}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- VENUE ---------- */}
        <section className="c-section" id="venue">
          <div className="c-section__head">
            <span className="c-kicker"><i />The Venue<i /></span>
            <h2 className="c-section__title" data-split="lines" data-reveal>
              Choose your <em>seat.</em>
            </h2>
            <p className="c-section__sub">The Grand Theatre — a 640-seat single screen built in 1947. Tap a seat to claim it.</p>
          </div>
          <div className="c-container">
            <div className="c-venue">
              <div data-seating>
                <div className="c-screen" />
                <div className="c-seats" data-seats />
                <div className="c-venue__legend">
                  <span><i style={{ background: "var(--smoke)" }} />Available</span>
                  <span><i style={{ background: "var(--gold)" }} />Selected</span>
                  <span><i style={{ background: "var(--ink)" }} />Taken</span>
                </div>
                <div className="c-venue__info">
                  <div><b>Address</b><span>47 Heritage Lane · Old Town</span></div>
                  <div><b>Doors</b><span>90 minutes before first show</span></div>
                </div>
              </div>
              <div>
                <div className="c-map" data-cursor="link">
                  <div className="c-map__grid" />
                  <div className="c-map__pin" />
                  <div className="c-map__label">The Grand Theatre<span>47 Heritage Lane</span></div>
                </div>
                <div className="c-venue__info">
                  <div><b>Capacity</b><span>640 Seats · Single Screen</span></div>
                  <div><b>Built</b><span>1947 · Restored 2022</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- GALLERY ---------- */}
        <section className="c-section" id="gallery">
          <div className="c-section__head">
            <span className="c-kicker"><i />Archive<i /></span>
            <h2 className="c-section__title" data-split="lines" data-reveal>
              Frames from <em>editions past.</em>
            </h2>
          </div>
          <div className="c-container">
            <div className="c-gallery" data-gallery>
              <div className="c-polaroids" data-polaroids>
                {[
                  { img: "/cinema/still-1.png", c: "Opening Night '22", r: -8 },
                  { img: "/cinema/portrait-2.png", c: "Backstage", r: 4 },
                  { img: "/cinema/still-3.png", c: "Q&A with jury", r: -5 },
                  { img: "/cinema/portrait-3.png", c: "Award night", r: 7 },
                ].map((p, i) => (
                  <div
                    className="c-polaroid"
                    data-polaroid
                    data-cursor="aperture"
                    data-img={p.img}
                    data-cap={p.c}
                    key={i}
                    style={{ transform: `rotate(${p.r}deg)` }}
                  >
                    <img src={p.img} alt={p.c} loading="lazy" />
                    <span>{p.c}</span>
                  </div>
                ))}
              </div>
              <div className="c-filmstrip" data-filmstrip>
                <div className="c-filmstrip__track" data-filmstrip-track>
                  {[
                    "/cinema/still-1.png", "/cinema/portrait-1.png", "/cinema/still-2.png",
                    "/cinema/portrait-4.png", "/cinema/still-3.png", "/cinema/portrait-2.png",
                    "/cinema/still-4.png", "/cinema/portrait-3.png",
                    "/cinema/still-1.png", "/cinema/portrait-1.png", "/cinema/still-2.png",
                    "/cinema/portrait-4.png",
                  ].map((src, i) => (
                    <div
                      className="c-filmstrip__frame"
                      data-cursor="aperture"
                      data-img={src}
                      data-cap={`Frame ${String(i + 1).padStart(2, "0")}`}
                      key={i}
                    >
                      <img src={src} alt={`Frame ${i + 1}`} loading="lazy" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- SPONSORS ---------- */}
        <section className="c-section" id="sponsors">
          <div className="c-section__head" style={{ textAlign: "center", alignItems: "center" }}>
            <span className="c-kicker"><i />With Gratitude<i /></span>
            <h2 className="c-section__title" data-split="lines" data-reveal>
              Our <em>Patrons</em>
            </h2>
          </div>
          <div className="c-container">
            <div className="c-sponsors" data-stagger>
              {[
                { n: "AURORA STUDIOS", t: "Presenting" },
                { n: "MERIDIAN PICTURES", t: "Platinum" },
                { n: "NOIR LABS", t: "Gold" },
                { n: "KINETOSCOPE", t: "Gold" },
                { n: "SILVERTONE", t: "Silver" },
                { n: "FRAME & CO.", t: "Silver" },
                { n: "PROJECTOR 47", t: "Partner" },
                { n: "OLD TOWN ARTS", t: "Partner" },
              ].map((s) => (
                <div className="c-sponsor" key={s.n}>
                  <div className="c-sponsor__name">{s.n}</div>
                  <div className="c-sponsor__tier">{s.t}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- REGISTER ---------- */}
        <section className="c-section" id="register">
          <div className="c-section__head" style={{ textAlign: "center", alignItems: "center" }}>
            <span className="c-kicker"><i />Admit One<i /></span>
            <h2 className="c-section__title" data-split="lines" data-reveal>
              Claim your <em>ticket.</em>
            </h2>
            <p className="c-section__sub" style={{ margin: "0 auto" }}>Schools and guests — register your pass below. The stub is yours.</p>
          </div>
          <div className="c-container">
            <form className="c-ticket" data-ticket data-cursor="ticket" autoComplete="on" noValidate>
              <div className="c-ticket__perforation" />
              <div className="c-ticket__stub">
                <div>
                  <div className="c-ticket__seal">Ae se Aenak · 2025 · ADMIT ONE</div>
                  <div className="c-ticket__name">Interschool Film Festival</div>
                </div>
                <div className="c-ticket__barcode" data-barcode />
              </div>
              <div className="c-ticket__body">
                <div className="c-ticket__row">
                  <div className="c-field">
                    <label>Full Name</label>
                    <input type="text" name="name" placeholder="Your name" maxLength={80} required autoComplete="name" data-cursor="link" />
                  </div>
                  <div className="c-field">
                    <label>School / City</label>
                    <input type="text" name="school" placeholder="School, City" maxLength={120} required autoComplete="organization" data-cursor="link" />
                  </div>
                </div>
                <div className="c-ticket__row">
                  <div className="c-field">
                    <label>Email</label>
                    <input type="email" name="email" placeholder="you@school.edu" maxLength={120} required pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$" autoComplete="email" data-cursor="link" />
                  </div>
                  <div className="c-field">
                    <label>Role</label>
                    <select data-cursor="link">
                      <option>Student Filmmaker</option>
                      <option>Faculty Mentor</option>
                      <option>Guest Attendee</option>
                      <option>Press</option>
                    </select>
                  </div>
                </div>
                <div className="c-field">
                  <label>Select your pass</label>
                  <div className="c-passes" data-passes>
                    {["Day Pass", "3-Day Pass", "Awards Night", "All Access"].map((p, i) => (
                      <button type="button" className={`c-pass ${i === 1 ? "is-active" : ""}`} data-pass={p} data-cursor="link" key={p}>{p}</button>
                    ))}
                  </div>
                </div>
                <button type="submit" className="c-btn c-btn--primary" data-ripple data-cursor="ticket" style={{ justifySelf: "start", marginTop: "0.6rem" }}>
                  <span className="c-btn__fill" />
                  Issue My Ticket
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* ---------- FOOTER CREDITS ---------- */}
      <footer className="c-credits" data-credits>
        <div className="c-credits__marquee" data-marquee>
          Ae se Aenak · Every frame tells a story · Ae se Aenak · Every frame tells a story ·&nbsp;
        </div>
        <div className="c-credits__roll" data-credits-roll>
          <div className="c-credits__track" data-credits-track>
            <div className="c-credit-block">
              <h5>Festival Director</h5>
              <p>To Be Announced</p>
            </div>
            <div className="c-credit-block">
              <h5>Selection Committee</h5>
              <p>To Be Announced</p>
            </div>
            <div className="c-credit-block">
              <h5>Programme Curation</h5>
              <p>The Ae se Aenak Crew</p>
            </div>
            <div className="c-credit-block">
              <h5>Sound &amp; Projection</h5>
              <p>The Grand Theatre · 1947</p>
            </div>
            <div className="c-credit-block">
              <h5>Participating Schools</h5>
              <p>48 institutions · 12 cities</p>
            </div>
            <div className="c-credit-block">
              <h5>Special Thanks</h5>
              <p>To every student who pressed record.</p>
            </div>
          </div>
        </div>
        <div className="c-credits__bottom">
          <div className="c-credits__brand">Ae se Ae<span>na</span>k</div>
          <div className="c-credits__copy">© 2025 · Interschool Film Festival</div>
          <div className="c-credits__social">
            <a href="#hero" data-cursor="link">Instagram</a>
            <a href="#hero" data-cursor="link">YouTube</a>
            <a href="#hero" data-cursor="link">Letterboxd</a>
          </div>
        </div>
      </footer>

      {/* ---------- BROCHURE VIEWER ---------- */}
      <div className="c-brochure__overlay" data-brochure-overlay>
        <div className="c-brochure__viewer" data-brochure-viewer>
          <div className="c-brochure__titlebar">
            <a className="c-brochure__download" href="#" download data-cursor="link">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Download
            </a>
            <span className="c-brochure__viewer-title" data-brochure-viewer-title>Brochure</span>
            <button className="c-brochure__close" data-brochure-close aria-label="Close brochure" data-cursor="link">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" /></svg>
            </button>
          </div>
          <iframe data-brochure-iframe title="Ae se Aenak 2.0 Brochure" />
        </div>
      </div>

      {/* ---------- LIGHTBOX ---------- */}
      <div className="c-lightbox" data-lightbox>
        <button className="c-lightbox__close" data-lightbox-close aria-label="Close" data-cursor="link">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" /></svg>
        </button>
        <img className="c-lightbox__img" data-lightbox-img alt="" />
        <div className="c-lightbox__caption" data-lightbox-cap />
      </div>
    </>
  );
}
