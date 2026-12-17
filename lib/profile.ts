export function profile(pl: boolean) {
  const t = (en: string, polish: string) => pl ? polish : en
  return {
    title: t("Patryk Skierkowski | .NET Developer & Web Applications", "Patryk Skierkowski | Programista .NET i aplikacje webowe"),
    summary: t("I build web applications, integrate APIs and modernize .NET systems. Based in Gdańsk, Poland.", "Tworzę aplikacje webowe, integruję API i modernizuję systemy .NET. Pracuję w Gdańsku."),
    jobs: [
      ["Allvue Systems", "Software Engineer II", "08.2024 – " + t("present", "obecnie"), [
        t("I design and deliver features for financial software, from business rules to JavaScript and Kendo UI interfaces.", "Projektuję i wdrażam funkcje systemów finansowych, od reguł biznesowych po interfejsy w JavaScript i Kendo UI."),
        t("I maintain C# applications on .NET Framework 4.7.2 and build .NET 10 microservices for external integrations.", "Rozwijam aplikacje C# na .NET Framework 4.7.2 i tworzę mikroserwisy w .NET 10 do integracji z zewnętrznymi systemami."),
        t("I implement data imports and validation across relational and NoSQL databases, including DynamoDB.", "Tworzę mechanizmy importu i walidacji danych z użyciem baz relacyjnych i NoSQL, w tym DynamoDB."),
        t("I upgraded Kendo UI, resolved regressions and adapted CI/CD pipelines and installation workflows.", "Zaktualizowałem Kendo UI, usunąłem regresje i dostosowałem procesy CI/CD oraz instalacji aplikacji."),
        t("I refine how our team uses AI to analyze requirements, review implementation plans, check code and design tests.", "Usprawniam wykorzystanie AI w analizie wymagań, ocenie planów implementacji, przeglądach kodu i projektowaniu testów.")
      ]],
      ["LTIMindtree", "Cloud & Infrastructure Engineer", "06.2023 – 08.2024", [
        t("On a Microsoft project, I worked with Azure customers and Microsoft engineers to diagnose deployment issues and improve cloud applications using .NET and Azure DevOps.", "W projekcie dla Microsoft współpracowałem z klientami Azure i inżynierami Microsoft. Diagnozowałem problemy z wdrożeniami i rozwijałem rozwiązania chmurowe z użyciem .NET i Azure DevOps.")
      ]]
    ] as [string,string,string,string[]][],
    work: [
      ["BONGS Packaging", "https://bongs-packaging.eu/"+(pl?"pl":"en")+"/", "bongs-packaging.png", t("A multilingual product catalogue that guides buyers from choosing custom packaging to requesting a quote.", "Wielojęzyczny katalog, który prowadzi klienta od wyboru opakowania na zamówienie do zapytania o wycenę.")],
      ["SpinDeck", "https://wheeloffortune-3rz7.onrender.com/", "spindeck-landing.png", t("A prize wheel and live counter for Kick streamers. WebSockets sync the OBS overlay and SQLite keeps the state between sessions.", "Koło losujące i licznik dla streamerów Kick. WebSocket synchronizuje nakładkę OBS, a SQLite zachowuje stan między transmisjami.")]
    ],
    services: [
      [t("Business websites","Strony firmowe"),t("Multilingual sites with product pages, search visibility and a clear way to request a quote.","Wielojęzyczne strony z ofertą, optymalizacją pod wyszukiwarki i formularzem wyceny.")],
      [t("Web applications","Aplikacje webowe"),t("Custom tools for workflows that have outgrown spreadsheets.","Narzędzia do obsługi procesów, w których arkusze kalkulacyjne przestają wystarczać.")],
      [t("API integrations","Integracje API"),t("Automated imports with validation and clear error reports.","Automatyczny import danych z walidacją i czytelnymi raportami błędów.")],
      [t(".NET modernization","Modernizacja .NET"),t("Incremental upgrades to existing applications, tests and deployment pipelines.","Etapowe aktualizacje aplikacji, testów i procesów wdrożeniowych.")]
    ]
  }
}