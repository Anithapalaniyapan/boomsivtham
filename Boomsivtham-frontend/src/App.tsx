import * as React from "react";
import { services, core, tasks, guides } from "./services";
function Guide({ i }: { i: number }) {
  return (
    <details className="guide">
      <summary>{"View service details"}</summary>
      <div>
        <strong>{"When to book"}</strong>
        <p>{guides[i][0]}</p>
        <strong>{"What we check"}</strong>
        <p>{guides[i][1]}</p>
        <strong>What to share</strong>
        <p>{services[i][2]}</p>
      </div>
    </details>
  );
}
function Icon({ i }: { i: number }) {
  const paths = [
    "M3 5h13a5 7 0 1 1 0 14H3ZM16 5a5 7 0 1 0 0 14M6 6v12M9 6v12",
    "M3 4h18v16H3ZM6 8h12M6 12h12M6 16h12",
    "M9 3h6v6l6 6v2H3v-2l6-6ZM6 21h12M9 9h6",
    "M3 7h18v12H3ZM12 7V3M10 3h4M15 13a3 3 0 1 1-6 0 3 3 0 1 1 6 0M5 21h3m8 0h3",
    "M2 8h9a3 3 0 1 0-3-3M2 12h17a2 2 0 1 0-2-2M2 16h11a3 3 0 1 1-3 3",
    "M10 17a7 7 0 1 1 0-14 7 7 0 1 1 0 14Zm5-2 6 6",
    "M3 20 18 5M15 4l5 5M12 7l5 5M9 10l5 5M6 13l5 5",
    "M4 4h16v17H4ZM8 12l3 3 5-6",
    "M12 2C10 6 4 11 4 15a8 8 0 0 0 16 0c0-4-6-9-8-13ZM8 15q0 4 4 4",
    "M4 2h16v20H4ZM4 7h16M7 5h1M17 14a5 5 0 1 1-10 0 5 5 0 1 1 10 0",
    "M2 4h17a2 2 0 0 1 0 4H5a2 2 0 0 0 0 4h14a2 2 0 0 1 0 4H5a2 2 0 0 0 0 4h17",
    "M3 21h18M6 21l2-13h6l2 13M8 12h6M10 5q0-3 4-3m0 3q2-2 6-2",
  ];
  return (
    <svg
      aria-hidden="true"
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[i]} />
    </svg>
  );
}
function Example({ examples, n }: { examples: string; n: number }) {
  return (
    <div
      className="sample"
      role="img"
      aria-label={
        [
          "Dust-covered square duct",
          "Clean square duct",
          "Negative-air extraction machine connected to ductwork",
        ][n]
      }
      style={{
        backgroundImage: "url(" + examples + ")",
        backgroundPosition: "center " + [1, 50, 99][n] + "%",
      }}
    />
  );
}
function Cleaning({
  examples,
  footage,
}: {
  examples: string;
  footage: string;
}) {
  const [view, V] = React.useState(1),
    [split, D] = React.useState(49);
  return (
    <div className="demo">
      <div className="scene" style={{ position: "relative" }}>
        {view === 1 && footage ? (
          <video
            controls
            playsInline
            preload="metadata"
            src={footage}
            style={{ display: "block", width: "100%" }}
          />
        ) : (
          <>
            <Example
              examples={examples}
              n={view === 0 ? 0 : view === 3 ? 2 : 1}
            />
            {view === 1 && (
              <>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    clipPath: "inset(0 " + (100 - split) + "% 0 0)",
                  }}
                >
                  <Example examples={examples} n={0} />
                </div>
                <div className="divider" style={{ left: split + "%" }}>
                  <b>↔</b>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={split}
                  aria-label="Compare dusty and clean duct"
                  onChange={(e) => D(+e.target.value)}
                />
              </>
            )}
            <span className="caption">ILLUSTRATIVE IMAGE</span>
          </>
        )}
      </div>
      <div className="tools">
        {["Before", footage ? "Demo" : "Compare", "After", "On site"].map(
          (x, j) => (
            <button key={x} aria-pressed={view === j} onClick={() => V(j)}>
              {x}
            </button>
          ),
        )}
      </div>
    </div>
  );
}
function Photo({ i, photos }: { i: number; photos: string }) {
  const descriptions = [
    "Technician cleaning industrial ventilation ductwork",
    "Rotary brush inside a ventilation duct",
    "Vacuuming a ceiling grille",
    "Cleaning a stainless steel kitchen hood",
    "Inspection robot in a duct",
    "Measuring airflow at a vent",
  ];
  return (
    <div
      className="photo"
      role="img"
      aria-label={descriptions[i]}
      style={{
        backgroundImage: "url(" + photos + ")",
        backgroundPosition:
          (i % 2 ? "99%" : "1%") +
          " " +
          [0.6, 50, 99.4][Math.floor(i / 2)] +
          "%",
      }}
    />
  );
}
function SquareDuct() {
  const initial = [-0.65, 0.34];
  const [[yaw, pitch], turn] = React.useState(initial);
  const drag = React.useRef<number[] | null>(null);
  const id = React.useId().replace(/:/g, "");
  const ca = Math.cos(yaw),
    sa = Math.sin(yaw),
    cb = Math.cos(pitch),
    sb = Math.sin(pitch);
  function project([x, y, z]: number[]) {
    const d = z * ca - x * sa;
    return [
      300 + 108 * (x * ca + z * sa),
      210 + 108 * (y * cb + d * sb),
      d * cb - y * sb,
    ];
  }
  const points = (arr: number[][]) =>
    arr.map((v) => project(v).slice(0, 2).join(",")).join(" ");
  const panels: { depth: number; body: React.ReactElement }[] = [];
  const ring = (z: number, w: number) => [
    [-w, -w, z],
    [w, -w, z],
    [w, w, z],
    [-w, w, z],
  ];
  const paint = (n: number) => "url(#" + id + "g" + n + ")";
  for (let j = 0; j < 4; j++) {
    const k = (j + 1) % 4;
    const edge = (z: number, w = 1) => [ring(z, w)[j], ring(z, w)[k]];
    const mid = project(edge(0)[0].map((x, i) => (x + edge(0)[1][i]) / 2))[2];
    const outer = mid > 0;
    const p = [...edge(-1.48), ...edge(1.48).reverse()];
    panels.push({
      depth: mid,
      body: (
        <g key={j}>
          <polygon
            points={points(p)}
            fill={paint(outer ? j % 2 : 2)}
            stroke="#222220"
            strokeWidth="1.6"
          />
          {outer && (
            <path
              d={"M" + points([p[0], p[2]]) + " M" + points([p[1], p[3]])}
              fill="none"
              stroke="#faf4e9"
              opacity=".29"
              strokeWidth="1.2"
            />
          )}
          {[-1.39, -0.55, 0.55, 1.39].map((z) => (
            <g key={z}>
              <polyline
                points={points(edge(z))}
                stroke="#181815"
                strokeWidth="5"
                opacity=".5"
              />
              <polyline
                points={points(edge(z + 0.017))}
                stroke="#fff8eb"
                strokeWidth="2"
                opacity={outer ? 0.86 : 0.38}
              />
            </g>
          ))}
        </g>
      ),
    });
  }
  function flange(z: number) {
    const a = ring(z, 1.075),
      b = ring(z, 0.99);
    return (
      <g>
        {a.map((v, j) => {
          const k = (j + 1) % 4;
          return (
            <g key={j}>
              <polygon
                points={points([v, a[k], b[k], b[j]])}
                fill={paint(3)}
                stroke="#49463f"
                strokeWidth="1"
              />
              {[0.05, 0.35, 0.65, 0.95].map((t) => {
                const [x, y] = project(
                  v.map((u, i) =>
                    i === 2 ? z : (u * (1 - t) + a[k][i] * t) * 0.96,
                  ),
                );
                return (
                  <circle
                    key={t}
                    cx={x}
                    cy={y}
                    r="2.6"
                    fill="#373631"
                    stroke="#fff7e6"
                    strokeWidth=".8"
                  />
                );
              })}
            </g>
          );
        })}
      </g>
    );
  }
  const end = ca > 0 ? 1.48 : -1.48;
  return (
    <div className="duct3">
      <svg
        viewBox="0 0 600 435"
        width="100%"
        tabIndex={0}
        role="group"
        aria-label="Square duct. Drag or use arrow keys to rotate."
        style={{ display: "block", touchAction: "pan-y", cursor: "grab" }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = [e.clientX, e.clientY, yaw, pitch];
        }}
        onLostPointerCapture={() => (drag.current = null)}
        onPointerMove={(e) => {
          const d = drag.current;
          if (d)
            turn([
              d[2] + (e.clientX - d[0]) * 0.011,
              Math.max(
                -0.64,
                Math.min(0.64, d[3] + (e.clientY - d[1]) * 0.007),
              ),
            ]);
        }}
        onKeyDown={(e) => {
          if (
            ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)
          ) {
            e.preventDefault();
            turn([
              yaw +
                (e.key === "ArrowLeft"
                  ? -0.14
                  : e.key === "ArrowRight"
                    ? 0.14
                    : 0),
              Math.max(
                -0.64,
                Math.min(
                  0.64,
                  pitch +
                    (e.key === "ArrowUp"
                      ? -0.1
                      : e.key === "ArrowDown"
                        ? 0.1
                        : 0),
                ),
              ),
            ]);
          }
        }}
      >
        <defs>
          {[
            ["#a6a49d", "#f6f3ed", "#bab8b0", "#e6e3d9"],
            ["#514f4c", "#b0afa8", "#eceae1", "#929088", "#55544f"],
            ["#191918", "#494842", "#222221", "#68665d"],
            ["#fffaf0", "#98968d", "#efece2"],
          ].map((colors, n) => (
            <linearGradient
              key={n}
              id={id + "g" + n}
              x1="0"
              y1="0"
              x2=".35"
              y2="1"
            >
              {colors.map((c, i) => (
                <stop key={i} offset={i / (colors.length - 1)} stopColor={c} />
              ))}
            </linearGradient>
          ))}
        </defs>
        <ellipse
          cx="300"
          cy="407"
          rx="206"
          ry="12"
          fill="#101010"
          opacity=".38"
        />
        {flange(-end)}
        {panels.sort((a, b) => a.depth - b.depth).map((p) => p.body)}
        {flange(end)}
      </svg>
      <div className="row">
        <button
          aria-label="Rotate left"
          onClick={() => turn([yaw - 0.35, pitch])}
        >
          ←
        </button>
        <span>DRAG TO ROTATE</span>
        <button onClick={() => turn(initial)}>Reset ↺</button>
        <button
          aria-label="Rotate right"
          onClick={() => turn([yaw + 0.35, pitch])}
        >
          →
        </button>
      </div>
    </div>
  );
}
export default function Site() {
  const directoryPage = location.pathname.replace(/\/$/, "") === "/services";
  const photos = "/services.png",
    examples = "/duct.png",
    brand = "Boomsivtham";
  const intro =
    "Deep cleaning and maintenance for hotels, restaurants, factories and commercial buildings. We remove grease, dust and sediment to support fire safety and improve air and water quality.";
  const recipient = import.meta.env.VITE_QUOTE_EMAIL || "";
  const footage = import.meta.env.VITE_CLEANING_VIDEO || "";
  const root = React.useRef<HTMLDivElement>(null);
  const [menu, M] = React.useState(false),
    [s, S] = React.useState(0),
    [review, R] = React.useState<Record<string, string> | null>(null);
  function go(key: string) {
    M(false);
    root.current
      ?.querySelector('[data-area="' + key + '"]')
      ?.scrollIntoView({ behavior: "smooth" });
  }
  const [expanded, E] = React.useState(false);
  const [issue, I] = React.useState(false);
  const [pick, B] = React.useState(0);
  const [saved, L] = React.useState<number[]>([]);
  const order = services.map((_, i) => i);
  const issues = [
    "Dust around AC vents",
    "Hard-to-reach duct runs",
    "Grease in kitchen hoods",
    "Dust on production lines",
    "Buildup in industrial stacks",
    "Specialist sanitation review",
    "Odours that keep returning",
    "Restricted outdoor air intake",
    "Sediment in water tanks",
    "Dryers taking longer",
  ];
  const additional = saved.filter((n) => n !== s);
  const call = (
    <div className="numbers">
      <a className="dial" href="tel:+918300825492">
        +91 83008 25492
      </a>
      <a className="dial" href="tel:+918248418234">
        +91 82484 18234
      </a>
    </div>
  );
  function book(i: number) {
    S(i);
    R(null);
    go("Quote");
  }
  const logo = (
    <a className="logo" aria-label={brand + " home"} href="/">
      {brand === "Boomsivtham" ? (
        <svg
          aria-hidden="true"
          viewBox="36 22 2670 790"
          style={{
            display: "block",
            width: "100%",
            height: "auto",
            background: "#FFF7E8",
            borderRadius: 5,
          }}
        >
          <g fill="#142655">
            <path d="M126 158L238 93L296 125L190 194Z M119 166L185 202V565L119 606Z M194 201L300 134V273L194 333Z M194 456L232 435V536L194 559Z M319 385L369 356L463 410V467Z M356 612L463 550V666L356 735Z M472 411L567 357V602L472 660Z" />
            <path
              fill="#2146C7"
              d="M194 343L365 246V348L194 447Z M374 242L562 348L468 402L374 348Z M125 614L236 544L347 610V738Z"
            />
            <circle cx="134" cy="204" r="9" fill="#FFF7E8" />
            <circle cx="164" cy="224" r="9" fill="#FFF7E8" />
            <circle cx="219" cy="213" r="9" fill="#FFF7E8" />
            <circle cx="249" cy="197" r="9" fill="#FFF7E8" />
            <circle cx="278" cy="176" r="9" fill="#FFF7E8" />
            <circle cx="392" cy="276" r="9" fill="#FFF7E8" />
            <circle cx="393" cy="336" r="9" fill="#FFF7E8" />
            <circle cx="344" cy="338" r="9" fill="#FFF7E8" />
            <circle cx="498" cy="423" r="9" fill="#FFF7E8" />
            <circle cx="544" cy="396" r="9" fill="#FFF7E8" />
            <circle cx="544" cy="587" r="9" fill="#FFF7E8" />
            <circle cx="499" cy="614" r="9" fill="#FFF7E8" />
            <circle cx="324" cy="631" r="9" fill="#FFF7E8" />
            <circle cx="324" cy="700" r="9" fill="#FFF7E8" />
            <circle cx="168" cy="611" r="9" fill="#FFF7E8" />
            <circle cx="162" cy="550" r="9" fill="#FFF7E8" />
            <g transform="translate(646 326) scale(1.75)">
              <path
                fillRule="evenodd"
                transform="translate(0 0)"
                d="M0 0H57Q91 0 91 26Q91 42 76 48Q95 54 95 73Q95 100 58 100H0ZM25 20V40H52Q65 40 65 30T52 20ZM25 59V80H55Q69 80 69 70T55 59Z"
              />
              <path
                fillRule="evenodd"
                transform="translate(103 0)"
                d="M53 -2A53 52 0 1 0 53 102A53 52 0 1 0 53 -2M53 21A27 29 0 1 0 53 79A27 29 0 1 0 53 21"
              />
              <path
                fillRule="evenodd"
                transform="translate(217 0)"
                d="M53 -2A53 52 0 1 0 53 102A53 52 0 1 0 53 -2M53 21A27 29 0 1 0 53 79A27 29 0 1 0 53 21"
              />
              <path
                fillRule="evenodd"
                transform="translate(334 0)"
                d="M0 100V0H26L55 45L84 0H110V100H85V39L58 80H52L25 39V100Z"
              />
              <path
                fillRule="evenodd"
                transform="translate(454 0)"
                d="M85 13L71 32Q58 21 39 21Q26 21 26 29Q26 35 48 40Q88 48 88 70Q88 102 45 102Q17 102 0 85L15 67Q29 80 47 80Q62 80 62 72Q62 66 40 61Q1 54 1 30Q1 -2 42 -2Q68 -2 85 13Z"
              />
              <path
                fillRule="evenodd"
                transform="translate(552 0)"
                d="M0 0H26V100H0Z"
              />
              <path
                fillRule="evenodd"
                transform="translate(586 0)"
                d="M0 0H29L54 69L79 0H108L68 100H40Z"
              />
              <path
                fillRule="evenodd"
                transform="translate(690 0)"
                d="M0 0H94V23H60V100H34V23H0Z"
              />
              <path
                fillRule="evenodd"
                transform="translate(795 0)"
                d="M0 0H26V38H70V0H96V100H70V61H26V100H0Z"
              />
              <path
                fillRule="evenodd"
                transform="translate(898 0)"
                d="M0 100L41 0H69L110 100H82L75 81H35L28 100ZM43 60H67L55 27Z"
              />
              <path
                fillRule="evenodd"
                transform="translate(1016 0)"
                d="M0 100V0H26L55 45L84 0H110V100H85V39L58 80H52L25 39V100Z"
              />
            </g>
          </g>
        </svg>
      ) : (
        brand
      )}
    </a>
  );
  const slugs = [
    "hvac",
    "robotic",
    "kitchen-exhaust",
    "industrial",
    "chimney",
    "sanitization",
    "odor",
    "fresh-air",
    "water-tank",
    "laundry",
  ];
  React.useEffect(() => {
    if (!directoryPage) return;
    const n = slugs.indexOf(
      new URLSearchParams(window.location.search).get("service") || "",
    );
    if (n < 0) return;
    B(n);
    S(n);
    E(true);
    const timer = setTimeout(
      () =>
        root.current
          ?.querySelector(".focusCard")
          ?.scrollIntoView({ block: "start" }),
      160,
    );
    return () => clearTimeout(timer);
  }, [directoryPage]);
  const quote = (
    <button className="cta" onClick={() => go("Quote")}>
      Request a quote <span>↗</span>
    </button>
  );
  return (
    <div
      ref={root}
      className="bs min-h-screen bg-royal text-cream"
      style={{ width: "100%", height: "auto" }}
      data-area="Home"
    >
      <header className="wrap row flex items-center justify-between">
        {logo}
        <nav className={menu ? "open" : ""}>
          <a href="/">Home</a>
          <a href="/services" aria-current={directoryPage ? "page" : undefined}>
            Services
          </a>
          {(directoryPage ? ["FAQs", "Quote"] : ["About", "Our process"]).map(
            (x) => (
              <button key={x} onClick={() => go(x)}>
                {x}
              </button>
            ),
          )}
        </nav>
        {call}
        <button className="menu" aria-expanded={menu} onClick={() => M(!menu)}>
          {menu ? "Close ×" : "Menu ☰"}
        </button>
      </header>
      {!directoryPage && (
        <>
          <section className="wrap layoutGrid hero">
            <div>
              <small>Certified fire safety & hygiene standards</small>
              <h1>
                Commercial kitchen exhaust, HVAC & water tank cleaning
                <span style={{ color: "#FAEFD9" }}>.</span>
              </h1>
              <p>{intro}</p>
              <div className="actions flex flex-wrap items-center">
                <a className="cta" href="/services">
                  Explore services ↗
                </a>
              </div>
            </div>
            <Cleaning examples={examples} footage={footage} />
          </section>
          <div className="wrap metrics">
            {[
              ["500+", "Kitchens cleaned"],
              ["100%", "Fire code approved"],
              ["24/7", "Rapid response"],
            ].map(([n, t]) => (
              <div key={n}>
                <b>{n}</b>
                {t}
              </div>
            ))}
          </div>
          <section className="paper bg-beige text-navy">
            <div className="wrap featured">
              <small>Featured services</small>
              <div className="row">
                <h2>Duct cleaning services</h2>
                <a className="allLink" href="/services">
                  View all 10 services ↗
                </a>
              </div>
              <div className="highlights">
                {[2, 0, 3, 1].map((n) => (
                  <a
                    className="feature block overflow-hidden rounded-xl bg-ivory transition-transform hover:-translate-y-1"
                    key={n}
                    href={"/services?service=" + slugs[n]}
                  >
                    <Photo photos={photos} i={[2, 4, 3, 1][n]} />
                    <div>
                      <h3>
                        {
                          [
                            "HVAC ducts",
                            "Robotic cleaning",
                            "Kitchen exhaust",
                            "Industrial ducts",
                          ][n]
                        }
                      </h3>
                      <b aria-hidden="true">↗</b>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
      {directoryPage && (
        <>
          <section className="wrap serviceIntro">
            <small>
              <a href="/">Home</a> / Services
            </small>
            <h1>
              Cleaning services<span style={{ color: "#FAEFD9" }}>.</span>
            </h1>
            <p>
              Explore our 10 services and choose what to include in your site
              inspection.
            </p>
            {quote}
          </section>
          <section className="paper bg-beige text-navy" data-area="Services">
            <div className="wrap">
              <small>Service finder</small>
              <h2>What needs attention?</h2>
              <p>
                Browse by service or by the issue you’ve noticed. Select a name
                to see the work involved.
              </p>
              <div className="switcher">
                {["By service", "By issue"].map((v, j) => (
                  <button
                    key={v}
                    aria-pressed={issue === !!j}
                    onClick={() => I(!!j)}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <div className="finder">
                <div className={expanded ? "directory expanded" : "directory"}>
                  {order.map((n, j) => (
                    <React.Fragment key={n}>
                      {j === 7 && <h4>Additional cleaning services</h4>}
                      <button
                        aria-pressed={pick === n}
                        onClick={() => {
                          B(n);
                          S(n);
                          R(null);
                          if ((root.current?.clientWidth || 1200) < 760)
                            root.current
                              ?.querySelector(".focusCard")
                              ?.scrollIntoView({ block: "start" });
                        }}
                      >
                        <span>{String(j + 1).padStart(2, "0")}</span>
                        {issue ? issues[n] : services[n][0]}
                        <b>
                          {saved.includes(n) ? "✓" : pick === n ? "→" : "↗"}
                        </b>
                      </button>
                    </React.Fragment>
                  ))}
                  <button
                    className="expandAll"
                    aria-expanded={expanded}
                    onClick={() => E(!expanded)}
                  >
                    {expanded
                      ? "Show fewer services ↑"
                      : "Show all 10 services ↓"}
                  </button>
                </div>
                <div className="focusCard">
                  <div key={pick} className="focusIn" aria-live="polite">
                    {pick < 4 ? (
                      <Photo photos={photos} i={[2, 4, 3, 1][pick]} />
                    ) : (
                      <div className="symbol">
                        <Icon i={[1, 3, 2, 0, 11, 7, 4, 4, 8, 9][pick]} />
                      </div>
                    )}
                    <div className="inside">
                      <small>
                        {String(order.indexOf(pick) + 1).padStart(2, "0")} / 10
                        · {issue ? "Suggested service" : "Service overview"}
                      </small>
                      <h3>{services[pick][0]}</h3>
                      <p>{services[pick][1]}</p>
                      {core.includes(pick) && (
                        <ul>
                          {tasks[core.indexOf(pick)].map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      )}

                      <Guide i={pick} />
                      <div className="actions flex flex-wrap items-center">
                        <button className="cta" onClick={() => book(pick)}>
                          Request inspection ↗
                        </button>
                        <button
                          aria-pressed={saved.includes(pick)}
                          onClick={() =>
                            L(
                              saved.includes(pick)
                                ? saved.filter((x) => x !== pick)
                                : [...saved, pick],
                            )
                          }
                        >
                          {saved.includes(pick)
                            ? "✓ Saved · Remove"
                            : "+ Save service"}
                        </button>
                      </div>
                    </div>
                  </div>
                  {saved.length > 0 && (
                    <div className="tray">
                      <button onClick={() => book(saved[0])}>
                        Review {saved.length} saved{" "}
                        {saved.length === 1 ? "service" : "services"} ↗
                      </button>
                      <button onClick={() => L([])}>Clear</button>
                    </div>
                  )}
                  <button className="backList" onClick={() => go("Services")}>
                    ↑ Browse all services
                  </button>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
      {!directoryPage && (
        <section className="wrap" data-area="About">
          <div className="layoutGrid">
            <div>
              <small>About {brand}</small>
              <h2>Built around your operating hours.</h2>
              <p>
                We work with facility managers to plan duct cleaning around
                shift changes, kitchen closures and scheduled maintenance. Each
                plan starts with the areas you need to keep running.
              </p>
            </div>
            <SquareDuct />
          </div>
          <div className="steps" data-area="Our process">
            {[
              [
                "Map the duct route",
                "We trace the ductwork with your team, mark access points and identify the sections that need cleaning.",
              ],
              [
                "Remove the buildup",
                "We switch off the affected equipment, open the agreed access points and extract dust and grease from the ductwork.",
              ],
              [
                "Review together",
                "We walk through the cleaned sections with your team, check the results together and note any follow-up work.",
              ],
            ].map(([a, b], i) => (
              <article key={a}>
                <small>
                  <Icon i={5 + i} /> Step 0{i + 1}
                </small>
                <h3>{a}</h3>
                <p>{b}</p>
              </article>
            ))}
          </div>
        </section>
      )}
      <div className="paper bg-beige text-navy">
        {directoryPage && (
          <section className="wrap layoutGrid start" data-area="FAQs">
            <div>
              <small>FAQs</small>
              <h2>Before the visit</h2>
            </div>
            <div>
              {[
                [
                  "How should we plan kitchen exhaust inspections?",
                  "Record your cooking hours, fuel type and grease levels at the hood, duct and fan. We use those details to plan the inspection and agree on a cleaning window.",
                ],
                [
                  "Which parts of the AC system do you clean?",
                  "We clean ducts, exhaust fans and blower fans. We do not offer coil cleaning.",
                ],
                [
                  "How often should we clean?",
                  "The right interval depends on what the system carries, how long it runs and what inspections reveal. Share your last service report if available.",
                ],
                [
                  "Do we need to shut down?",
                  "Yes. We switch off the affected AC or exhaust equipment before cleaning. We agree on timing with your team so unrelated operations can continue.",
                ],
                [
                  "What affects the cost?",
                  "Duct length, access height, deposit type and the available work window all influence the quote.",
                ],
              ].map(([a, b]) => (
                <details key={a}>
                  <summary>{a}</summary>
                  <p>{b}</p>
                </details>
              ))}
            </div>
          </section>
        )}
        <section
          className="wrap layoutGrid start"
          style={{ borderTop: "1px solid #C4C7D0" }}
          data-area="Quote"
        >
          <div>
            <small>Contact</small>
            <h2>Request a quote</h2>
            <p>
              {directoryPage
                ? services[s][2]
                : "Tell us about your facility, location and preferred cleaning window."}
            </p>
            {call}
            <p className="hint">
              {recipient
                ? "Review your request, then send it from your email app."
                : "Call us to request a quote. You can also prepare an email draft and add the recipient yourself."}
            </p>
          </div>
          <div>
            <form
              style={{ display: review ? "none" : "grid" }}
              onSubmit={(e) => {
                e.preventDefault();
                R(
                  Object.fromEntries(
                    Array.from(new FormData(e.currentTarget), ([k, v]) => [
                      k,
                      String(v),
                    ]),
                  ),
                );
                go("Quote");
              }}
            >
              <label>
                Service
                <select value={s} onChange={(e) => S(Number(e.target.value))}>
                  {services.map(([a], i) => (
                    <option key={a} value={i}>
                      {a}
                    </option>
                  ))}
                </select>
              </label>
              {additional.length > 0 && (
                <div className="selected">
                  <strong>Also included</strong>
                  {additional.map((n) => (
                    <button
                      type="button"
                      key={n}
                      onClick={() => L(saved.filter((x) => x !== n))}
                    >
                      {services[n][0]} ×
                    </button>
                  ))}
                </div>
              )}
              <label>
                Full name
                <input name="person" required autoComplete="name" />
              </label>
              <label>
                Work email
                <input
                  name="email"
                  required
                  type="email"
                  autoComplete="email"
                />
              </label>
              <label>
                Facility and city
                <input required name="site" />
              </label>
              <label>
                Project details
                <textarea
                  placeholder="Equipment type, material, access and preferred service time"
                  rows={4}
                  name="notes"
                />
              </label>
              <button className="cta">
                Review request <span>→</span>
              </button>
            </form>
            {review && (
              <div style={{ overflowWrap: "anywhere" }} aria-live="polite">
                <h3>{services[s][0]}</h3>
                {additional.map((n) => (
                  <p key={n}>+ {services[n][0]}</p>
                ))}
                <p>
                  {review.person}
                  <br />
                  {review.email}
                  <br />
                  {review.site}
                  <br />
                  {review.notes}
                </p>
                <a
                  className="cta mail"
                  href={
                    "mailto:" +
                    recipient +
                    "?subject=" +
                    encodeURIComponent(
                      "Inspection request – " + services[s][0],
                    ) +
                    "&body=" +
                    encodeURIComponent(
                      [
                        [s, ...additional]
                          .map((i) => services[i][0])
                          .join(", "),
                        review.person,
                        review.email,
                        review.site,
                        review.notes,
                      ].join("\n"),
                    )
                  }
                >
                  Open email draft ↗
                </a>{" "}
                <button style={{ padding: 16 }} onClick={() => R(null)}>
                  Edit details
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
      <footer className="wrap row flex items-center justify-between">
        {logo}
        {call}
        <button onClick={() => go("Home")}>Back to top ↑</button>
      </footer>
    </div>
  );
}
