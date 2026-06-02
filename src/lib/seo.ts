import { Metadata } from "next";

export function getMetadata({
  title,
  description,
  path = "",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const baseUrl = "https://donaldsonheatingcooling.com";
  const url = `${baseUrl}${path}`;

  return {
    title: `${title} | Donaldson Heating & Cooling`,
    description,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | Donaldson Heating & Cooling`,
      description,
      url,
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
      title: `${title} | Donaldson Heating & Cooling`,
      description,
      images: ["/logo-og.jpg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}
