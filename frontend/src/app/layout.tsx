import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTopButton } from "@/components/BackToTopButton";
import { siteUrl } from "@/lib/site";
import { LanguageProvider } from "@/context/LanguageContext";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const title = "AIActEU – European AI Intelligence & Governance";
const description =
  "Europäische Informations- und Compliance-Plattform für künstliche Intelligenz, EU AI Act (EU 2024/1689), Forschung und Benchmarks.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s · AIActEU" },
  description,
  referrer: "strict-origin-when-cross-origin",
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "AIActEU · European AI Intelligence",
    title,
    description,
  },
  twitter: {
    card: "summary",
    site: "@AIActEUR",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${inter.variable} ${ibmPlexMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          // Primärer Designmodus: Dark Mode (Midnight Navy), sofern Nutzer nicht explizit Light gewählt hat.
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");document.documentElement.setAttribute("data-theme",t==="light"?"light":"dark");}catch(e){document.documentElement.setAttribute("data-theme","dark");}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <Header />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
          <BackToTopButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
