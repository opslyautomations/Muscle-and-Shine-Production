import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BUSINESS } from "@/lib/constants";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
  preload: true,
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.muscleandshine.com"),
  title: {
    template: "%s | Muscle and Shine Detailing",
    default: "Mobile Auto Detailing Johnson City TN | Muscle and Shine",
  },
  description:
    "Tri-Cities mobile detailing, paint correction & ceramic coating by Christian Churchwell. 7 years, 3,000+ vehicles, zero shortcuts. Get a free quote.",
  robots: { index: true, follow: true },
  openGraph: {
    siteName: "Muscle and Shine Detailing",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: "Muscle and Shine Detailing",
  description: BUSINESS.description,
  url: "https://www.muscleandshine.com",
  telephone: BUSINESS.phoneTel,
  email: BUSINESS.email,
  founder: {
    "@type": "Person",
    name: "Christian Churchwell",
  },
  sameAs: [BUSINESS.facebook],
  areaServed: [
    "Johnson City, TN",
    "Kingsport, TN",
    "Jonesborough, TN",
    "Greeneville, TN",
    "Churchill, TN",
  ],
  priceRange: "$$",
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Muscle and Shine Detailing",
  url: "https://www.muscleandshine.com",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${oswald.variable} ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.opslyautomations.com" />
        <link rel="preconnect" href="https://beta.leadconnectorhq.com" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {/* GTM placeholder — add GTM-XXXXXXX when ready */}
        {/* <Script id="gtm" strategy="afterInteractive" src="https://www.googletagmanager.com/gtm.js?id=GTM-XXXXXXX" /> */}
      </head>
      <body className={`${inter.variable} font-body bg-[#0A0A0A] text-[#F5F5F5] antialiased`}>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />

        {/* GHL form embed script — load once globally */}
        <Script
          src="https://api.opslyautomations.com/js/form_embed.js"
          strategy="lazyOnload"
        />

        {/* GHL Chat Widget */}
        <Script
          src="https://beta.leadconnectorhq.com/loader.js"
          data-resources-url="https://beta.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id="69f51c8c1fcef74c0fc73843"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
