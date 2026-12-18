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
    workflow: [
      [t("Understand the input","Analiza danych"),t("I collect sample files and trace how the importer reads each column. I use synthetic records when working with AI.","Zbieram przykładowe pliki i sprawdzam, jak importer odczytuje kolumny. Do pracy z AI przygotowuję fikcyjne rekordy.")],
      [t("Define the rules","Reguły biznesowe"),t("If two rows share an identifier, should the import reject one row or the whole file? I clarify that decision before coding.","Jeśli dwa wiersze mają ten sam identyfikator, odrzucić jeden wiersz czy cały plik? Ustalam to przed rozpoczęciem pracy nad kodem.")],
      [t("Plan the change","Plan zmiany"),t("I map the change across the API, validation and database. I ask AI to identify failure cases at each boundary.","Rozpisuję zmiany w API, walidacji i bazie danych. Z pomocą AI szukam sytuacji, w których dane mogą zostać błędnie zapisane.")],
      [t("Review the plan","Przegląd planu"),t("I look for existing validators and compare the smallest safe change with a new implementation.","Szukam gotowych walidatorów. Porównuję koszt i ryzyko ich rozszerzenia z napisaniem nowej implementacji.")],
      [t("Implement","Implementacja"),t("I separate parsing from business rules so a failed row can be traced to a specific field.","Oddzielam odczyt pliku od reguł biznesowych, aby komunikat błędu wskazywał konkretny wiersz i pole.")],
      [t("Review the diff","Przegląd zmian"),t("I use AI for a second reading of the diff, then verify its comments against the actual code and requirements.","Proszę AI o dodatkowy przegląd zmian. Każdą uwagę sprawdzam w kodzie i porównuję z wymaganiami.")],
      [t("Run a smoke test","Test podstawowy"),t("I import a valid file, a duplicate and a malformed row, then check the saved data and error messages.","Importuję poprawny plik, duplikat i błędny wiersz. Sprawdzam zapisane dane oraz treść komunikatów.")],
      [t("Open a pull request","Pull request"),t("I describe the decision, list the cases I tested and point reviewers to the riskiest change.","Opisuję decyzję i wykonane testy. Wskazuję fragment, który wymaga szczególnej uwagi podczas przeglądu.")],
      [t("Assess feedback","Analiza uwag"),t("I reproduce reported issues and check each suggestion against the import rules.","Odtwarzam zgłoszone problemy i sprawdzam, jak każda uwaga wpływa na ustalone reguły importu.")],
      [t("Apply fixes","Poprawki"),t("I add a regression test for the failing case, apply the fix and rerun the affected tests.","Dodaję test regresji dla wykrytego błędu, poprawiam kod i ponownie uruchamiam odpowiednie testy.")],
      [t("Verify delivery","Końcowa weryfikacja"),t("I check the final diff, CI results and the data written by the importer before handing over the change.","Przed przekazaniem zmiany sprawdzam ostateczną wersję kodu, wyniki CI i dane zapisane przez importer.")]
    ],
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