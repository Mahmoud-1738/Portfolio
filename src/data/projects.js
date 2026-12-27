import { dutchProjects } from "./projects.nl.js";
// Single source of truth for projects — used by the list page and detail page.
// Import images so Vite bundles them and gives valid URLs at runtime.
import annexBiosImg from "../assets/work/AnnexBios.webp";
import uFestivalImg from "../assets/work/UFestivalApp.webp";
import uFestivalCms from "../assets/work/UFestivalCMS.webp";
import uFestivalCms2 from "../assets/work/UFestivalCMS2.webp";
import UFestivalmap from "../assets/work/UFestivalmap.webp";
import uFestivalmapschema from "../assets/work/UFestivalschema.webp";
import uFestivalmapinfo from "../assets/work/UFestivalinfo.webp";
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
    id: "Festival-App",
    name: "U Festival",
    year: 2026,
    category: "Progressive web app",
    services: ["React", "Vite", "Express", "JavaScript"],
    images: [
      uFestivalImg,
      UFestivalmap,
      uFestivalmapschema,
      uFestivalmapinfo,
      uFestivalCms,
      uFestivalCms2,
    ],
    captions: [
      "Festival countdown and news",
      "Festival grounds map",
      "Stage timetable",
      "Visitor information",
      "Schedule editor",
      "Schedule management",
    ],
    description:
      "A pocket guide for U Festival in Utrecht. Visitors can plan their day by stage, save favourite acts and find their way around the grounds, even when the network is unreliable.",
    highlights: [
      "The map translates GPS coordinates into a position on a custom illustration.",
      "A bundled timetable keeps the schedule available if the API is unreachable.",
      "Organisers can update the lineup through a password-protected editor.",
    ],
    repository: "https://github.com/Mahmoud-1738/Festival-App",
    teamType: "Solo project",
    role: "I designed the mobile interface, built the React app and wrote the Express API. I also built the schedule editor so organisers could change set times without editing code.",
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
