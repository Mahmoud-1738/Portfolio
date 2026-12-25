// Service IDs also appear in shareable contact links. Prices are in euros.
export const services = [
  {
    id: "landing",
    price: 200,
    en: [
      "Landing page",
      "One page for a launch, event or offer, with a sign-up form or booking link.",
    ],
    nl: [
      "Landingspagina",
      "Eén pagina voor een actie, evenement of lancering, met een aanmeldformulier of boekingslink.",
    ],
  },
  {
    id: "portfolio",
    price: 300,
    en: [
      "Portfolio website",
      "A gallery for your best work, a short bio and a way for clients to get in touch.",
    ],
    nl: [
      "Portfoliowebsite",
      "Een selectie van je beste werk, een korte bio en een contactformulier voor klanten.",
    ],
  },
  {
    id: "business",
    price: 500,
    en: [
      "Business website",
      "Show what your business does, where to find you and how to request a quote.",
    ],
    nl: [
      "Bedrijfswebsite",
      "Laat zien wat je doet, waar klanten je vinden en hoe ze een offerte aanvragen.",
    ],
  },
  {
    id: "restaurant",
    price: 400,
    en: [
      "Restaurant website",
      "A mobile menu with prices, opening hours, directions and a reservation link.",
    ],
    nl: [
      "Restaurantwebsite",
      "Een mobiele menukaart met prijzen, openingstijden, route en een link om te reserveren.",
    ],
  },
  {
    id: "shop",
    price: 800,
    en: [
      "Online shop",
      "A small product catalogue with a shopping cart and online payments.",
    ],
    nl: [
      "Webshop",
      "Een kleine productcatalogus met winkelwagen en online betalingen.",
    ],
  },
  {
    id: "repairs",
    price: 25,
    unit: { en: "hour", nl: "uur" },
    en: [
      "Website fixes",
      "I fix broken forms, layout issues and slow pages on your existing site.",
    ],
    nl: [
      "Websiteherstel",
      "Ik los problemen met formulieren, de weergave en de laadtijd van je site op.",
    ],
  },
  {
    id: "maintenance",
    price: 30,
    unit: { en: "month", nl: "maand" },
    en: [
      "Maintenance",
      "Regular checks, software updates and small changes to your content.",
    ],
    nl: [
      "Onderhoud",
      "Regelmatige controles, software-updates en kleine aanpassingen aan je inhoud.",
    ],
  },
];

// Add approved client feedback as {author, en, nl}. Empty hides the section.
export const testimonials = [];
