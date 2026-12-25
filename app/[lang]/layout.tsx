import type { Metadata } from "next";
import { Bodoni_Moda, Cormorant_Garamond, Montserrat } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { draftMode } from "next/headers";
import FrameBridge from "@/components/FrameBridge";
import { SITE_URL } from "@/lib/data";
import { LOCALES, alternatesFor, getDictionary, isLocale } from "@/lib/i18n";
import { getStyleSheet } from "@/lib/sanity/stylesheet";
import "../globals.css";

/* One family for the whole site — Cormorant Garamond, the face of the
   navigation and the footer — in its regular, semibold and bold weights,
   upright and italic. Nothing else is loaded. */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});

/* The site itself is set in Cormorant alone. These two are declared only
   because the editor offers them for a text she restyles by hand, so they
   are fetched when used and never preloaded. */
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  preload: false,
  variable: "--font-bodoni",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
  preload: false,
  variable: "--font-montserrat",
});

const FAVICON = "/brand/em-logo-black.svg";

/* Both languages are built ahead of time; any other prefix is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

type LayoutParams = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: LayoutParams): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = await getDictionary(lang);

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: meta.siteTitle, template: "%s" },
    description: meta.siteDescription,
    alternates: alternatesFor("/", lang),
    openGraph: {
      type: "website",
      locale: meta.ogLocale,
      url: SITE_URL,
      siteName: "EM Photography",
      title: meta.siteTitle,
      description: meta.siteDescription,
    },
    icons: { icon: FAVICON },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutParams & { children: React.ReactNode }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const textStyles = await getStyleSheet();

  return (
    <html
      lang={dict.htmlLang}
      className={`${cormorant.variable} ${bodoni.variable} ${montserrat.variable}`}
    >
      <body>
        {textStyles ? <style id="em-text-styles" dangerouslySetInnerHTML={{ __html: textStyles }} /> : null}
        <a className="skip-link" href="#main">
          {dict.common.skipToContent}
        </a>
        <Header lang={lang} common={dict.common} />
        <main id="main">{children}</main>
        <Footer lang={lang} common={dict.common} />
        <Suspense fallback={null}>
          <FrameBridge draft={(await draftMode()).isEnabled} />
        </Suspense>
      </body>
    </html>
  );
}
