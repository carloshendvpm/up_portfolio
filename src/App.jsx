import { useEffect, useMemo, useState } from "react";

const assetPath = (path) => `${import.meta.env.BASE_URL}${path}`;

const experience = [
  {
    company: "Real Seguro Viagem",
    role: "Software Engineer, Full-Stack",
    description:
      "Building and maintaining full-stack web applications using Ruby on Rails, JavaScript, Svelte, and Angular. Working on backend features, API integrations, automated tests, CI/CD workflows, and performance improvements for a production travel insurance platform.",
    date: "Oct 2022 - Now",
    location: "Porto Alegre, BR",
    logo: assetPath("real-logo.avif"),
  },
  {
    company: "Secretariat of Social Defense - Government of Pernambuco",
    role: "Front-End Developer Intern",
    description:
      "Developed web and mobile interfaces using React, TypeScript, and React Native for internal systems used by public security teams. Worked with REST API integrations, prototypes, agile routines, and user-focused interfaces for real-world government applications.",
    date: "Aug 2022 - Jun 2024",
    location: "Pernambuco, BR",
    logo: assetPath("sds-logo.png"),
  },
];

const education = [
  {
    school: "Center of Informatics - University of Pernambuco",
    degree: "M.Sc. in Computer Science",
    description:
      "Researching Artificial Intelligence and Machine Learning, with a focus on dynamic regressor selection for imbalanced data. Exploring topics such as predictive modeling, imbalanced learning, regression problems, data-driven methods, and applied AI research.",
    date: "Mar 2026 - 2027",
    location: "Pernambuco, BR",
  },
  {
    school: "SENAC Pernambuco",
    degree: "BSc. in Systems Analysis and Development",
    description:
      "Completed undergraduate studies focused on software development, systems analysis, databases, web applications, and practical engineering foundations.",
    date: "Mar 2021 - Dec 2023",
    location: "Pernambuco, BR",
  },
];

const tools = [
  "Ruby on Rails",
  "React",
  "SvelteKit",
  "Angular",
  "PostgreSQL",
  "Redis",
  "Amazon AWS",
  "Python",
];

const links = [
  {
    label: "E-mail",
    value: "hencarlosdv@gmail.com",
    href: "mailto:hencarlosdv@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "/in/carloshenriquedvpm",
    href: "https://www.linkedin.com/in/carloshenriquedvpm",
  },
  {
    label: "Github",
    value: "carloshendvpm",
    href: "https://github.com/carloshendvpm",
  },
  {
    label: "Personal Blog",
    value: "datsc8.tech",
    href: "https://datsc8.tech",
  },
];

const THEME_STORAGE_KEY = "portfolio-theme";

const icons = {
  arrowRight: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  ),
  briefcase: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 6h4" />
      <path d="M9 6V4h6v2" />
      <rect x="4" y="6" width="16" height="14" rx="2" />
    </svg>
  ),
  calendar: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M3 10h18" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  ),
  map: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s7-5.2 7-12a7 7 0 1 0-14 0c0 6.8 7 12 7 12Z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  ),
  moon: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 14.3A8.5 8.5 0 0 1 9.7 3a7 7 0 1 0 11.3 11.3Z" />
    </svg>
  ),
  sun: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  ),
  user: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  ),
};

function TimeBadge({ theme, onToggleTheme }) {
  const [now, setNow] = useState(() => new Date());
  const formatter = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Recife",
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
      }),
    [],
  );

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <button
      className="time-badge"
      type="button"
      onClick={onToggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
    >
      <span>{formatter.format(now)}</span>
      <Icon name={theme === "light" ? "sun" : "moon"} className="h-4 w-4" />
    </button>
  );
}

function Icon({ name, className = "h-4 w-4" }) {
  return (
    <span className={`icon ${className}`} aria-hidden="true">
      {icons[name]}
    </span>
  );
}

function Section({ title, children, className = "" }) {
  return (
    <section className={`panel ${className}`}>
      <div className="section-label">{title}</div>
      {children}
    </section>
  );
}

function Meta({ date, location }) {
  return (
    <div className="meta-row">
      <span className="inline-flex items-center gap-1.5">
        <Icon name="calendar" className="h-3.5 w-3.5" />
        {date}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Icon name="map" className="h-3.5 w-3.5" />
        {location}
      </span>
    </div>
  );
}

function ExperienceCard({ item }) {
  return (
    <article className="entry-card gap-4 sm:grid sm:grid-cols-[56px_1fr] sm:gap-6">
      <img
        className="mb-4 h-12 w-12 rounded-md object-cover sm:mb-0"
        src={item.logo}
        alt={`${item.company} logo`}
      />
      <div>
        <p className="eyebrow-text">{item.company}</p>
        <h3 className="entry-title">
          {item.role}
        </h3>
        <p className="body-text mt-7 max-w-[590px] sm:mt-6">
          {item.description}
        </p>
        <Meta date={item.date} location={item.location} />
      </div>
    </article>
  );
}

function EducationCard({ item }) {
  return (
    <article className="entry-card">
      <p className="eyebrow-text">{item.school}</p>
      <h3 className="entry-title">
        {item.degree}
      </h3>
      <p className="body-text mt-7 max-w-[675px] sm:mt-6">
        {item.description}
      </p>
      <Meta date={item.date} location={item.location} />
    </article>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    return window.localStorage.getItem(THEME_STORAGE_KEY) || "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light",
    );
  }

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto w-full max-w-[820px] space-y-3">
        <div className="topbar">
          <div className="top-location">
            <Icon name="map" className="h-4 w-4" />
            Recife, Brazil
          </div>
          <TimeBadge theme={theme} onToggleTheme={toggleTheme} />
        </div>

        <header className="panel hero-panel">
          <img
            className="profile-photo"
            src={assetPath("profile.jpg")}
            alt="Carlos Henrique"
          />
          <div className="min-w-0 flex-1">
            <h1 className="hero-title">
              Carlos Henrique
            </h1>
            <p className="hero-subtitle">
              Full-Stack Developer at Real Seguro Viagem
            </p>
            <p className="hero-note">
              MsC. Student at CIN UFPE
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a className="pill-button" href="mailto:hencarlosdv@gmail.com">
                <Icon name="mail" />
                Contact Me
              </a>
              <a className="pill-button" href="https://datsc8.tech">
                <Icon name="user" />
                Personal Blog
              </a>
            </div>
          </div>
        </header>

        <Section title="Overview">
          <p className="body-text mt-7 max-w-[760px]">
            Full-Stack Software Engineer based in Recife, Brazil, with
            experience building web applications using Ruby on Rails,
            JavaScript, TypeScript, React, and SvelteKit. Currently pursuing a
            Master's degree in Computer Science/Machine Learning at CIn-UFPE.
          </p>
          <p className="body-text mt-1 max-w-[760px]">
            I work across backend, frontend, testing, and deployment, with
            experience in REST APIs, CI/CD, AWS, accessibility, SEO, and agile
            teams. I focus on building reliable, scalable, and user-centered
            digital products.
          </p>
        </Section>

        <Section title="Experience">
          <div className="mt-6 space-y-3">
            {experience.map((item) => (
              <ExperienceCard item={item} key={item.role} />
            ))}
          </div>
        </Section>

        <Section title="Education">
          <div className="mt-6 space-y-3">
            {education.map((item) => (
              <EducationCard item={item} key={item.degree} />
            ))}
          </div>
        </Section>

        <Section title="Tools">
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {tools.map((tool) => (
              <div className="tool-cell" key={tool}>
                {tool}
              </div>
            ))}
          </div>
        </Section>

        <footer className="panel">
          <div className="space-y-3">
            {links.map((link) => (
              <a className="link-row" href={link.href} key={link.label}>
                <span className="link-label">
                  {link.label}
                </span>
                <span className="link-value">
                  {link.value}
                </span>
                <span className="link-icon">
                  <Icon name="arrowRight" className="h-5 w-5" />
                </span>
              </a>
            ))}
          </div>
          <p className="copyright">
            2026 © Carlos Henrique
          </p>
        </footer>
      </div>
    </main>
  );
}

export default App;
