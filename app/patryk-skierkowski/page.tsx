import type { Metadata } from "next";
import Image from "next/image";
import { ProjectVideo } from "@/components/patryk/project-video";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Patryk Skierkowski — Software Engineer",
  description:
    "Software Engineer z Gdańska. .NET, aplikacje finansowe, Azure Cloud i rozwiązania full-stack.",
};

const experience = [
  {
    period: "08.2024 — obecnie",
    company: "Allvue Systems",
    role: "Software Engineer II",
    description:
      "Prowadzenie modernizacji aplikacji finansowej end-to-end: aktualizacja Kendo po około dwóch latach zmian, usunięcie regresji i dostosowanie pipeline’ów. Rozwój systemu importu danych z rozbudowaną logiką biznesową, tworzenie mikroserwisów integrujących z zewnętrznymi dostawcami oraz praca z AWS i DynamoDB. Usprawnianie kodu, CI/CD i procesów instalacyjnych we współpracy z architektami.",
  },
  {
    period: "06.2023 — 08.2024",
    company: "LTIMindtree · Microsoft",
    role: "Cloud & Infrastructure Engineer",
    description:
      "Praca w projekcie dla Microsoft: codzienna współpraca z inżynierami Microsoftu oraz klientami korzystającymi z Azure. Wsparcie wdrażania i udoskonalania systemów chmurowych, analiza problemów i dostarczanie rozwiązań z wykorzystaniem .NET, Azure oraz Azure DevOps.",
  },
];

const skills = [
  ".NET / ASP.NET Core",
  "Azure Cloud",
  "AWS / DynamoDB",
  "MySQL / SQL",
  "React",
  "jQuery",
  "Financial applications",
  "Cloud infrastructure",
  "Visual Studio",
];

const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: "https://patrykskierkowski.pl/",
  mainEntity: {
    "@type": "Person",
    "@id": "https://patrykskierkowski.pl/#patryk-skierkowski",
    name: "Patryk Skierkowski",
    url: "https://patrykskierkowski.pl/",
    image: "https://patrykskierkowski.pl/patryk/portrait.jpg",
    jobTitle: "Software Engineer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Gdańsk",
      addressCountry: "PL",
    },
    sameAs: [
      "https://www.linkedin.com/in/patryk-skierkowski-8b92a722b/",
      "https://github.com/skierovski",
      "https://www.instagram.com/skierkowski__/",
    ],
  },
};

function ExternalLinkIcon() {
  return (
    <svg
      className={styles.externalLinkIcon}
      viewBox="0 0 16 16"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4 12 12 4M6 4h6v6" />
    </svg>
  );
}

export default function PatrykSkierkowskiPage() {
  return (
    <main className={styles.page} id="start">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profileJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <header className={styles.header}>
        <a className={styles.wordmark} href="#start" aria-label="Patryk Skierkowski — początek strony">
          PS<span>.</span>
        </a>
        <nav className={styles.nav} aria-label="Główna nawigacja">
          <a href="#profil">Profil</a>
          <a href="#projekty">Projekty</a>
          <a href="#doswiadczenie">Doświadczenie</a>
          <a href="#kontakt">Kontakt</a>
        </nav>
        <a className={styles.availability} href="mailto:skierkowski.patryk1@gmail.com">
          Napisz do mnie <ExternalLinkIcon />
        </a>
      </header>

      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroMeta}>
          <span>Gdańsk, Polska</span>
          <span>Software Engineer</span>
        </div>

        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Portfolio / CV — 2026</p>
          <h1 id="hero-title">
            Patryk
            <span>Skierkowski.</span>
          </h1>
          <p className={styles.lead}>
            Projektuję i rozwijam bezpieczne, skalowalne aplikacje — od infrastruktury chmurowej po doświadczenie użytkownika.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.primaryButton} href="#projekty">
              Zobacz wybrane projekty <span aria-hidden="true">↓</span>
            </a>
            <a className={styles.textLink} href="/patryk/Patryk_Skierkowski_CV.pdf" download>
              Pobierz CV <span aria-hidden="true">↘</span>
            </a>
          </div>
        </div>

        <figure className={styles.monogram}>
          <Image
            src="/patryk/portrait.jpg"
            alt="Patryk Skierkowski w Lindos"
            fill
            sizes="(max-width: 900px) 72vw, 28vw"
            priority
          />
          <figcaption>PS / Gdańsk</figcaption>
        </figure>

        <div className={styles.heroStack} aria-label="Główne technologie">
          <span>.NET</span>
          <span>Azure</span>
          <span>React</span>
          <span>MySQL</span>
        </div>
      </section>

      <section className={styles.profile} id="profil" aria-labelledby="profile-title">
        <div className={styles.sectionLabel}>01 / Profil</div>
        <div className={styles.profileIntro}>
          <h2 id="profile-title">Technologia ma działać. I mieć sens.</h2>
          <p>
            Jestem Software Engineerem specjalizującym się w aplikacjach .NET oraz rozwiązaniach cloud i infrastructure. Łączę zaplecze techniczne z myśleniem o produkcie, wydajności i użytkowniku końcowym.
          </p>
        </div>
        <div className={styles.profileNote}>
          <p>
            Doświadczenie w środowiskach finansowych nauczyło mnie odpowiedzialności za bezpieczeństwo, skalowalność i jakość kodu. W pracy stawiam na komunikację, współpracę i rozwiązywanie rzeczywistych problemów.
          </p>
          <span>Cloud × Backend × Frontend</span>
        </div>
      </section>

      <section className={styles.projectsSection} id="projekty" aria-labelledby="projects-title">
        <div className={styles.projectsHeading}>
          <div className={styles.sectionLabel}>02 / Wybrane projekty</div>
          <div>
            <p className={styles.projectsKicker}>Kod, produkt i odpowiedzialność za całość.</p>
            <h2 id="projects-title">Systemy, które wyszły poza etap prototypu.</h2>
          </div>
        </div>

        <article className={styles.featuredProject}>
          <div className={styles.projectNarrative}>
            <div className={styles.projectIndex}>Case study / 01</div>
            <h3>BlackList Racing</h3>
            <p className={styles.projectLead}>
              Autorski serwer wyścigowy FiveM inspirowany pojedynkami Chase/Run — rozwijany jako kompletny produkt z własnym interfejsem, progresją i zapleczem operacyjnym.
            </p>

            <dl className={styles.projectFacts}>
              <div>
                <dt>System</dt>
                <dd>FiveM / NUI / MySQL</dd>
              </div>
              <div>
                <dt>Logika</dt>
                <dd>Lua / JavaScript / SQL</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>Repozytorium prywatne</dd>
              </div>
            </dl>

            <ul className={styles.projectFeatures}>
              <li>Matchmaking, pojedynki rankingowe i system MMR</li>
              <li>Poziomy od Bronze do elitarnej BlackList</li>
              <li>Season Pass, garaż, tuning i kreator tras</li>
              <li>Panel administracyjny, moderacja i narzędzia audytowe</li>
            </ul>
          </div>

          <figure className={styles.projectMedia}>
            <div className={styles.videoFrame}>
              <ProjectVideo className={styles.projectVideo} />
              <span className={styles.videoBadge}>Season 01 / launch film</span>
            </div>
            <figcaption>
              Oryginalny materiał premierowy pokazujący menu, wybór trybu oraz rozgrywkę.
            </figcaption>
          </figure>
        </article>

        <article className={styles.secondaryProject}>
          <div className={styles.secondaryNumber}>02</div>
          <div className={styles.secondaryCopy}>
            <span>Streaming utility</span>
            <h3>SpinDeck</h3>
            <p>
              Publiczna aplikacja dla streamerów Kick: konfigurowalne koło i counter do OBS, logowanie OAuth, komunikacja przez WebSockety oraz trwały stan w SQLite.
            </p>
          </div>
          <a
            className={styles.secondaryMedia}
            href="https://wheeloffortune-3rz7.onrender.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Otwórz publiczną stronę SpinDeck"
          >
            <Image
              src="/patryk/projects/spindeck-landing.png"
              alt="Landing page SpinDeck z podglądem koła i countera do OBS"
              fill
              sizes="(max-width: 600px) 92vw, (max-width: 900px) 80vw, 48vw"
            />
            <span>Publiczny produkt / live <ExternalLinkIcon /></span>
          </a>
          <ul className={styles.secondaryStack} aria-label="Technologie projektu Wheel of Fortune">
            <li>Node.js</li>
            <li>Express</li>
            <li>WebSocket</li>
            <li>SQLite</li>
            <li>Vitest</li>
          </ul>
          <a
            className={styles.projectLink}
            href="https://github.com/skierovski/WheelOfFortune"
            target="_blank"
            rel="noreferrer"
          >
            Zobacz kod na GitHubie <ExternalLinkIcon />
          </a>
        </article>
        <article className={styles.secondaryProject} aria-labelledby="bongs-title">
          <div className={styles.secondaryNumber}>03</div>
          <div className={styles.secondaryCopy}>
            <span>Strona firmowa / produkcja na zamówienie</span>
            <h3 id="bongs-title">BONGS Packaging</h3>
            <p>
              Nowa witryna producenta segregatorów, teczek i opakowań — od projektu
              i opracowania materiałów po wdrożenie. Trzy wersje językowe
              (PL, EN, SV), krótki formularz wyceny wysyłający zapytania e-mailem
              oraz analityka uruchamiana za zgodą użytkownika.
            </p>
          </div>
          <a
            className={styles.secondaryMedia}
            href="https://bongs-packaging.eu/pl/"
            target="_blank"
            rel="noopener"
            aria-label="Zobacz stronę BONGS Packaging — otwiera się w nowej karcie"
          >
            <Image
              src="/patryk/projects/bongs-packaging.png"
              alt="Strona BONGS Packaging z ofertą segregatorów, teczek i opakowań na zamówienie"
              fill
              sizes="(max-width: 600px) 92vw, (max-width: 900px) 80vw, 48vw"
            />
            <span>Wdrożona strona / live <ExternalLinkIcon /></span>
          </a>
          <ul className={styles.secondaryStack} aria-label="Zakres realizacji BONGS Packaging">
            <li>JavaScript / PHP</li>
            <li>PL / EN / SV</li>
            <li>Techniczne SEO</li>
            <li>GA4 / Clarity</li>
          </ul>
          <a
            className={styles.projectLink}
            href="https://bongs-packaging.eu/pl/"
            target="_blank"
            rel="noopener"
          >
            Zobacz stronę BONGS <ExternalLinkIcon />
          </a>
        </article>
      </section>

      <section className={styles.experienceSection} id="doswiadczenie" aria-labelledby="experience-title">
        <div className={styles.sectionHeading}>
          <div className={styles.sectionLabel}>03 / Doświadczenie</div>
          <h2 id="experience-title">Ścieżka zawodowa</h2>
        </div>
        <div className={styles.timeline}>
          {experience.map((item, index) => (
            <article className={styles.timelineItem} key={`${item.company}-${item.role}`}>
              <span className={styles.itemNumber}>0{index + 1}</span>
              <time>{item.period}</time>
              <div className={styles.position}>
                <h3>{item.role}</h3>
                <p>{item.company}</p>
              </div>
              <p className={styles.description}>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.capabilities} aria-labelledby="skills-title">
        <div className={styles.sectionHeading}>
          <div className={styles.sectionLabel}>04 / Kompetencje</div>
          <h2 id="skills-title">Narzędzia są ważne. Rezultat ważniejszy.</h2>
        </div>
        <ul className={styles.skillList}>
          {skills.map((skill, index) => (
            <li key={skill}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {skill}
            </li>
          ))}
        </ul>
        <div className={styles.education}>
          <div>
            <span>Edukacja</span>
            <strong>Codecool</strong>
            <p>Fullstack Developer · 2022–2023</p>
          </div>
          <div>
            <span>Certyfikaty</span>
            <strong>Azure App Service</strong>
            <p>ELX Foundational Assessment</p>
          </div>
          <div>
            <span>Certyfikaty</span>
            <strong>ASP.NET Core</strong>
            <p>Web app consuming an API</p>
          </div>
        </div>
      </section>

      <footer className={styles.footer} id="kontakt">
        <div className={styles.footerTop}>
          <p>Masz projekt, wyzwanie albo po prostu chcesz porozmawiać?</p>
          <a href="mailto:skierkowski.patryk1@gmail.com">Porozmawiajmy<span>.</span></a>
        </div>
        <div className={styles.footerBottom}>
          <span>Patryk Skierkowski © 2026</span>
          <div>
            <a href="https://www.linkedin.com/in/patryk-skierkowski-8b92a722b/" target="_blank" rel="noreferrer">LinkedIn <ExternalLinkIcon /></a>
            <a href="https://github.com/skierovski" target="_blank" rel="noreferrer">GitHub <ExternalLinkIcon /></a>
            <a href="https://www.instagram.com/skierkowski__/" target="_blank" rel="noreferrer">Instagram <ExternalLinkIcon /></a>
            <a href="mailto:skierkowski.patryk1@gmail.com">E-mail <ExternalLinkIcon /></a>
          </div>
        </div>
      </footer>
    </main>
  );
}
