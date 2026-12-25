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
import snowBallImg from "../assets/work/SnowBall.webp";

import ejhHome from "../assets/work/ejh-home.webp";
import ejhShop from "../assets/work/ejh-shop.webp";
import ejhGallery from "../assets/work/ejh-gallery.webp";

export const PROJECTS = [
  {
    id: "ejh-photography",
    name: "EJH Photography",
    year: 2026,
    category: "Photography website & print shop",
    services: ["PHP", "MySQL", "PayPal"],
    images: [ejhGallery, ejhShop, ejhHome],
    captions: [
      "Photography portfolio",
      "Fine art print shop",
      "English homepage",
    ],
    description:
      "A Dutch and English website where visitors can explore concert, sports and event photography and order fine art prints. The photographer manages the galleries, stock and orders in one CMS.",
    highlights: [
      "The cart chooses an envelope or a tube based on the largest print in the order.",
      "Shipping costs reflect the packaging and destination country.",
      "The checkout verifies the payment amount before marking an order as paid.",
    ],
    live: "https://www.ejhphotography.com/en",
    credit: "Photography © EJH Photography",
    teamType: "Team project",
    role: "I worked on the website with the development team and coordinated access to the PayPal sandbox so we could test checkout without making real payments.",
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
    id: "snowball",
    name: "Snowball Fight",
    year: 2026,
    category: "Browser game",
    services: ["JavaScript", "Canvas", "HTML", "CSS"],
    images: [snowBallImg],
    captions: ["Two-player arena and custom map editor"],
    description:
      "A local two-player game where players dodge snowballs and try to outlast each other in a maze. Each round adds faster hazards, and players can make their own arenas.",
    highlights: [
      "Separate controls let two players share a keyboard.",
      "The map editor validates custom layouts before starting a round.",
      "A scoreboard tracks wins across rounds.",
    ],
    codeTitle: "How hazards speed up",
    code: `function getHazardSpeed() {
  return baseHazardSpeed + (roundNumber - 1) * hazardSpeedPerRound;
}`,
    repository: "https://github.com/Mahmoud-1738/SnowBall-fight",
    teamType: "Solo project",
    role: "I built the game in JavaScript and drew the arena on an HTML canvas. I wrote the movement, collision and scoring logic, then added a text-based map editor so players could change the maze.",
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

export const getProject = (id) => PROJECTS.find((project) => project.id === id);
