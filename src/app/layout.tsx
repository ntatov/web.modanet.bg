import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL("https://modanet.bg"),
  title: {
    default: "МОДАНЕТ.БГ – кроячни машини и системи",
    template: "%s | МОДАНЕТ.БГ",
  },
  description:
    "Консултираме, доставяме, инсталираме и обучаваме. Кроячни машини, плотери, разстилане и софтуер за конфекция, мебелна и автомобилна промишленост.",
  openGraph: {
    siteName: "МОДАНЕТ.БГ",
    locale: "bg_BG",
    type: "website",
  },
};

// Задава запазената тема преди първото рисуване, за да няма премигване.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="bg"
      data-theme="light"
      suppressHydrationWarning
      className="h-full"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
