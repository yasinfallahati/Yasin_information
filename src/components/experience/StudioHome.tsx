"use client";

import { useRef, useState, type CSSProperties } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Cpu,
  Zap,
  Terminal,
  Send,
  MousePointer2,
} from "lucide-react";
import { getFeaturedProjects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import type { Locale, Project } from "@/types/project";
import GithubIcon from "@/components/ui/GithubIcon";
import "./studio.css";

function Github({ size = 24 }: { size?: number }) {
  return (
    <span style={{ display: "inline-flex", width: size, height: size }}>
      <GithubIcon className="h-full w-full" />
    </span>
  );
}

const StudioScene = dynamic(() => import("./StudioScene"), {
  ssr: false,
  loading: () => (
    <div className="studio-scene-loading">
      <span>&lt;/&gt;</span>
    </div>
  ),
});
const copy = {
  fa: {
    hello: "سلام، به دنیای من خوش اومدی",
    first: "یاسین",
    last: "فلاحتی",
    role: "توسعه‌دهنده پایتون و هوش مصنوعی",
    intro:
      "ایده‌های پیچیده رو به تجربه‌های ساده تبدیل می‌کنم. با کمی خلاقیت، کلی کد و اشتیاق برای ساختن چیزهای کاربردی.",
    work: "ببین چی ساختم",
    talk: "بیا صحبت کنیم",
    scroll: "اسکرول کن؛ تازه شروع کردیم",
    available: "آماده برای همکاری",
    build: "از ایده، تا واقعیت.",
    buildText:
      "هوش مصنوعی لوکال، اتوماسیون هوشمند و محصولاتی که واقعاً کار می‌کنند.",
    desk: "به میز کارم خوش اومدی.",
    deskText:
      "هر وسیله یک بخش از دنیای منه. روی مانیتور، لپ‌تاپ یا فنجون کلیک کن و کشفش کن.",
    skills: "ابزارهای دنیای من",
    skillsText: "تکنولوژی‌هایی که ایده‌ها رو باهاشون می‌سازم.",
    projects: "چیزهایی که ساختم.",
    projectsText: "از یک ایده کوچک تا یک محصول واقعی؛ چند پروژه از مسیر من.",
    all: "همه پروژه‌ها",
    detail: "داستان پروژه",
    live: "مشاهده آنلاین",
    source: "کد پروژه",
    contact: "ایده‌ی بعدی، با تو.",
    contactText:
      "برای ساخت یک محصول، اتوماسیون یک کار یا فقط یک گفت‌وگوی خوب، پیام بده.",
    email: "ایمیل بزن",
    deskItems: ["کدنویسی", "هوش مصنوعی", "اتوماسیون"],
    deskDescriptions: [
      "از APIهای پایتون تا رابط کاربری؛ ابزارهایی که ساده، کاربردی و قابل توسعه‌اند.",
      "مدل‌ها روی سخت‌افزار خودت. تجربه‌های هوشمند با Ollama، پردازش داده و تمرکز بر حریم خصوصی.",
      "کار تکراری رو به سیستم بسپار. ربات‌های تلگرام، اتصال APIها و جریان‌های کاری خودکار.",
    ],
  },
  en: {
    hello: "HEY THERE, WELCOME TO MY WORLD",
    first: "Yasin",
    last: "Fallahati",
    role: "Python developer & AI builder",
    intro:
      "Turning complex ideas into simple experiences. A little creativity, a lot of code, and a love for building things that matter.",
    work: "Explore my work",
    talk: "Let's talk",
    scroll: "KEEP SCROLLING. THERE'S MORE.",
    available: "Open to collaborate",
    build: "From an idea. To something real.",
    buildText:
      "Local-first intelligence, thoughtful automation, and products that actually work.",
    desk: "Welcome to my workspace.",
    deskText:
      "Every object tells a story. Pick the monitor, laptop, or coffee to explore what I do.",
    skills: "My creative toolkit.",
    skillsText: "The technologies behind the things I build.",
    projects: "Made with curiosity.",
    projectsText:
      "Small ideas. Real products. A few highlights from my journey.",
    all: "All projects",
    detail: "Explore project",
    live: "Live website",
    source: "Source code",
    contact: "Your idea. Our next chapter.",
    contactText:
      "Have a product in mind, a process to automate, or just want to say hello? My inbox is open.",
    email: "Say hello",
    deskItems: ["Full-stack craft", "Local-first AI", "Automation"],
    deskDescriptions: [
      "From Python APIs to the user interface. Useful, considered software built to grow.",
      "Intelligence on your own hardware. Ollama, data processing, and private AI experiences.",
      "Let the system handle repetition. Telegram bots, API integrations, and automated workflows.",
    ],
  },
  de: {
    hello: "HALLO, WILLKOMMEN IN MEINER WELT",
    first: "Yasin",
    last: "Fallahati",
    role: "Python-Entwickler & KI-Entwickler",
    intro:
      "Aus komplexen Ideen werden einfache Erlebnisse. Mit Kreativität, viel Code und Freude daran, nützliche Dinge zu bauen.",
    work: "Meine Projekte",
    talk: "Kontakt aufnehmen",
    scroll: "WEITERSCROLLEN. ES GIBT MEHR.",
    available: "Offen für Zusammenarbeit",
    build: "Von einer Idee. Zur Wirklichkeit.",
    buildText:
      "Lokale KI, durchdachte Automatisierung und Produkte, die funktionieren.",
    desk: "Willkommen am Schreibtisch.",
    deskText:
      "Jedes Objekt erzählt etwas. Wähle Monitor, Laptop oder Tasse und entdecke meine Arbeit.",
    skills: "Mein Werkzeugkasten.",
    skillsText: "Die Technologien hinter meinen Projekten.",
    projects: "Mit Neugier entwickelt.",
    projectsText: "Kleine Ideen. Echte Produkte. Einblicke in meinen Weg.",
    all: "Alle Projekte",
    detail: "Projekt entdecken",
    live: "Live ansehen",
    source: "Quellcode",
    contact: "Deine Idee. Unser nächstes Kapitel.",
    contactText:
      "Ein Produkt entwickeln, einen Prozess automatisieren oder einfach Hallo sagen? Schreib mir.",
    email: "Hallo sagen",
    deskItems: ["Full-Stack", "Lokale KI", "Automatisierung"],
    deskDescriptions: [
      "Von Python-APIs bis zur Oberfläche. Nützliche Software, die mitwachsen kann.",
      "Intelligenz auf eigener Hardware. Ollama, Datenverarbeitung und private KI-Erlebnisse.",
      "Routine übernimmt das System. Telegram-Bots, API-Integration und automatisierte Abläufe.",
    ],
  },
};

function ProjectVisual({
  index,
  project,
}: {
  index: number;
  project: Project;
}) {
  return (
    <div className={`studio-project-visual visual-${index}`} aria-hidden="true">
      <div className="mock-browser">
        <div className="mock-toolbar">
          <i />
          <i />
          <i />
          <span>{project.name.toLowerCase().replaceAll(" ", "")}.app</span>
        </div>
        <div className="mock-content">
          <div className="mock-sidebar">
            <Code2 size={26} />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="mock-main">
            <small>
              {
                [
                  "THE DAILY SIGNAL",
                  "YOUR PRIVATE AI STUDIO",
                  "YOUR VOICE. YOUR DESKTOP.",
                  "A NEW CONVERSATION",
                ][index]
              }
            </small>
            <b>
              {project.name}
              <span>.</span>
            </b>
            {index === 0 ? (
              <div className="mock-news">
                <div />
                <div />
                <div />
              </div>
            ) : index === 2 ? (
              <div className="mock-wave">
                {Array.from({ length: 28 }, (_, i) => (
                  <i
                    key={i}
                    style={{ height: `${18 + Math.sin(i * 1.7) ** 2 * 65}%` }}
                  />
                ))}
              </div>
            ) : (
              <div className="mock-chat">
                <p />
                <p />
                <p />
              </div>
            )}
            <div className="mock-input">
              <span>
                {index === 2 ? "Listening…" : "What will you build next?"}
              </span>
              <ArrowUpRight size={17} />
            </div>
          </div>
        </div>
      </div>
      <span className="visual-caption">
        {project.technologies.slice(0, 3).join(" · ")}
      </span>
    </div>
  );
}

export default function StudioHome() {
  const locale = (useParams().locale as Locale) || "fa";
  const t = copy[locale];
  const reduce = useReducedMotion();
  const hero = useRef<HTMLElement>(null);
  const work = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [selected, setSelected] = useState("code");
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ["start start", "end end"],
  });
  const { scrollYProgress: workProgress } = useScroll({
    target: work,
    offset: ["start start", "end end"],
  });
  const { scrollYProgress: pageProgress } = useScroll();
  useMotionValueEvent(scrollYProgress, "change", (value) => setProgress(value));
  const introOpacity = useTransform(
    scrollYProgress,
    [0, 0.35, 0.55],
    [1, 1, 0],
  );
  const introY = useTransform(scrollYProgress, [0, 0.55], [0, -80]);
  const secondOpacity = useTransform(scrollYProgress, [0.4, 0.65], [0, 1]);
  const secondY = useTransform(scrollYProgress, [0.4, 0.75], [65, 0]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const workX = useTransform(workProgress, [0, 1], ["0%", "-75%"]);
  const featured = getFeaturedProjects().slice(0, 4);
  const selectedIndex = ["code", "ai", "automation"].indexOf(selected);
  return (
    <div className="studio-home">
      <motion.div
        className="studio-progress"
        style={{ scaleX: pageProgress }}
      />
      <section ref={hero} className="studio-hero-track" id="home">
        <div className="studio-hero-pin">
          <div className="studio-hero-grid" />
          <div className="studio-hero-inner">
            <div className="studio-hero-text">
              <motion.div
                className="studio-intro"
                style={reduce ? {} : { opacity: introOpacity, y: introY }}
              >
                <span className="studio-greeting">
                  <span>✦</span> {t.hello}
                </span>
                <h1>
                  {t.first}
                  <br />
                  <span>
                    {t.last}
                    <i>.</i>
                  </span>
                </h1>
                <p className="studio-role">
                  <span />
                  {t.role}
                  <b aria-hidden="true">|</b>
                </p>
                <p className="studio-description">{t.intro}</p>
                <div className="studio-actions">
                  <a className="studio-button" href="#work">
                    {t.work}
                    <ArrowUpRight size={18} />
                  </a>
                  <a className="studio-button secondary" href="#contact">
                    {t.talk}
                    <Send size={16} />
                  </a>
                </div>
                <div className="studio-social">
                  <a
                    href="https://github.com/yasinfallahati"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                  >
                    <Github size={19} />
                  </a>
                  <a
                    href="https://t.me/yasinfallahatiiii"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Telegram"
                  >
                    <Send size={18} />
                  </a>
                  <span />
                  <small>
                    <i />
                    {t.available}
                  </small>
                </div>
              </motion.div>
              <motion.div
                className="studio-hero-chapter"
                style={{
                  opacity: secondOpacity,
                  y: secondY,
                  pointerEvents: progress > 0.6 ? "auto" : "none",
                }}
                aria-hidden={progress < 0.6}
              >
                <span className="studio-eyebrow">CODE. CREATE. REPEAT.</span>
                <h2>{t.build}</h2>
                <p>{t.buildText}</p>
                <div className="chapter-tools">
                  {["Python", "Ollama", "Next.js", "n8n"].map((name) => (
                    <span key={name}>{name}</span>
                  ))}
                </div>
              </motion.div>
            </div>
            <motion.div
              className="studio-character"
              style={reduce ? {} : { scale: sceneScale }}
            >
              <div className="character-aura" />
              <span className="character-orbit orbit-one" />
              <span className="character-orbit orbit-two" />
              <StudioScene
                progress={reduce ? 0 : progress}
                reduced={!!reduce}
              />
              <div className="float-tech tech-python">
                <span>Py</span>
                <div>
                  Python<small>BACKEND & AUTOMATION</small>
                </div>
              </div>
              <div className="float-tech tech-ai">
                <Cpu size={24} />
                <div>
                  Local AI<small>PRIVATE BY DESIGN</small>
                </div>
              </div>
              <div className="float-tech tech-web">
                <Code2 size={24} />
                <div>
                  Full-stack<small>IDEA → PRODUCT</small>
                </div>
              </div>
              <span className="character-caption">
                A LITTLE CODE. A LOT OF POSSIBILITY.
              </span>
            </motion.div>
          </div>
          <a className="studio-scroll" href="#workspace">
            <span className="scroll-mouse" />
            {t.scroll}
            <ArrowDown size={14} />
          </a>
          <span className="studio-edition">YF / DIGITAL WORKSPACE</span>
        </div>
      </section>
      <div className="studio-marquee" aria-hidden="true">
        <div>
          PYTHON <span>✳</span> AUTOMATION <span>✳</span> LOCAL-FIRST AI{" "}
          <span>✳</span> FULL-STACK <span>✳</span> CREATIVE DEVELOPMENT{" "}
          <span>✳</span>
        </div>
      </div>
      <section id="workspace" className="studio-workspace studio-section">
        <div className="studio-section-head">
          <span className="studio-eyebrow">
            01 / {locale === "fa" ? "پشت صحنه" : "BEHIND THE SCENES"}
          </span>
          <h2>{t.desk}</h2>
          <p>{t.deskText}</p>
        </div>
        <div className="workspace-layout">
          <div className="desk-view">
            <div className="desk-floor" />
            <StudioScene
              mode="desk"
              active={selected}
              onSelect={setSelected}
              reduced={!!reduce}
            />
            <span className="desk-hint">
              <MousePointer2 size={14} />
              {locale === "fa" ? "کلیک کن و کشف کن" : "CLICK TO EXPLORE"}
            </span>
          </div>
          <div className="desk-panel">
            <div className="desk-tabs" role="tablist" aria-label={t.desk}>
              {[Code2, Cpu, Zap].map((Icon, i) => (
                <button
                  key={i}
                  id={`desk-tab-${i}`}
                  role="tab"
                  tabIndex={selectedIndex === i ? 0 : -1}
                  onKeyDown={(event) => {
                    const direction = locale === "fa" ? -1 : 1;
                    const next =
                      event.key === "Home"
                        ? 0
                        : event.key === "End"
                          ? 2
                          : event.key === "ArrowRight"
                            ? (i + direction + 3) % 3
                            : event.key === "ArrowLeft"
                              ? (i - direction + 3) % 3
                              : -1;
                    if (next < 0) return;
                    event.preventDefault();
                    setSelected(["code", "ai", "automation"][next]);
                    document.getElementById(`desk-tab-${next}`)?.focus();
                  }}
                  aria-selected={selectedIndex === i}
                  aria-controls="desk-description"
                  onClick={() => setSelected(["code", "ai", "automation"][i])}
                >
                  <Icon size={18} />
                  {t.deskItems[i]}
                </button>
              ))}
            </div>
            <div
              id="desk-description"
              role="tabpanel"
              aria-labelledby={`desk-tab-${selectedIndex}`}
            >
              <span className="panel-number">0{selectedIndex + 1}</span>
              <h3>{t.deskItems[selectedIndex]}</h3>
              <p>{t.deskDescriptions[selectedIndex]}</p>
              <div className="desk-terminal" dir="ltr">
                <span>yasin@workspace ~</span>
                <p>
                  $ build something meaningful
                  <span className="terminal-cursor">_</span>
                </p>
                <small>
                  ✓ curiosity initialized
                  <br />✓ ready to create
                </small>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="toolkit" className="studio-section studio-toolkit">
        <div className="studio-section-head">
          <span className="studio-eyebrow">02 / TOOLKIT</span>
          <h2>{t.skills}</h2>
          <p>{t.skillsText}</p>
        </div>
        <div className="studio-skills-grid">
          {skillGroups.map((group, i) => (
            <motion.article
              key={group.id}
              initial={false}
              whileInView={reduce ? {} : { y: [30, 0], opacity: [0.4, 1] }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="studio-skill"
            >
              <span className="skill-icon">
                {
                  [
                    <Terminal key="t" />,
                    <Cpu key="c" />,
                    <Zap key="z" />,
                    <Code2 key="d" />,
                    <Github key="g" />,
                  ][i]
                }
              </span>
              <h3>{group.name[locale]}</h3>
              <div>
                {group.skills.map((skill) => (
                  <span key={skill.name}>{skill.name}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>
      <section ref={work} id="work" className="studio-work-track">
        <div className="studio-work-pin">
          <div className="studio-work-heading">
            <div>
              <span className="studio-eyebrow">03 / SELECTED WORK</span>
              <h2>{t.projects}</h2>
              <p>{t.projectsText}</p>
            </div>
            <Link href={`/${locale}/projects`}>
              {t.all}
              <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="studio-project-window">
            <motion.div
              className="studio-project-rail"
              style={reduce ? {} : { x: workX }}
              dir="ltr"
            >
              {featured.map((project, i) => (
                <article
                  key={project.slug}
                  className="studio-project-slide"
                  onFocusCapture={() => {
                    if (reduce || window.innerWidth <= 760 || !work.current)
                      return;
                    const start =
                      work.current.getBoundingClientRect().top + window.scrollY;
                    window.scrollTo({
                      top:
                        start +
                        ((work.current.offsetHeight - window.innerHeight) * i) /
                          (featured.length - 1),
                      behavior: "instant",
                    });
                  }}
                  dir={locale === "fa" ? "rtl" : "ltr"}
                  style={
                    {
                      "--project-accent": [
                        "#78dfba",
                        "#b0a1ff",
                        "#7fcaff",
                        "#e4b7f4",
                      ][i],
                    } as CSSProperties
                  }
                >
                  <ProjectVisual index={i} project={project} />
                  <div className="studio-project-info">
                    <span className="project-count">
                      0{i + 1} <span>/ 04</span>
                    </span>
                    <span className="studio-eyebrow">{project.category}</span>
                    <h3>{project.name}</h3>
                    <p>{project.description[locale]}</p>
                    <div className="project-tags">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                    <Link
                      className="studio-button"
                      href={`/${locale}/projects/${project.slug}`}
                    >
                      {t.detail}
                      <ArrowUpRight size={18} />
                    </Link>
                    <div className="project-external">
                      {project.demo && (
                        <a href={project.demo} target="_blank" rel="noreferrer">
                          {t.live}
                          <ArrowUpRight size={14} />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {t.source}
                          <Github size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          </div>
          <div className="work-progress">
            <motion.span style={{ scaleX: workProgress }} />
          </div>
        </div>
      </section>
      <section id="contact" className="studio-contact studio-section">
        <div className="contact-star" aria-hidden="true">
          ✳
        </div>
        <span className="studio-eyebrow">04 / WHAT&apos;S NEXT?</span>
        <h2>{t.contact}</h2>
        <p>{t.contactText}</p>
        <div className="studio-actions">
          <a className="studio-button" href="mailto:yasinfallahati@gmail.com">
            {t.email}
            <ArrowUpRight size={18} />
          </a>
          <a
            className="studio-button secondary"
            href="https://t.me/yasinfallahatiiii"
            target="_blank"
            rel="noreferrer"
          >
            Telegram
            <Send size={17} />
          </a>
        </div>
        <a className="studio-email" href="mailto:yasinfallahati@gmail.com">
          yasinfallahati@gmail.com
        </a>
      </section>
    </div>
  );
}
