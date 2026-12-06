// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ConditionalNavbar } from "@/components/layout/ConditionalNavbar";
import { ConditionalFooter } from "@/components/layout/ConditionalFooter";
import { AuthProvider } from "@/context/AuthContext";
import { LocationProvider } from "@/context/LocationContext";

const inter = Inter({ subsets: ["latin"] });
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const GSC_VERIFICATION = process.env.NEXT_PUBLIC_GSC_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL('https://www.findhalalonly.com'),
  title: "Find Halal Restaurants Near You — Verified by the Community",
  description: "Find halal-certified restaurants and food near you. Transparently labeled by owner verification, OpenStreetMap halal tags, and community confirmations.",
  ...(GSC_VERIFICATION ? { verification: { google: GSC_VERIFICATION } } : {}),
  openGraph: {
    title: "Find Halal - Discover Halal Hotels, Places, Food & Restaurants Near You",
    description: "Discover the best Halal hotels, places, food, and restaurants near you. Instant lookup of location, reviews, and Halal status.",
    type: "website",
    siteName: "Find Halal",
    locale: "en_US",
    images: [
      {
        url: 'https://www.findhalalonly.com/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'Find Halal Default Image'
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Find Halal - Discover Halal Hotels, Places, Food & Restaurants Near You",
    description: "Discover the best Halal hotels, places, food, and restaurants near you.",
    images: ['https://www.findhalalonly.com/og-default.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
      </head>
      <body className={inter.className}>
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_ID}');`}
            </Script>
          </>
        )}
        <AuthProvider>
          <LocationProvider>
            <ConditionalNavbar />
            <main className="min-h-screen">{children}</main>
            <ConditionalFooter />
          </LocationProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
