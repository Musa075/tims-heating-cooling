import { BUSINESS_INFO, FAQS, SERVICES } from "./constants";

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "name": BUSINESS_INFO.name,
    "image": "https://timsheatingcooling.com/images/hero-bg.jpg", // placeholder brand image
    "@id": "https://timsheatingcooling.com/#organization",
    "url": "https://timsheatingcooling.com",
    "telephone": BUSINESS_INFO.phone,
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "111 Crestwood Ln",
      "addressLocality": "Spring Hill",
      "addressRegion": "TN",
      "postalCode": "37174",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 35.7512,
      "longitude": -86.9189
    },
    "openingHoursSpecification": BUSINESS_INFO.hours.map(h => ({
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": h.days.includes("Monday") 
        ? ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] 
        : h.days.includes("Saturday") 
          ? ["Saturday"] 
          : ["Sunday"],
      "opens": h.time.split(" - ")[0] || "07:00",
      "closes": h.time.split(" - ")[1] || "19:00"
    })),
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": BUSINESS_INFO.rating.toString(),
      "reviewCount": BUSINESS_INFO.reviewCount.toString()
    }
  };
}

export function getFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };
}

export function getServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "HVAC Services",
    "provider": {
      "@type": "LocalBusiness",
      "name": BUSINESS_INFO.name
    },
    "areaServed": [
      "Spring Hill, TN",
      "Columbia, TN",
      "Thompson's Station, TN",
      "Franklin, TN",
      "Chapel Hill, TN"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "HVAC Services Catalog",
      "itemListElement": SERVICES.map((service, index) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": service.title,
          "description": service.description
        },
        "position": index + 1
      }))
    }
  };
}
