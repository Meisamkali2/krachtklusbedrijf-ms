const gelderland = {
  "@type": "AdministrativeArea",
  name: "Gelderland",
};

const schema = {
  "@context": "https://schema.org",

  "@type": [
    "HomeAndConstructionBusiness",
    "Electrician",
  ],

  "@id": "https://www.krachtklusbedrijf-ms.nl/#business",

  name: "M.S. Kracht Klusbedrijf",

  alternateName: "M.S. Kracht",

  url: "https://www.krachtklusbedrijf-ms.nl/",

  description:
    "M.S. Kracht Klusbedrijf is een professioneel klus- en renovatiebedrijf uit Elst, Gelderland. Wij verzorgen renovatie, verbouwing, schilderwerk, badkamerrenovatie, vloeren, isolatie, zolderrenovatie en elektrotechnische werkzaamheden voor particulieren in heel Gelderland.",

  image: [
    "https://www.krachtklusbedrijf-ms.nl/images/ms-kracht-logo.png",
  ],

  logo: {
    "@type": "ImageObject",

    "@id": "https://www.krachtklusbedrijf-ms.nl/#logo",

    url: "https://www.krachtklusbedrijf-ms.nl/images/ms-kracht-logo.png",

    contentUrl:
      "https://www.krachtklusbedrijf-ms.nl/images/ms-kracht-logo.png",

    caption: "M.S. Kracht Klusbedrijf",
  },

  telephone: "+31643680281",

  email: "info@krachtklusbedrijf-ms.nl",

  address: {
    "@type": "PostalAddress",

    streetAddress: "Koningin Wilhelminastraat 73",

    postalCode: "6661 VW",

    addressLocality: "Elst",

    addressRegion: "Gelderland",

    addressCountry: "NL",
  },

  identifier: {
    "@type": "PropertyValue",

    propertyID: "KVK",

    value: "93792204",
  },

  areaServed: gelderland,

  hasOfferCatalog: {
    "@type": "OfferCatalog",

    name: "Diensten van M.S. Kracht Klusbedrijf",

    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Renovatie en verbouwing",
          serviceType: "Renovatie en verbouwing",
          areaServed: gelderland,
        },
      },

      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Schilderwerk",
          serviceType: "Schilderwerk",
          areaServed: gelderland,
        },
      },

      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Stucwerk",
          serviceType: "Wand- en plafondafwerking",
          url: "https://www.krachtklusbedrijf-ms.nl/stucwerk",
          areaServed: gelderland,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Badkamerrenovatie",
          serviceType: "Badkamerrenovatie",
          areaServed: gelderland,
        },
      },

      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Vloeren",
          serviceType: "Vloeren leggen en vloerafwerking",
          areaServed: gelderland,
        },
      },

      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Isolatie",
          serviceType: "Isolatiewerkzaamheden",
          areaServed: gelderland,
        },
      },

      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Zolderrenovatie",
          serviceType: "Zolderrenovatie",
          areaServed: gelderland,
        },
      },

      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Elektrotechniek",
          serviceType: "Elektrotechnische werkzaamheden",
          areaServed: gelderland,
        },
      },
    ],
  },

  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",

      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
      ],

      opens: "05:00",

      closes: "17:00",
    },
  ],

  priceRange: "€€",

  currenciesAccepted: "EUR",

  contactPoint: {
    "@type": "ContactPoint",

    telephone: "+31643680281",

    email: "info@krachtklusbedrijf-ms.nl",

    contactType: "customer service",

    availableLanguage: ["Dutch", "English"],
  },

  sameAs: [
    "https://maps.google.com/maps?cid=13304597696887816761",
    "https://www.instagram.com/m.s.krachtklusbedrijf/",
    "https://www.facebook.com/share/19WfPRKxUZ/?mibextid=wwXIfr",
  ],
};

export default schema;