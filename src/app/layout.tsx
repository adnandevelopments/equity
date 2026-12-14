import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import {
  JsonLdScript,
  getOrganizationJsonLd,
  getProfessionalServiceJsonLd,
  getWebsiteJsonLd,
} from "@/components/JsonLdScript";

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://etherealmediacorp.com"),
  title:
    "Ethereal Media Corporation — Capital Markets Expertise & AI-Powered Investor Growth",
  description:
    "Capital markets expertise, AI-powered investor acquisition, investor awareness, and shareholder communications for OTCQB, OTCQX, Nasdaq, and growth-stage public companies.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    siteName: "Ethereal Media Corporation",
    title:
      "Ethereal Media Corporation — Capital Markets Expertise & AI-Powered Investor Growth",
    description:
      "Capital markets expertise, AI-powered investor acquisition, investor awareness, and shareholder communications for OTCQB, OTCQX, Nasdaq, and growth-stage public companies.",
    url: "https://etherealmediacorp.com/",
    images: ["/assets/investor-meeting.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Ethereal Media Corporation — Capital Markets Expertise & AI-Powered Investor Growth",
    description:
      "Capital markets expertise, AI-powered investor acquisition, investor awareness, and shareholder communications for OTCQB, OTCQX, Nasdaq, and growth-stage public companies.",
    images: ["/assets/investor-meeting.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable}>
      <head>
        <link rel="stylesheet" href="/assets/site.css" />
        <JsonLdScript data={getOrganizationJsonLd()} />
        <JsonLdScript data={getWebsiteJsonLd()} />
        <JsonLdScript data={getProfessionalServiceJsonLd()} />
      </head>
      <body>
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
