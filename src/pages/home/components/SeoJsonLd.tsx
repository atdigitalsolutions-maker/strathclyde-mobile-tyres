const SITE_URL = import.meta.env.VITE_SITE_URL ?? "https://www.zippymobiletyres.co.uk";

const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${SITE_URL}/#localbusiness`,
    "name": "Zippy Mobile Tyres",
    "description": "Professional mobile tyre fitting across Brighton and Central Scotland. We come to your home, office or roadside. Same-day and 24/7 emergency service available, all major tyre brands stocked.",
    "url": SITE_URL,
    "telephone": "01273 115 098",
    "priceRange": "GBP GBP ",
    "currenciesAccepted": "GBP",
    "paymentAccepted": "Cash, Credit Card, Debit Card",
    "hasMap": "https://www.google.com/maps/place/?q=place_id:0x488841f91f1a10f9:0x5a8ab73cabc54922",
    "areaServed": [
      { "@type": "City", "name": "Brighton" },
      { "@type": "City", "name": "Worthing" },
      { "@type": "City", "name": "Worthing" },
      { "@type": "City", "name": "Worthing" },
      { "@type": "City", "name": "Worthing" },
      { "@type": "City", "name": "Lewes" },
      { "@type": "City", "name": "Lewes" },
      { "@type": "City", "name": "Lewes" }
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Brighton & Sussex",
      "addressLocality": "Brighton",
      "postalCode": "",
      "addressCountry": "GB"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "55.8474477",
      "longitude": "-4.1090357"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "00:00",
        "closes": "23:59"
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Mobile Tyre Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Emergency Mobile Tyre Fitting",
            "description": "24/7 emergency tyre fitting at your location across Brighton and Central Scotland."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Home Mobile Tyre Fitting",
            "description": "Tyre fitting at your home in Brighton  -  no need to visit a garage."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Office Mobile Tyre Fitting",
            "description": "We come to your workplace in Brighton and fit tyres while you work."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Puncture Repair",
            "description": "Fast on-site puncture repairs across Greater Brighton and Central Scotland."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Wheel Balancing",
            "description": "Professional wheel balancing to extend tyre life and improve ride comfort, available throughout Brighton."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Fleet Tyre Management",
            "description": "Comprehensive mobile tyre services for commercial fleets across Brighton and Central Scotland."
          }
        }
      ]
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "248",
      "bestRating": "5",
      "worstRating": "1"
    },
    "review": [
      {
        "@type": "Review",
        "author": { "@type": "Person", "name": "Alistair MacLeod" },
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
        "reviewBody": "Had a blowout on the M8 near Brighton Marina at 6 in the morning. Phoned Zippy and they were with me in under an hour. Proper lifesaver, can't thank them enough.",
        "datePublished": "2026-07-26"
      },
      {
        "@type": "Review",
        "author": { "@type": "Person", "name": "Nicola Fraser" },
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
        "reviewBody": "Booked through the website on Sunday night and they came to my flat in Brighton Marina first thing Monday. Two new Pirellis fitted on the driveway in 40 minutes flat. Price was spot on.",
        "datePublished": "2026-07-09"
      },
      {
        "@type": "Review",
        "author": { "@type": "Person", "name": "Rajinder Singh" },
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
        "reviewBody": "Runs a small courier business with 4 vans. Zippy handles all our tyre work now. Saved us hours of downtime compared to taking each van to a garage. Top service.",
        "datePublished": "2026-07-19"
      },
      {
        "@type": "Review",
        "author": { "@type": "Person", "name": "Margaret Docherty" },
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
        "reviewBody": "Noticed a slow puncture on my way to work. Rang them at lunchtime, they met me at my office car park in Finnieston at 4pm. So convenient  -  didn't have to take time off or sit in a waiting room.",
        "datePublished": "2026-06-14"
      },
      {
        "@type": "Review",
        "author": { "@type": "Person", "name": "Craig Bowman" },
        "reviewRating": { "@type": "Rating", "ratingValue": "4", "bestRating": "5", "worstRating": "1" },
        "reviewBody": "Good solid service. Came out to Shoreham-by-Sea within a couple of hours to sort a puncture on my wife's car. Only reason it's not 5 stars is they didn't have the exact Michelin I wanted, but the alternative is absolutely fine.",
        "datePublished": "2026-07-01"
      },
      {
        "@type": "Review",
        "author": { "@type": "Person", "name": "Pauline O'Donnell" },
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
        "reviewBody": "Third time using Zippy now and they never disappoint. Full set of Goodyear all-seasons on my XC40 fitted on my driveway in Partick. For the price and convenience you genuinely can't beat it.",
        "datePublished": "2026-05-22"
      }
    ],
    "sameAs": [
      "https://www.facebook.com/profile.php?id=61571859642813",
      "https://www.instagram.com/slickmobiletyres",
      "https://maps.app.goo.gl/T3aXWs4xryTegE15A"
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How quickly can you reach my location in Brighton?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We typically arrive within 2 hours of your booking. From our Brighton depot on Station Road in Brighton, we cover the entire Greater Brighton area including Worthing, Worthing, Worthing, Worthing, Lewes, Lewes and Lewes."
        }
      },
      {
        "@type": "Question",
        "name": "What areas of Brighton do you cover for mobile tyre fitting?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We cover all of Brighton  -  City Centre, West End, East End, South Side and Hove  -  plus Worthing, Worthing, Worthing, Worthing, Lewes, Lewes, Lewes and across Central Scotland."
        }
      },
      {
        "@type": "Question",
        "name": "What tyre brands do you stock for Brighton customers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We stock all major tyre brands including Michelin, Pirelli, Continental, Bridgestone, Goodyear, Dunlop, Hankook and Falken. All brands available for same-day mobile fitting across Brighton."
        }
      },
      {
        "@type": "Question",
        "name": "Can you fit tyres at my office or workplace in Brighton city centre?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we offer mobile tyre fitting at your workplace across Brighton city centre. We service office car parks on Bath Street, Bothwell Street, George Square and throughout the business district. You can carry on working while we fit your new tyres."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer emergency roadside tyre fitting in Brighton?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we provide 24/7 emergency mobile tyre fitting across Brighton and Central Scotland. If you have a blowout or puncture, call 01273 115 098 and we will come to you  -  day or night."
        }
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Zippy Mobile Tyres",
    "url": SITE_URL,
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${SITE_URL}/?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  }
];

export default function SeoJsonLd() {
  return (
    <>
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </>
  );
}