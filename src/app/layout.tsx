import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import StickyMobileCTA from "@/components/layout/StickyMobileCTA";
import FloatingEstimateButton from "@/components/layout/FloatingEstimateButton";
import ExitIntentModal from "@/components/layout/ExitIntentModal";
import { getHVACBusinessSchema } from "@/lib/schema";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Reliable Heating & Cooling Services | Donaldson Heating & Cooling",
    template: "%s | Donaldson Heating & Cooling",
  },
  description:
    "Reliable heating & cooling services in Manton, MI. Donaldson Heating & Cooling offers furnace repair, AC installation, diagnostics, and emergency repair service.",
  metadataBase: new URL("https://donaldsonheatingcooling.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Reliable Heating & Cooling Services | Donaldson Heating & Cooling",
    description:
      "Reliable heating & cooling services in Manton, MI. Donaldson Heating & Cooling offers furnace repair, AC installation, diagnostics, and emergency repair service.",
    url: "/",
    siteName: "Donaldson Heating & Cooling",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/logo-og.jpg",
        width: 1200,
        height: 630,
        alt: "Donaldson Heating & Cooling - Manton, MI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reliable Heating & Cooling Services | Donaldson Heating & Cooling",
    description:
      "Reliable heating & cooling services in Manton, MI. Donaldson Heating & Cooling offers furnace repair, AC installation, diagnostics, and emergency repair service.",
    images: ["/logo-og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schemaData = getHVACBusinessSchema();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiasedScroll`}
    >
      <head>
        {/* Structured LocalBusiness Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-slate-800 antialiased font-sans">
        <Header />
        <main className="flex-grow pb-16 sm:pb-0">{children}</main>
        <Footer />

        {/* Global Conversion Items */}
        <StickyMobileCTA />
        <FloatingEstimateButton />
        <ExitIntentModal />
      </body>
    </html>
  );
}
