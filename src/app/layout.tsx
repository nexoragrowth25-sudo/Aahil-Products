import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { GlobalCtaBanner } from "@/components/GlobalCtaBanner";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SITE } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.siteUrl),
  title: {
    default: `${SITE.brandName} | ${SITE.legalName}`,
    template: `%s | ${SITE.brandName}`,
  },
  description:
    "ISO 9001:2015 certified manufacturer of gabion boxes, revet mattresses, rockfall netting, security fencing, scaffolding, and colour coated roofing sheets in Raigad, Maharashtra.",
  openGraph: {
    type: "website",
    siteName: SITE.brandName,
    locale: "en_IN",
    url: SITE.siteUrl,
    title: `${SITE.brandName} — ${SITE.legalName}`,
    description:
      "Leading manufacturer of double-twisted gabion boxes, security fencing, and landslide mitigation solutions.",
    images: [{ url: "/assets/hero/hero-home-pro.jpg", width: 1200, height: 630, alt: SITE.brandName }],
  },
  alternates: { canonical: "/" },
  ...(gscVerification ? { verification: { google: gscVerification } } : {}),
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.fullLegalName,
  alternateName: SITE.brandName,
  url: SITE.siteUrl,
  logo: `${SITE.siteUrl}${SITE.logo}`,
  foundingDate: SITE.established,
  telephone: SITE.phone,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot No. 14 & 18, Universal Industrial Area, Sajgaon, Dheku, Khalapur",
    addressLocality: "Raigad",
    addressRegion: "Maharashtra",
    postalCode: "410203",
    addressCountry: "IN",
  },
  taxID: SITE.gst,
  sameAs: [
    SITE.social.facebook,
    "https://www.instagram.com/aahilfencegabion",
    SITE.social.youtube,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col bg-white text-[#141414] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
        <Navbar />
        <main className="flex-1">{children}</main>
        <GlobalCtaBanner />
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
