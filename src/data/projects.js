import { dutchProjects } from "./projects.nl.js";
// Single source of truth for projects — used by the list page and detail page.
// Import images so Vite bundles them and gives valid URLs at runtime.
import annexBiosImg from "../assets/work/AnnexBios.webp";
import vismarkt from "../assets/work/oudegracht/vismarkt.webp";
import maartensbrug from "../assets/work/oudegracht/maartensbrug.webp";
import devices from "../assets/work/oudegracht/devices.webp";
import editor from "../assets/work/oudegracht/editor.webp";
import timing from "../assets/work/oudegracht/timing.webp";
import kioskImg from "../assets/work/Kiosk.webp";
import haphap from "../assets/work/haphapanimation.webp";
import haphapstart from "../assets/work/haphapstartpagina.webp";
import haphapinfo from "../assets/work/haphapinfo.webp";
import haphappay from "../assets/work/haphappay.webp";
import haphapbon from "../assets/work/haphapbon.webp";
import haphapbon2 from "../assets/work/haphapbon2.webp";

import ejhHome from "../assets/work/ejh-home.webp";
import ejhShop from "../assets/work/ejh-shop.webp";
import ejhGallery from "../assets/work/ejh-gallery.webp";

const PROJECTS = [
  {
    id: "ejh-photography",
    name: "EJH Photography",
    client: "EJH Photography",
    year: 2026,
    category: "Photography portfolio & print shop",
    services: ["PHP", "MySQL", "PayPal"],
    images: [ejhGallery, ejhShop, ejhHome],
    captions: [
      "Photography portfolio",
      "Fine art print shop",
      "English homepage",
    ],
    description:
      "Our team of four built a bilingual website for our client, EJH Photography. The photographer wanted to showcase his work and sell fine art prints in Dutch and English, with one place to manage photos, stock and orders.",
    role: "I built the shopping cart and checkout, including the address form and the integration with PayPal’s Orders API. I also built the public gallery and the tools the photographer uses to organise photos and write captions in both languages. I took over some unfinished work and completed about half of the CMS in total.",
    checkout: {
      example:
        "Customers can adjust print quantities in the cart. At checkout, my code calculates shipping from the print size and delivery address. For example, shipping a €37.50 print in a tube to the Netherlands adds €7.95, bringing the total to €45.45 including VAT.",
      payment:
        "The shop saves the order as pending and sends the customer to PayPal, where they can use their account or pay by card. Once they approve the payment, my server code captures it and checks the amount against the order total before marking the order as paid.",
    },
    orderEmails:
      "I automated two emails in the customer’s chosen language. Once payment is confirmed, the customer receives a receipt with their order number. When the photographer marks the order as shipped and enters the PostNL tracking number, the shop emails the customer a link to track the parcel.",
    database: {
      challenge:
        "This was my first time building an online shop with PayPal. The hardest part was deciding how to split the data into tables and connect them. One order can include several prints, and the same print can appear in many orders.",
      solution:
        "I linked orders and products through a separate table for order items. Each row records the print’s title and price at checkout, so changing a price in the CMS leaves earlier orders intact.",
    },
    highlights: [
      "Visitors can filter the gallery by category and open a photo for a closer look.",
      "I tested shipping to four countries with different print sizes. A single print larger than A4 changes the whole shipment from an envelope to a tube.",
    ],
    live: "https://www.ejhphotography.com/en",
    credit: "Photography © EJH Photography",
    teamType: "Team project",
  },
  {
    id: "utrechts-archief",
    name: "Het Utrechts Archief",
    year: 2026,
    category: "Interactive exhibition · Ontmoet de Oudegracht",
    services: ["JavaScript", "Leaflet", "PHP", "MySQL"],
    images: [vismarkt, maartensbrug, devices, editor, timing],
    captions: [
      "The Vismarkt stop with the film, map and a question for children",
      "The timeline paused at the Maartensbrug",
      "The visitor app on a laptop, tablet and phone",
      "Editing the Dutch and English text for the Vismarkt in the CMS",
      "Setting the exact moment a stop appears in the film",
    ],
    description:
      "For the exhibition Ontmoet de Oudegracht, Het Utrechts Archief asked students to help families explore Utrecht by boat on a touchscreen. In my prototype, visitors tap a bridge on the map to jump to that point in a film of the canal.",
    highlights: [
      "As the film plays, a boat follows the route on the map. At each stop, visitors see archive images and a question for children.",
      "Visitors can switch between Dutch and English or use the keyboard to explore the timeline.",
      "In the CMS, staff can pause the film to set a stop, drag its marker on the map and restore earlier edits.",
    ],
    role: "I was the sole developer on this team assignment at Grafisch Lyceum Utrecht. I built the visitor app, the PHP content management system and the MySQL database. I used the film’s playback time to position the boat on the Leaflet map, so the route and the story stay in sync even when visitors skip ahead or go back.",
    credit:
      "Demo stills · Archive images from Het Utrechts Archief · Map © OpenStreetMap contributors",
    repository: "https://github.com/Mahmoud-1738/Utrechts-Archief-v2",
    live: "https://u240407.gluwebsite.nl/oudegracht/public/",
    teamType: "Team project",
  },
  {
    id: "Kiosk",
    name: "Happy Herbivore",
    year: 2026,
    category: "Self-service ordering kiosk",
    services: ["React", "TypeScript", "PHP", "CSS"],
    images: [
      kioskImg,
      haphapstart,
      haphap,
      haphapinfo,
      haphappay,
      haphapbon,
      haphapbon2,
    ],
    captions: [
      "Menu and cart",
      "Language selection",
      "Animated welcome screen",
      "Product details",
      "Payment options",
      "Order confirmation",
      "Receipt",
    ],
    description:
      "A touch-screen kiosk for ordering meals. Customers choose a language, browse dishes by category, adjust quantities and receive an order number at checkout.",
    highlights: [
      "A five-language welcome screen gets customers started.",
      "The cart updates quantities and prices without leaving the menu.",
      "The interface formats euro amounts for the selected language.",
    ],
    repository: "https://github.com/Mahmoud-1738/HapHap",
    teamType: "Team project",
    role: "I built the front end, animated the welcome screen in After Effects and designed the database structure. I also helped connect the interface to our PHP API.",
  },
  {
    id: "annexbios",
    name: "AnnexBios",
    year: 2025,
    date: "January 2025",
    category: "Cinema website",
    services: ["PHP", "CSS", "HTML", "JavaScript"],
    images: [annexBiosImg],
    captions: ["Cinema finder and ticket search"],
    description:
      "A cinema website and management system for multiple branches. Head office distributes film information and screening times, and visitors can find a cinema and book tickets.",
    highlights: [
      "Visitors can filter films and choose a screening.",
      "Staff assign films and showtimes to individual branches.",
      "Each new branch receives its own credentials when it connects to the API.",
    ],
    repository: "https://github.com/TomsProgramming/HoofdKantoor1",
    teamType: "Team project",
    role: "I built the responsive front end and connected it to the team’s back end. I also implemented automatic password generation for new cinema branches.",
  },
];

const PROJECTS_NL = PROJECTS.map((project) => ({
  ...project,
  ...dutchProjects[project.id],
}));
export function getProjects(lang) {
  return lang === "nl" ? PROJECTS_NL : PROJECTS;
}
