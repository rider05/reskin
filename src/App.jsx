import { useEffect, useRef, useState } from "react";
import { styles } from "./themes";

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function App() {
  const [theme, setTheme] = useState(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    return styles.some((s) => s.id === hash) ? hash : "swiss";
  });
  const canvasRef = useRef(null);
  const lastTheme = useRef(theme);

  const current = styles.find((s) => s.id === theme) ?? styles[0];

  useEffect(() => {
    window.history.replaceState(null, "", `#${theme}`);
    if (lastTheme.current === theme) return;
    lastTheme.current = theme;

    const canvas = canvasRef.current;
    if (!canvas || reducedMotion() || !canvas.animate) return;
    canvas.animate(
      [
        { opacity: 0.65, transform: "translateY(4px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 280, easing: "ease-out" }
    );
  }, [theme]);

  useEffect(() => {
    let queued = false;

    const onScroll = () => {
      const canvas = canvasRef.current;
      if (
        !canvas ||
        canvas.dataset.theme !== "para" ||
        reducedMotion() ||
        queued
      )
        return;

      queued = true;
      requestAnimationFrame(() => {
        const top = canvas.getBoundingClientRect().top;
        canvas.style.setProperty("--para-shift", (top * -0.05).toFixed(1) + "px");
        queued = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const select = (id) => {
    setTheme(id);
    if (window.matchMedia("(max-width: 1080px)").matches) {
      canvasRef.current?.scrollIntoView({
        behavior: reducedMotion() ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="app">
      <aside className="rail">
        <p className="rail-kicker">Style lab</p>
        <h1>
          One page.
          <br />
          Sixteen skins.
        </h1>
        <p className="rail-lede">
          Pick a preview. The whole page below re-skins in that style — nav,
          hero, buttons, cards, and all.
        </p>

        <div className="now">
          <span className="now-label">
            <i className="now-dot" />
            Now showing
          </span>
          <strong id="nowName" aria-live="polite">
            {current.name}
          </strong>
          <p className="now-desc" id="nowDesc">
            {current.desc}
          </p>
        </div>

        <div className="picker-head">
          <span>Choose a style</span>
          <span>{styles.length}</span>
        </div>

        <div className="picker" role="group" aria-label="Choose a visual style">
          {styles.map((style) => {
            const active = style.id === theme;
            return (
              <button
                key={style.id}
                className={`tile${active ? " is-active" : ""}`}
                type="button"
                data-theme={style.id}
                aria-pressed={active}
                onClick={() => select(style.id)}
              >
                <span
                  className={`tile-art art-${style.id}`}
                  aria-hidden="true"
                >
                  <i />
                  <i />
                </span>
                <span className="tile-name">
                  <span className="tile-no">{style.no}</span>
                  {style.tile}
                </span>
              </button>
            );
          })}
        </div>

        <p className="rail-note">
          Same words, sixteen design languages. Colours and type are placeholder
          — pick a direction and we take it further.
        </p>
      </aside>

      <main className="stage">
        <div className="browser">
          <div className="browser-bar">
            <span className="dots">
              <i />
              <i />
              <i />
            </span>
            <span className="url">north.studio</span>
            <span className="live">
              <i />
              Live preview
            </span>
          </div>

          <div className="canvas" data-theme={theme} ref={canvasRef}>
            <nav className="site-nav" aria-label="Demo site">
              <span className="brand">
                north<b>.</b>
              </span>
              <div className="nav-links">
                <span>Work</span>
                <span>Studio</span>
                <span>Journal</span>
              </div>
              <span className="nav-cta">Start a project</span>
            </nav>

            <header className="hero">
              <div className="hero-copy">
                <p className="eyebrow">
                  Independent design studio — est. 2016
                </p>
                <h1>
                  <span>Make the complex</span>
                  <span>feel obvious.</span>
                </h1>
                <p className="hero-text">
                  We're a small studio building brands and websites that
                  explain themselves. Clarity first. Character always.
                </p>
                <div className="hero-actions">
                  <span className="btn primary">See the work</span>
                  <span className="btn ghost">Book a call</span>
                </div>
              </div>

              <div className="hero-visual" aria-hidden="true">
                <div className="shape shape-1" />
                <div className="shape shape-2" />
                <div className="visual-card">
                  <div className="vc-top">
                    <span>Case 014</span>
                    <span>2026</span>
                  </div>
                  <span className="vc-mark">n</span>
                  <div className="vc-bottom">
                    <span>Identity · Web</span>
                    <span>01 / 06</span>
                  </div>
                </div>
              </div>
            </header>

            <div className="logos" aria-label="Selected clients">
              <span className="logos-label">As seen in</span>
              <b>Monocle</b>
              <b>Dwell</b>
              <b>It's Nice That</b>
              <b>Fast Co.</b>
              <b>Awwwards</b>
            </div>

            <section className="features" aria-label="What we do">
              <article className="feature">
                <span className="f-no">01</span>
                <h2>Strategy</h2>
                <p>
                  Positioning, naming, and the story that makes the work easy to
                  say yes to.
                </p>
              </article>
              <article className="feature">
                <span className="f-no">02</span>
                <h2>Identity</h2>
                <p>
                  Logos, type, and systems that hold together everywhere they
                  land.
                </p>
              </article>
              <article className="feature">
                <span className="f-no">03</span>
                <h2>Digital</h2>
                <p>
                  Sites and products built with restraint, speed, and a little
                  delight.
                </p>
              </article>
            </section>

            <section className="statement">
              <blockquote>
                “Good design doesn't shout. It makes the next step obvious.”
              </blockquote>
              <p className="cite">Studio north — working principle no. 1</p>
            </section>

            <footer className="site-footer">
              <div>
                <span className="f-label">New business</span>
                <span className="f-link">hello@north.studio</span>
              </div>
              <div className="f-meta">
                <span>London · Amsterdam</span>
                <span>Instagram</span>
                <span>© 2026 North Studio</span>
              </div>
            </footer>
          </div>
        </div>
      </main>
    </div>
  );
}
