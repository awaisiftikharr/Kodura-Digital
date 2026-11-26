import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import "./globals.css";
import { Analytics } from "@/components/analytics";
import { StructuredData } from "@/components/structured-data";

const sora = Sora({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://koduradigital.vercel.app"),
  applicationName: "Kodura Digital",
  authors: [{ name: "Kodura Digital" }],
  creator: "Kodura Digital",
  publisher: "Kodura Digital",
  title: {
    default: "Kodura Digital | Web Design & SEO for Growing Businesses",
    template: "%s | Kodura Digital",
  },
  description:
    "Website design and practical SEO for growing businesses in the United States, United Kingdom, and Europe. Remote from Pakistan.",
  alternates: {
    canonical: "/",
    languages: { "en-US": "/" },
  },
  keywords: [
    "web design for growing businesses",
    "website design agency",
    "SEO for growing businesses",
    "SEO agency",
  ],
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
  openGraph: {
    title: "Web Design & SEO for Growing Businesses | Kodura Digital",
    description:
      "Website design and practical SEO for growing businesses in the United States, United Kingdom, and Europe. Remote from Pakistan.",
    url: "https://koduradigital.vercel.app",
    siteName: "Kodura Digital",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-kodura.svg",
        width: 1200,
        height: 630,
        alt: "Kodura Digital branding",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Design & SEO for Growing Businesses | Kodura Digital",
    description:
      "Website design and practical SEO for growing businesses in the United States, United Kingdom, and Europe. Remote from Pakistan.",
    images: ["/og-kodura.svg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111318",
};

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://koduradigital.vercel.app/#organization",
      name: "Kodura Digital",
      url: "https://koduradigital.vercel.app",
      logo: "https://koduradigital.vercel.app/favicon.svg",
      email: "koduradigital@gmail.com",
      telephone: "+923414612698",
      sameAs: ["https://instagram.com/koduradigital"],
    },
    {
      "@type": "WebSite",
      "@id": "https://koduradigital.vercel.app/#website",
      name: "Kodura Digital",
      url: "https://koduradigital.vercel.app",
      publisher: { "@id": "https://koduradigital.vercel.app/#organization" },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={sora.variable}>
      <body className="bg-[#111318] text-white antialiased">
        <StructuredData data={siteSchema} />
        <Analytics />
        {children}
      </body>
    </html>
  );
}
