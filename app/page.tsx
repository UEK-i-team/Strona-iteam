"use client";

import { useState } from "react";

type Stat = { n: string; l: string };
type Area = { no: string; title: string; desc: string };
type Project = { tag: string; tech: string; title: string; desc: string };

type Dict = {
  nav: string[];
  joinCta: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSub: string;
  heroCta: string;
  heroCta2: string;
  heroBadge: string;
  stats: Stat[];
  aboutKicker: string;
  aboutTitle: string;
  aboutBody: string;
  areasTitle: string;
  areasNote: string;
  areas: Area[];
  projectsKicker: string;
  projectsTitle: string;
  projectsSub: string;
  projects: Project[];
  partnersKicker: string;
  partnersTitle: string;
  partnersSub: string;
  partners: string[];
  joinTitle: string;
  joinBody: string;
  joinContact: string;
  footerNote: string;
  contactEmail: string;
  tLight: string;
  tDark: string;
};

const PL: Dict = {
  nav: ["O nas", "Projekty", "Obszary", "Partnerzy"],
  joinCta: "Dołącz do koła",
  heroEyebrow: "Koło naukowe informatyki",
  heroTitle: "Budujemy realne projekty. Razem.",
  heroSub:
    "i::team to studenckie koło naukowe, w którym każdy pracuje nad tym, co go kręci — aplikacje, strony, robotyka. W małych zespołach, na serio, od pomysłu po wdrożenie.",
  heroCta: "Dołącz do koła",
  heroCta2: "Zobacz projekty",
  heroBadge: "init i::team",
  stats: [
    { n: "40+", l: "członków" },
    { n: "25", l: "projektów" },
    { n: "8", l: "grup projektowych" },
    { n: "5", l: "partnerów" },
  ],
  aboutKicker: "o nas",
  aboutTitle: "Robimy, nie tylko słuchamy.",
  aboutBody:
    "Jesteśmy grupą studentów, których łączy jedno — chcemy tworzyć. Dzielimy się na małe zespoły i prowadzimy własne projekty: od aplikacji mobilnych, przez strony internetowe, po robotykę. Każdy rozwija się w tym, co go naprawdę interesuje, a reszta koła pomaga to dowieźć.",
  areasTitle: "Czym się zajmujemy",
  areasNote: "wybierasz sam",
  areas: [
    {
      no: "01",
      title: "Aplikacje",
      desc: "Mobilne i desktopowe — od pomysłu, przez UX, po publikację.",
    },
    {
      no: "02",
      title: "Web",
      desc: "Nowoczesne strony i aplikacje webowe. Frontend i backend.",
    },
    {
      no: "03",
      title: "Robotyka",
      desc: "Automatyka, IoT i systemy wbudowane. Sprzęt razem z kodem.",
    },
    {
      no: "04",
      title: "Twój pomysł",
      desc: "Masz własny temat? Zbierasz zespół i działasz pod naszym skrzydłem.",
    },
  ],
  projectsKicker: "portfolio",
  projectsTitle: "Projekty",
  projectsSub: "Wybrane prace naszych zespołów.",
  projects: [
    {
      tag: "Mobile",
      tech: "React Native",
      title: "CampusGo",
      desc: "Nawigacja po kampusie połączona z planem zajęć i powiadomieniami.",
    },
    {
      tag: "Web",
      tech: "Next.js",
      title: "OpenGrades",
      desc: "Platforma do anonimowych ocen kursów i prowadzących.",
    },
    {
      tag: "Robotyka",
      tech: "C++ · STM32",
      title: "LineBot",
      desc: "Autonomiczny robot podążający za linią, budowany na zawody.",
    },
    {
      tag: "AI",
      tech: "Python · LLM",
      title: "NoteMind",
      desc: "Asystent notatek z wyszukiwaniem semantycznym dla studentów.",
    },
  ],
  partnersKicker: "wspierają nas",
  partnersTitle: "Partnerzy",
  partnersSub:
    "Firmy i instytucje, które wspierają nasze projekty i wydarzenia.",
  partners: ["TechCorp", "DataLab", "RoboWorks", "CloudNine", "ByteForge"],
  joinTitle: "Dołącz do i::team",
  joinBody:
    "Nie musisz być ekspertem. Wystarczy ciekawość i chęć robienia rzeczy — reszty nauczysz się z nami, w praktyce.",
  joinContact: "Napisz do nas",
  footerNote: "© 2026 i::team · koło naukowe",
  contactEmail: "kontakt@iteam.edu.pl",
  tLight: "Jasny",
  tDark: "Ciemny",
};

const EN: Dict = {
  nav: ["About", "Projects", "Areas", "Partners"],
  joinCta: "Join the club",
  heroEyebrow: "Computer science student club",
  heroTitle: "We build real projects. Together.",
  heroSub:
    "i::team is a student science club where everyone works on what excites them — apps, websites, robotics. In small teams, for real, from idea to deployment.",
  heroCta: "Join the club",
  heroCta2: "See projects",
  heroBadge: "init i::team",
  stats: [
    { n: "40+", l: "members" },
    { n: "25", l: "projects" },
    { n: "8", l: "project teams" },
    { n: "5", l: "partners" },
  ],
  aboutKicker: "about",
  aboutTitle: "We build, not just attend.",
  aboutBody:
    "We are a group of students united by one thing — we want to create. We split into small teams and run our own projects: from mobile apps, through websites, to robotics. Everyone grows in what truly interests them, and the rest of the club helps ship it.",
  areasTitle: "What we do",
  areasNote: "you pick",
  areas: [
    {
      no: "01",
      title: "Apps",
      desc: "Mobile and desktop — from idea, through UX, to release.",
    },
    {
      no: "02",
      title: "Web",
      desc: "Modern websites and web apps. Frontend and backend.",
    },
    {
      no: "03",
      title: "Robotics",
      desc: "Automation, IoT and embedded systems. Hardware with code.",
    },
    {
      no: "04",
      title: "Your idea",
      desc: "Got your own topic? Gather a team and build it with us.",
    },
  ],
  projectsKicker: "portfolio",
  projectsTitle: "Projects",
  projectsSub: "Selected work from our teams.",
  projects: [
    {
      tag: "Mobile",
      tech: "React Native",
      title: "CampusGo",
      desc: "Campus navigation tied to your timetable and notifications.",
    },
    {
      tag: "Web",
      tech: "Next.js",
      title: "OpenGrades",
      desc: "A platform for anonymous course and lecturer reviews.",
    },
    {
      tag: "Robotics",
      tech: "C++ · STM32",
      title: "LineBot",
      desc: "An autonomous line-following robot built for competitions.",
    },
    {
      tag: "AI",
      tech: "Python · LLM",
      title: "NoteMind",
      desc: "A note assistant with semantic search built for students.",
    },
  ],
  partnersKicker: "they support us",
  partnersTitle: "Partners",
  partnersSub: "Companies and institutions supporting our projects and events.",
  partners: ["TechCorp", "DataLab", "RoboWorks", "CloudNine", "ByteForge"],
  joinTitle: "Join i::team",
  joinBody:
    "You don’t have to be an expert. Curiosity and the will to build are enough — you’ll learn the rest with us, hands-on.",
  joinContact: "Get in touch",
  footerNote: "© 2026 i::team · science club",
  contactEmail: "contact@iteam.edu.pl",
  tLight: "Light",
  tDark: "Dark",
};

const SG = "'Space Grotesk', sans-serif";
const PXM = "'IBM Plex Mono', monospace";
const JBM = "'JetBrains Mono', monospace";

export default function Home() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [lang, setLang] = useState<"pl" | "en">("pl");
  const t = lang === "pl" ? PL : EN;

  return (
    <div
      data-th={theme}
      data-lng={lang}
      style={{
        fontFamily: "'IBM Plex Sans', sans-serif",
        background: "#0d0d0d",
        minHeight: "100vh",
      }}
    >
      {/* MONO-TECH (jeden layout; ciemny motyw przez [data-th=dark]) */}
      <div
        className="pg it-trans"
        style={{ background: "#FAFAF7", color: "#0A0A0A", minHeight: "100vh" }}
      >
        {/* nav */}
        <header
          className="nav bds"
          style={{
            position: "sticky",
            top: 0,
            zIndex: 50,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 40px",
            background: "rgba(250,250,247,.85)",
            backdropFilter: "blur(10px)",
            borderBottom: "1px solid rgba(10,10,10,.08)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.svg"
              alt="i::team"
              style={{
                width: 34,
                height: 34,
                borderRadius: 7,
                display: "block",
              }}
            />
            <span
              className="tx"
              style={{
                fontFamily: SG,
                fontWeight: 700,
                fontSize: 19,
                letterSpacing: "-.02em",
                color: "#0A0A0A",
              }}
            >
              i::team
            </span>
          </div>
          <nav style={{ display: "flex", alignItems: "center", gap: 30 }}>
            {t.nav.map((item) => (
              <a
                key={item}
                href="#"
                className="mut"
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  color: "#3a3a3a",
                  textDecoration: "none",
                }}
              >
                {item}
              </a>
            ))}
          </nav>
          <a
            href="#join"
            className="solid"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "#0A0A0A",
              color: "#fff",
              fontWeight: 600,
              fontSize: 14,
              padding: "11px 20px",
              borderRadius: 9,
              textDecoration: "none",
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#00E676",
                display: "inline-block",
              }}
            />
            {t.joinCta}
          </a>
        </header>

        {/* przełączniki: język + motyw (pod nagłówkiem, po prawej, jeden nad drugim) */}
        <div
          style={{
            padding: "16px 40px 0",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 8,
          }}
        >
          {/* język (na górze) */}
          <div
            style={{
              display: "flex",
              gap: 3,
              background:
                theme === "dark"
                  ? "rgba(255,255,255,.06)"
                  : "rgba(10,10,10,.05)",
              borderRadius: 10,
              padding: 3,
            }}
          >
            <span
              onClick={() => setLang("pl")}
              style={{
                fontFamily: JBM,
                fontSize: 12,
                fontWeight: 500,
                padding: "7px 14px",
                textAlign: "center",
                borderRadius: 7,
                cursor: "pointer",
                transition: "background-color .2s, color .2s",
                background: lang === "pl" ? "#00E676" : "transparent",
                color:
                  lang === "pl"
                    ? "#062b16"
                    : theme === "dark"
                    ? "#c9c9c4"
                    : "#555",
              }}
            >
              PL
            </span>
            <span
              onClick={() => setLang("en")}
              style={{
                fontFamily: JBM,
                fontSize: 12,
                fontWeight: 500,
                padding: "7px 14px",
                textAlign: "center",
                borderRadius: 7,
                cursor: "pointer",
                transition: "background-color .2s, color .2s",
                background: lang === "en" ? "#00E676" : "transparent",
                color:
                  lang === "en"
                    ? "#062b16"
                    : theme === "dark"
                    ? "#c9c9c4"
                    : "#555",
              }}
            >
              EN
            </span>
          </div>

          {/* motyw (pod spodem) */}
          <div
            style={{
              display: "flex",
              gap: 3,
              background:
                theme === "dark"
                  ? "rgba(255,255,255,.06)"
                  : "rgba(10,10,10,.05)",
              borderRadius: 10,
              padding: 3,
            }}
          >
            <span
              onClick={() => setTheme("light")}
              style={{
                fontFamily: JBM,
                fontSize: 12,
                fontWeight: 500,
                padding: "7px 14px",
                whiteSpace: "nowrap",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                borderRadius: 7,
                cursor: "pointer",
                transition: "background-color .2s, color .2s",
                background: theme === "light" ? "#00E676" : "transparent",
                color:
                  theme === "light"
                    ? "#062b16"
                    : theme === "dark"
                    ? "#c9c9c4"
                    : "#555",
              }}
            >
              ☀ {t.tLight}
            </span>
            <span
              onClick={() => setTheme("dark")}
              style={{
                fontFamily: JBM,
                fontSize: 12,
                fontWeight: 500,
                padding: "7px 14px",
                whiteSpace: "nowrap",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                borderRadius: 7,
                cursor: "pointer",
                transition: "background-color .2s, color .2s",
                background: theme === "dark" ? "#00E676" : "transparent",
                color: theme === "dark" ? "#062b16" : "#555",
              }}
            >
              ☾ {t.tDark}
            </span>
          </div>
        </div>

        {/* hero */}
        <section
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "32px 40px 70px",
            display: "grid",
            gridTemplateColumns: "1.15fr .85fr",
            gap: 56,
            alignItems: "center",
          }}
        >
          <div>
            <div
              className="chip tx"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 9,
                fontFamily: PXM,
                fontSize: 12,
                letterSpacing: ".14em",
                textTransform: "uppercase",
                color: "#0A0A0A",
                border: "1px solid rgba(10,10,10,.14)",
                padding: "7px 13px",
                borderRadius: 100,
                marginBottom: 28,
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#00E676",
                  display: "inline-block",
                  boxShadow: "0 0 0 4px rgba(0,230,118,.18)",
                }}
              />
              {t.heroEyebrow}
            </div>
            <h1
              className="tx"
              style={{
                fontFamily: SG,
                fontWeight: 700,
                fontSize: 64,
                lineHeight: 1.02,
                letterSpacing: "-.03em",
                margin: "0 0 24px",
                color: "#0A0A0A",
                textWrap: "balance",
              }}
            >
              {t.heroTitle}
            </h1>
            <p
              className="mut"
              style={{
                fontSize: 19,
                lineHeight: 1.55,
                color: "#444",
                maxWidth: 480,
                margin: "0 0 34px",
                textWrap: "pretty",
              }}
            >
              {t.heroSub}
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a
                href="#join"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 9,
                  background: "#00E676",
                  color: "#062b16",
                  fontWeight: 600,
                  fontSize: 16,
                  padding: "15px 26px",
                  borderRadius: 11,
                  textDecoration: "none",
                }}
              >
                {t.heroCta} <span style={{ fontFamily: JBM }}>&gt;</span>
              </a>
              <a
                href="#projects"
                className="tx chip"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 9,
                  background: "transparent",
                  color: "#0A0A0A",
                  fontWeight: 600,
                  fontSize: 16,
                  padding: "15px 26px",
                  borderRadius: 11,
                  textDecoration: "none",
                  border: "1px solid rgba(10,10,10,.16)",
                }}
              >
                {t.heroCta2}
              </a>
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <div
              className="surf gridcard"
              style={{
                aspectRatio: "1",
                border: "1px solid rgba(10,10,10,.12)",
                borderRadius: 22,
                background: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                position: "relative",
                boxShadow: "0 30px 70px -40px rgba(0,0,0,.4)",
                backgroundImage:
                  "linear-gradient(rgba(10,10,10,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(10,10,10,.05) 1px,transparent 1px)",
                backgroundSize: "34px 34px",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.svg"
                alt="i::team"
                style={{
                  width: "46%",
                  borderRadius: 18,
                  position: "relative",
                  animation: "itfloat 5s ease-in-out infinite",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 18,
                  bottom: 18,
                  fontFamily: PXM,
                  fontSize: 12,
                  color: "#062b16",
                  background: "rgba(0,230,118,.95)",
                  padding: "5px 10px",
                  borderRadius: 6,
                }}
              >
                {t.heroBadge}
              </div>
            </div>
          </div>
        </section>

        {/* stats */}
        <section
          style={{ maxWidth: 1180, margin: "0 auto", padding: "0 40px 80px" }}
        >
          <div
            className="bd"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              borderTop: "1px solid rgba(10,10,10,.12)",
              borderBottom: "1px solid rgba(10,10,10,.12)",
            }}
          >
            {t.stats.map((s) => (
              <div
                key={s.l}
                className="bds"
                style={{
                  padding: "30px 8px",
                  borderLeft: "1px solid rgba(10,10,10,.08)",
                }}
              >
                <div
                  className="tx"
                  style={{
                    fontFamily: SG,
                    fontWeight: 700,
                    fontSize: 46,
                    letterSpacing: "-.03em",
                    lineHeight: 1,
                    color: "#0A0A0A",
                  }}
                >
                  {s.n}
                </div>
                <div
                  className="mut2"
                  style={{ fontSize: 14, color: "#666", marginTop: 6 }}
                >
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* o nas */}
        <section
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "20px 40px 90px",
            display: "grid",
            gridTemplateColumns: ".8fr 1.2fr",
            gap: 56,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: PXM,
                fontSize: 12,
                letterSpacing: ".14em",
                textTransform: "uppercase",
                color: "#00a352",
                marginBottom: 14,
              }}
            >
              / {t.aboutKicker}
            </div>
            <h2
              className="tx"
              style={{
                fontFamily: SG,
                fontWeight: 700,
                fontSize: 40,
                letterSpacing: "-.025em",
                margin: 0,
                color: "#0A0A0A",
              }}
            >
              {t.aboutTitle}
            </h2>
          </div>
          <p
            className="mut"
            style={{
              fontSize: 20,
              lineHeight: 1.6,
              color: "#333",
              margin: 0,
              textWrap: "pretty",
            }}
          >
            {t.aboutBody}
          </p>
        </section>

        {/* obszary */}
        <section
          style={{ maxWidth: 1180, margin: "0 auto", padding: "0 40px 90px" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
              marginBottom: 34,
            }}
          >
            <h2
              className="tx"
              style={{
                fontFamily: SG,
                fontWeight: 700,
                fontSize: 40,
                letterSpacing: "-.025em",
                margin: 0,
                color: "#0A0A0A",
              }}
            >
              {t.areasTitle}
            </h2>
            <span
              className="mut2"
              style={{ fontFamily: PXM, fontSize: 13, color: "#888" }}
            >
              {t.areasNote}
            </span>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: 18,
            }}
          >
            {t.areas.map((a) => (
              <div
                key={a.no}
                className="surf"
                style={{
                  border: "1px solid rgba(10,10,10,.12)",
                  borderRadius: 16,
                  padding: "26px 22px",
                  background: "#fff",
                  minHeight: 200,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    fontFamily: JBM,
                    fontSize: 13,
                    color: "#00a352",
                    marginBottom: "auto",
                  }}
                >
                  {a.no}
                </div>
                <div
                  className="tx"
                  style={{
                    fontFamily: SG,
                    fontWeight: 600,
                    fontSize: 21,
                    margin: "18px 0 8px",
                    color: "#0A0A0A",
                  }}
                >
                  {a.title}
                </div>
                <div
                  className="mut2"
                  style={{ fontSize: 14, lineHeight: 1.5, color: "#555" }}
                >
                  {a.desc}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* projekty (zawsze ciemny pas) */}
        <section
          id="projects"
          className="band"
          style={{ background: "#0A0A0A", color: "#fff", padding: "90px 0" }}
        >
          <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 40px" }}>
            <div style={{ marginBottom: 40 }}>
              <div
                style={{
                  fontFamily: PXM,
                  fontSize: 12,
                  letterSpacing: ".14em",
                  textTransform: "uppercase",
                  color: "#00E676",
                  marginBottom: 14,
                }}
              >
                / {t.projectsKicker}
              </div>
              <h2
                style={{
                  fontFamily: SG,
                  fontWeight: 700,
                  fontSize: 44,
                  letterSpacing: "-.025em",
                  margin: "0 0 8px",
                  color: "#fff",
                }}
              >
                {t.projectsTitle}
              </h2>
              <p style={{ fontSize: 17, color: "#9a9a9a", margin: 0 }}>
                {t.projectsSub}
              </p>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2,1fr)",
                gap: 18,
              }}
            >
              {t.projects.map((p) => (
                <div
                  key={p.title}
                  className="bandcard"
                  style={{
                    border: "1px solid rgba(255,255,255,.12)",
                    borderRadius: 18,
                    padding: 28,
                    background: "#141414",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 24,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: PXM,
                        fontSize: 11,
                        letterSpacing: ".1em",
                        textTransform: "uppercase",
                        color: "#062b16",
                        background: "#00E676",
                        padding: "4px 10px",
                        borderRadius: 6,
                      }}
                    >
                      {p.tag}
                    </span>
                    <span
                      style={{ fontFamily: JBM, fontSize: 12, color: "#666" }}
                    >
                      {p.tech}
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: SG,
                      fontWeight: 600,
                      fontSize: 24,
                      marginBottom: 8,
                      color: "#fff",
                    }}
                  >
                    {p.title}
                  </div>
                  <div
                    style={{ fontSize: 15, lineHeight: 1.55, color: "#9a9a9a" }}
                  >
                    {p.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* partnerzy */}
        <section
          style={{ maxWidth: 1180, margin: "0 auto", padding: "80px 40px" }}
        >
          <div style={{ textAlign: "center", marginBottom: 34 }}>
            <div
              style={{
                fontFamily: PXM,
                fontSize: 12,
                letterSpacing: ".14em",
                textTransform: "uppercase",
                color: "#00a352",
                marginBottom: 10,
              }}
            >
              / {t.partnersKicker}
            </div>
            <h2
              className="tx"
              style={{
                fontFamily: SG,
                fontWeight: 700,
                fontSize: 34,
                letterSpacing: "-.025em",
                margin: "0 0 6px",
                color: "#0A0A0A",
              }}
            >
              {t.partnersTitle}
            </h2>
            <p className="mut2" style={{ fontSize: 16, color: "#777", margin: 0 }}>
              {t.partnersSub}
            </p>
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 14,
            }}
          >
            {t.partners.map((p) => (
              <div
                key={p}
                className="surf tx"
                style={{
                  fontFamily: SG,
                  fontWeight: 600,
                  fontSize: 18,
                  color: "#1a1a1a",
                  border: "1px solid rgba(10,10,10,.12)",
                  borderRadius: 11,
                  padding: "16px 28px",
                  background: "#fff",
                }}
              >
                {p}
              </div>
            ))}
          </div>
        </section>

        {/* dołącz (zawsze zielony) */}
        <section
          id="join"
          style={{ maxWidth: 1180, margin: "0 auto 90px", padding: "0 40px" }}
        >
          <div
            style={{
              background: "#00E676",
              borderRadius: 26,
              padding: "64px 56px",
              display: "grid",
              gridTemplateColumns: "1.3fr .7fr",
              gap: 40,
              alignItems: "center",
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: SG,
                  fontWeight: 700,
                  fontSize: 46,
                  letterSpacing: "-.03em",
                  margin: "0 0 16px",
                  color: "#062b16",
                }}
              >
                {t.joinTitle}
              </h2>
              <p
                style={{
                  fontSize: 18,
                  lineHeight: 1.55,
                  color: "#0a3d22",
                  margin: 0,
                  maxWidth: 460,
                }}
              >
                {t.joinBody}
              </p>
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: 12 }}
            >
              <a
                href="#"
                style={{
                  textAlign: "center",
                  background: "#0A0A0A",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: 17,
                  padding: 17,
                  borderRadius: 13,
                  textDecoration: "none",
                }}
              >
                {t.joinCta}
              </a>
              <a
                href="#"
                style={{
                  textAlign: "center",
                  background: "transparent",
                  color: "#062b16",
                  fontWeight: 600,
                  fontSize: 17,
                  padding: 17,
                  borderRadius: 13,
                  textDecoration: "none",
                  border: "1px solid rgba(6,43,22,.35)",
                }}
              >
                {t.joinContact}
              </a>
            </div>
          </div>
        </section>

        {/* footer */}
        <footer
          className="bds"
          style={{
            borderTop: "1px solid rgba(10,10,10,.1)",
            padding: "40px 40px",
            maxWidth: 1180,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.svg"
              alt="i::team"
              style={{ width: 28, height: 28, borderRadius: 6 }}
            />
            <span
              className="tx"
              style={{ fontFamily: SG, fontWeight: 700, color: "#0A0A0A" }}
            >
              i::team
            </span>
          </div>
          <div
            className="mut2"
            style={{ fontFamily: PXM, fontSize: 13, color: "#888" }}
          >
            {t.footerNote}
          </div>
          <div
            className="tx"
            style={{ fontFamily: PXM, fontSize: 13, color: "#0A0A0A" }}
          >
            {t.contactEmail}
          </div>
        </footer>
      </div>
    </div>
  );
}
