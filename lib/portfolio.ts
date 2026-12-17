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
  const schema = { "@context":"https://schema.org", "@type":"ProfilePage", url,
    mainEntity:{"@type":"Person",name:"Patryk Skierkowski",jobTitle:"Software Engineer",sameAs:[github,linkedin],image:root+"/patryk/engineer.webp"} }
  return new Response(`<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title><meta name="description" content="${p.summary}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${root}/">
<link rel="alternate" hreflang="pl" href="${root}/pl">
<link rel="alternate" hreflang="x-default" href="${root}/">
<meta property="og:title" content="${p.title}"><meta property="og:description" content="${p.summary}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${root}/patryk/engineer.webp">
<link rel="stylesheet" href="/patryk/engineer.css"><script defer src="/patryk/scan.js"></script>
<script type="application/ld+json">${JSON.stringify(schema)}</script></head>
<body><main><div class="hero" id="start">
<header><strong>Patryk Skierkowski</strong><nav>
<a href="#projekty">${t("Work","Projekty")}</a><a href="#profil">${t("About","O mnie")}</a>
<span><a href="/" lang="en" aria-current="${!pl}">EN</a> / <a href="/pl" lang="pl" aria-current="${pl}">PL</a></span>
<a class="talk" href="#kontakt">${t("Let’s talk","Kontakt")} ${external}</a></nav></header>
<div class="stage">
<div class="face"><img src="/patryk/engineer.webp" alt="Patryk Skierkowski" fetchpriority="high"><i></i></div>
<h1><span>Software</span> <span>Engineer</span></h1>
<div class="tag">${t("Creative Engineer","Inżynier oprogramowania")}<small>.NET / JavaScript / Cloud</small></div>
<code aria-hidden="true">using System;<br><b>var</b> app = WebApplication<br> &nbsp;.CreateBuilder(args).Build();</code>
<code aria-hidden="true">app.MapGet("/", () =&gt;<br> &nbsp;Results.Ok());<br><br><b>await</b> app.RunAsync();</code>
</div>
<aside><a href="${github}">${gitMark}GitHub</a><a href="${linkedin}">${linkedMark}LinkedIn</a>${cv}</aside></div>
<section id="projekty"><h2>${t("Selected work","Wybrane projekty")}</h2><div class="cols">
${p.work.map(([name,href,image,desc],i)=>`<article><a href="${href}"><img loading="lazy" src="/patryk/projects/${image}" alt=""><h3>${name} ${external}</h3></a><p>${desc}</p>${i?'<a href="'+github+'/WheelOfFortune">'+gitMark+' GitHub</a>':''}</article>`).join("")}</div></section>
<section id="profil"><h2>${t("About me","O mnie")}</h2><p class="lead">${p.summary}</p>
<div class="cols">${p.services.map(([name,desc],i)=>`<article><h3>${[web,code,flow,db][i]}${name}</h3><p>${desc}</p></article>`).join("")}</div></section>
<section id="doswiadczenie"><h2>${t("Experience","Doświadczenie")}</h2>
${p.jobs.map(([company,role,period,items])=>`<article class="job"><div><small>${period}</small><h3>${company}</h3>${role}</div><ul>${items.map(line=>'<li>'+line+'</li>').join("")}</ul></article>`).join("")}
<h3>${flow} ${t("How I use AI","Jak pracuję z AI")}</h3>
<p>${t("I start with the business rules and ask AI to find edge cases. I compare implementation options, review each change and check the result with tests before delivery.","Zaczynam od reguł biznesowych i z pomocą AI szukam przypadków brzegowych. Porównuję warianty implementacji, przeglądam każdą zmianę i sprawdzam rezultat testami przed wdrożeniem.")}</p>${cv}</section>
<section id="kontakt"><h2>${t("Let’s talk","Porozmawiajmy")}</h2><p>${t("What would you like to build or improve?","Co chcesz stworzyć lub usprawnić?")}</p>
<a href="mailto:${email}">${mail} ${email}</a></section></main></body></html>`, {headers:{"Content-Type":"text/html; charset=utf-8"}})
}