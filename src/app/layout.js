import { Suspense } from "react";
import { IBM_Plex_Mono, Inter, Sora } from "next/font/google";
import Analytics from "@/components/analytics/Analytics";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import NavigationProgress from "@/components/layout/NavigationProgress";
import TopBar from "@/components/layout/TopBar";
import QuoteProvider from "@/components/quote/QuoteProvider";
import { siteConfig } from "@/config/site";
import { getTopLevelCategories } from "@/lib/products";
import "@/styles/tokens.css";
import "@/styles/globals.css";
import "@/styles/animations.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

const defaultTitle = `${siteConfig.name} | ${siteConfig.tagline}`;

/*
 * Site-wide metadata defaults.
 * Canonical URLs are intentionally not set here. Each page sets its own
 * canonical, otherwise every page would inherit the home page canonical.
 */
export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: siteConfig.keywords,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: defaultTitle,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport = {
  themeColor: siteConfig.themeColor,
  width: "device-width",
  initialScale: 1,
};

/**
 * Loads menu categories. A failed request should never break every page,
 * so the menu simply shows no categories until the next refresh.
 */
async function getMenuCategories() {
  try {
    return await getTopLevelCategories();
  } catch (error) {
    console.error(`Could not load menu categories: ${error.message}`);
    return [];
  }
}

export default async function RootLayout({ children }) {
  const menuCategories = await getMenuCategories();

  return (
    <html
      lang="en-IN"
      className={`${sora.variable} ${inter.variable} ${plexMono.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Suspense fallback={null}>
          <NavigationProgress />
        </Suspense>
        <QuoteProvider>
          <TopBar />
          <Header categories={menuCategories} />
          <main id="main-content">{children}</main>
          <Footer />
        </QuoteProvider>
        <Analytics />
      </body>
    </html>
  );
}
