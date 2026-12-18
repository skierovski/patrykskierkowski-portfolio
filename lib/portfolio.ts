import { profile } from "./profile"
const [download, external, mail, code, flow, web, db] = [
  "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 15V3\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5\"/></svg>",
  "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/></svg>",
  "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\"/><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/></svg>",
  "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m18 16 4-4-4-4\"/><path d=\"m6 8-4 4 4 4\"/><path d=\"m14.5 4-5 16\"/></svg>",
  "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect width=\"8\" height=\"8\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M7 11v4a2 2 0 0 0 2 2h4\"/><rect width=\"8\" height=\"8\" x=\"13\" y=\"13\" rx=\"2\"/></svg>",
  "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M9 21V9\"/></svg>",
  "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"/><path d=\"M3 5V19A9 3 0 0 0 21 19V5\"/><path d=\"M3 12A9 3 0 0 0 21 12\"/></svg>"
]
const [plus,up,pin,chevron,copy,check] = [
  "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 12h14\"/><path d=\"M12 5v14\"/></svg>",
  "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m5 12 7-7 7 7\"/><path d=\"M12 19V5\"/></svg>",
  "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/></svg>",
  "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m6 9 6 6 6-6\"/></svg>",
  "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/></svg>",
  "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 6 9 17l-5-5\"/></svg>"
]
const tools = {
  "csharp": "C#",
  "dotnetcore": ".NET",
  "javascript": "JavaScript",
  "react": "React",
  "jquery": "jQuery",
  "mysql": "MySQL",
  "azure": "Azure",
  "git": "Git"
}
const linkedin = "https://www.linkedin.com/in/patryk-skierkowski-8b92a722b/"
const github = "https://github.com/skierovski"
const email = "skierkowski.patryk1@gmail.com"
const gitMark = '<svg aria-hidden="true" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.39v-1.49c-2.23.49-2.7-.95-2.7-.95-.36-.93-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.81.06 1.24.83 1.24.83.72 1.23 1.88.88 2.34.67.07-.52.28-.88.51-1.08-1.78-.2-3.65-.89-3.65-3.96 0-.88.31-1.59.83-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.52.56.83 1.27.83 2.15 0 3.08-1.88 3.76-3.66 3.96.29.25.54.73.54 1.48v2.2c0 .22.15.47.55.39A8 8 0 0 0 8 0Z"/></svg>'
const linkedMark = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><rect width="24" height="24" rx="3"/><g fill="#090b0e"><circle cx="5.6" cy="5.6" r="2"/><path d="M4 9h3.3v11H4zm5.5 0h3.2v1.5c2-3.3 7.5-2.5 7.5 2.6V20h-3.4v-6c0-3.4-4-3.2-4 0v6H9.5Z"/></g></svg>'

export function portfolio(pl: boolean) {
  const t = (en: string, polish: string) => pl ? polish : en
  const p = profile(pl)
  const root = "https://patrykskierkowski.pl"
  const url = root + t("/", "/pl")
  const lang = t("en","pl")
  const cv = '<a class="cv" download href="/patryk/Patryk-Skierkowski-'+lang+'.pdf">'+t("Download CV","Pobierz CV")+download+'</a>'
  const heading = (number:string, label:string) => `<h2><span>${number}</span>${label}</h2>`
  const media = (id:string,title:string,file:string,film=false) => {
    const src = "/patryk/projects/" + file
    const action = film ? t("Play trailer","Odtwórz zwiastun") : t("Enlarge","Powiększ")
    return `<div class="showcase">
      <a class="preview ${film?'film':'screen'}" href="${film?'/patryk/projects/blacklist-season-one.mp4':src}" data-view="${id}" aria-label="${action} — ${title}" aria-haspopup="dialog">
        <img loading="lazy" src="${src}" alt="">
        <span class="view-label">${film?'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4v16l13-8z"/></svg>':'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5"/></svg>'}${action}${film?' · 0:14':''}</span>
      </a>
      <dialog id="${id}" aria-label="${title}">
        <div class="bar"><strong>${title}</strong><form method="dialog"><button autofocus aria-label="${t('Close','Zamknij')}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M6 18 18 6"/></svg></button></form></div>
        ${film?`<video controls playsinline preload="none" aria-label="${t('BlackList Racing season one trailer','Zwiastun pierwszego sezonu BlackList Racing')}" src="/patryk/projects/blacklist-season-one.mp4"></video>`:`<img loading="lazy" src="${src}" alt="${title}">`}
      </dialog>
    </div>`
  }
  const schema = { "@context":"https://schema.org", "@type":"ProfilePage", url,
    inLanguage:lang, mainEntity:{"@type":"Person","@id":root+"/#patryk-skierkowski",url:root+"/",name:"Patryk Skierkowski",jobTitle:"Software Engineer",sameAs:[github,linkedin],image:root+"/patryk/engineer.webp"} }
  return new Response(`<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title><meta name="description" content="${p.summary}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${root}/">
<link rel="alternate" hreflang="pl" href="${root}/pl">
<link rel="alternate" hreflang="x-default" href="${root}/">
<meta property="og:title" content="${p.title}"><meta property="og:description" content="${p.summary}">
<meta property="og:url" content="${url}"><link rel="icon" type="image/svg+xml" href="/icon.svg" sizes="any"><link rel="apple-touch-icon" href="/patryk/ps-180.png">
<meta property="og:type" content="profile"><meta property="og:site_name" content="Patryk Skierkowski">
<meta property="og:locale" content="${t("en_US","pl_PL")}"><meta property="og:locale:alternate" content="${t("pl_PL","en_US")}">
<meta property="og:image" content="${root}/patryk/share-${lang}.jpg"><meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${p.title}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${p.title}">
<meta name="twitter:description" content="${p.summary}"><meta name="twitter:image" content="${root}/patryk/share-${lang}.jpg"><meta name="twitter:image:alt" content="${p.title}">
<link rel="stylesheet" href="/patryk/engineer.css"><script defer src="/patryk/scan.js"></script>
<script type="application/ld+json">${JSON.stringify(schema)}</script><script defer src="/patryk/interactions.js"></script></head>
<body><main><div class="hero" id="start">
<header><strong>Patryk Skierkowski</strong><nav>
<a href="#projekty">${t("Work","Projekty")}</a><a href="#profil">${t("About","O mnie")}</a>
<span><a href="/" lang="en" aria-current="${!pl}">EN</a> / <a href="/pl" lang="pl" aria-current="${pl}">PL</a></span>
<a class="talk" href="#kontakt">${t("Let’s talk","Kontakt")} ${external}</a></nav></header>
<div class="stage">
<div class="face"><img src="/patryk/engineer.webp" alt="Patryk Skierkowski" width="1120" height="1078" fetchpriority="high"></div>
<h1><span>Software</span> <span>Engineer</span></h1>
<div class="tag">${t("Creative Engineer","Inżynier oprogramowania")}<small>.NET / JavaScript / Cloud</small></div>
<code aria-hidden="true">using System;<br><b>var</b> app = WebApplication<br> &nbsp;.CreateBuilder(args).Build();</code>
<code aria-hidden="true">app.MapGet("/", () =&gt;<br> &nbsp;Results.Ok());<br><br><b>await</b> app.RunAsync();</code>
</div>
<aside><a href="${github}">${gitMark}GitHub</a><a href="${linkedin}">${linkedMark}LinkedIn</a>${cv}</aside></div>
<nav class="index" aria-label="${t('Sections','Sekcje')}">
<a href="#projekty">${t("Projects","Projekty")}</a>
<a href="#doswiadczenie">${t("Experience","Doświadczenie")}</a>
<a href="#technologie">${t("Expertise","Technologie")}</a>
<a href="#ai">AI</a>
<a href="#uslugi">${t("Services","Usługi")}</a>
<a href="#kontakt">${t("Contact","Kontakt")}</a></nav>
<section id="projekty">
${heading("01",t("Selected work","Wybrane projekty"))}
<article class="project feature">
${media("blacklist","BlackList Racing","blacklist-poster.jpg",true)}
<div>
<div><small>FiveM / ${t("Season","Sezon")} 01</small><h3>BlackList Racing</h3></div>
<p>${t("I built a multiplayer racing server where one driver escapes and another gives chase. Ranked duels use Elo, while casual races put up to four pursuers on one driver’s tail.","Stworzyłem serwer wyścigowy, na którym jeden kierowca ucieka, a drugi rusza w pościg. W pojedynkach 1 na 1 o pozycji decyduje ranking Elo. Poza rankingiem jednego gracza może ścigać nawet czterech kierowców.")}</p>
<div class="tags"><span>Lua</span><span>JavaScript / NUI</span><span>MySQL</span><span>Discord</span></div>
<details><summary>${t("Inside the server","Jak działa serwer")}${plus}</summary>
<p>${t("Discord roles determine who can join. A custom menu lets drivers select a mode, tune their car and chat. The ranking runs from Bronze to BlackList, reserved for the top 20 drivers.","Serwer sprawdza rolę na Discordzie przed połączeniem. We własnym menu gracz wybiera tryb jazdy, modyfikuje samochód i rozmawia na czacie. Ranking obejmuje poziomy od Bronze do BlackList, zarezerwowanego dla 20 najlepszych kierowców.")}</p></details></div>
</article>
${p.work.map(([name,href,image,desc],i)=>`<article class="project">
${media(i?"spindeck":"bongs",name,image)}
<div><small>${i?t("Streaming tools","Narzędzia dla streamerów"):t("B2B website","Strona B2B")}</small>
<h3>${name}</h3><p>${desc}</p>
<div class="tags">${(i?["OAuth","WebSocket","SQLite","OBS"]:["PL / EN / SV","SEO",t("Quote requests","Wyceny")]).map(x=>'<span>'+x+'</span>').join('')}</div>
<div class="actions"><a href="${href}">${t("Visit site","Zobacz stronę")}${external}</a>
${i?'<a href="'+github+'/WheelOfFortune">'+gitMark+' GitHub</a>':''}</div></div></article>`).join("")}
</section>
<section id="doswiadczenie">
${heading("02",t("Experience","Doświadczenie"))}
<div id="profil"><p class="lead">${p.summary}</p>${cv}</div>
${p.jobs.map(([company,role,period,items],i)=>`<details class="position" ${i?'':'open'}>
<summary><small>${period}</small><span><strong>${company}</strong>${role}</span>${plus}</summary>
<ul>${items.map(line=>'<li>'+line+'</li>').join("")}</ul></details>`).join("")}
</section>
<section id="technologie">
${heading("03",t("Expertise","Technologie"))}
<div class="stack">${Object.entries(tools).map(([key,name])=>`<div><img loading="lazy" width="40" height="40" src="/patryk/icons/${key}.svg" alt="">${name}</div>`).join('')}</div>
<div class="skills"><p><b>Backend</b>C# / .NET Framework 4.7.2 / .NET 10 / ASP.NET Core</p><p><b>Frontend</b>JavaScript / Kendo UI / React / jQuery</p><p><b>${t('Cloud & data','Chmura i dane')}</b>Azure / AWS / DynamoDB / SQL</p><p><b>${t("Delivery & testing","Wdrożenia i testy")}</b>Git / Azure DevOps / CI/CD / Jest</p></div>
</section>
<section id="ai">
${heading("04",t("How I use AI","Jak pracuję z AI"))}
<div class="process"><div><small>${t("Example workflow","Przykładowy proces")}</small>
<h3>${t("Building a data importer","Budowa importera danych")}</h3>
<p>${t("I use AI to challenge assumptions and spot edge cases. I make the decisions and verify the results.","Z pomocą AI sprawdzam założenia i szukam przypadków brzegowych. Sam podejmuję decyzje i weryfikuję rezultaty.")}</p>
<progress max="11" value="1" aria-label="${t("Current step","Bieżący etap")}"></progress></div>
<div class="steps">${p.workflow.map(([title,desc],i)=>`<details name="workflow" ${i?'':'open'}>
<summary><small>${String(i+1).padStart(2,'0')}</small>${title}${chevron}</summary><p>${desc}</p></details>`).join("")}</div></div>
</section>
<section id="uslugi">
${heading("05",t("Services","Usługi"))}
<div class="services">${p.services.map(([name,desc],i)=>`<a href="mailto:${email}?subject=${encodeURIComponent(name)}">
${[web,code,flow,db][i]}<div><h3>${name}</h3><p>${desc}</p></div>${external}</a>`).join("")}</div>
</section>
<section id="kontakt">
${heading("06",t("Let’s talk","Porozmawiajmy"))}
<p class="lead">${t("What would you like to build or improve?","Co chcesz stworzyć lub usprawnić?")}</p>
<div class="actions"><a class="address" href="mailto:${email}">${mail}${email}</a>
<button hidden id="copy" aria-label="${t("Copy email address","Kopiuj adres e-mail")}">${copy}${check}</button>
<span role="status"></span></div>
<footer><span>${pin} Gdańsk, ${t("Poland","Polska")}</span><a href="${github}">${gitMark}GitHub</a><a href="${linkedin}">${linkedMark}LinkedIn</a><a href="#start">${t("Back to top","Na górę")}${up}</a></footer>
</section></main></body></html>`, {headers:{"Content-Type":"text/html; charset=utf-8"}})
}