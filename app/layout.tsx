import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://patrykskierkowski.pl"),
  title: "Patryk Skierkowski — Software Engineer",
  description:
    "Software Engineer z Gdańska. .NET, aplikacje finansowe, Azure Cloud i rozwiązania full-stack.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "/",
    title: "Patryk Skierkowski — Software Engineer",
    description:
      "Software Engineer z Gdańska. .NET, aplikacje finansowe, Azure Cloud i rozwiązania full-stack.",
    siteName: "Patryk Skierkowski",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}
