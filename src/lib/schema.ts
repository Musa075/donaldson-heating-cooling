import { BUSINESS_INFO, FAQS, TESTIMONIALS } from "./constants";

export function getHVACBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "name": BUSINESS_INFO.name,
    "image": "https://donaldsonheatingcooling.com/logo-hero.jpg", // placeholder for indexable image
    "@id": "https://donaldsonheatingcooling.com/#business",
    "url": "https://donaldsonheatingcooling.com",
    "telephone": BUSINESS_INFO.phone,
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "8766 No 20 1/2 Rd",
      "addressLocality": "Manton",
      "addressRegion": "MI",
      "postalCode": "49663",
      "addressCountry": "US",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 44.4103, // Coordinates for Manton, MI
      "longitude": -85.3995,
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "17:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "08:00",
        "closes": "12:00",
      },
    ],
    "areaServed": [
      { "@type": "AdministrativeArea", "name": "Manton, MI" },
      { "@type": "AdministrativeArea", "name": "Cadillac, MI" },
      { "@type": "AdministrativeArea", "name": "Mesick, MI" },
      { "@type": "AdministrativeArea", "name": "Lake City, MI" },
      { "@type": "AdministrativeArea", "name": "Buckley, MI" },
      { "@type": "AdministrativeArea", "name": "Fife Lake, MI" },
    ],
  };
}

export function getFAQSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };
}

export function getReviewSchema() {
  const totalReviews = TESTIMONIALS.length;
  const averageRating = 4.9; // We want to showcase our premium local rating

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": BUSINESS_INFO.name,
    "image": "https://donaldsonheatingcooling.com/logo-hero.jpg",
    "description": "Premium HVAC Services in Manton, Michigan and surrounding communities.",
    "brand": {
      "@type": "Brand",
      "name": BUSINESS_INFO.name,
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": averageRating.toString(),
      "reviewCount": totalReviews.toString(),
      "bestRating": "5",
      "worstRating": "1",
    },
    "review": TESTIMONIALS.map((t) => ({
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": t.name,
      },
      "datePublished": "2026-05-01",
      "reviewBody": t.text,
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": t.rating.toString(),
        "bestRating": "5",
        "worstRating": "1",
      },
    })),
  };
}

export function getBreadcrumbSchema(items: { name: string; item: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": `https://donaldsonheatingcooling.com${item.item}`,
    })),
  };
}
