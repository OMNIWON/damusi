// Content of the DRONE SIMULATOR page (POO26B), in English.
// Explanation, real screenshots and one short GIF only. The project's code is NOT published here.
import type { SimContent } from "./types";
import homeEn from "./home-en";

const simEn: SimContent = {
  lang: "en",
  skip: "Skip to content",
  nav: {
    aria: "Primary",
    brandAria: "Damusi, home",
    brandHref: "/",
    links: [
      { id: "capturas", label: "Screenshots" },
      { id: "mesas", label: "The 4 tables" },
      { href: "/#projects", label: "Projects" },
    ],
    contact: "Contact",
    contactHref: "/#contact",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    langAria: "Language",
    otherLang: { code: "ES", href: "/es/simulador/", aria: "Ver en español" },
    currentCode: "EN",
  },
  footer: homeEn.footer,
  hero: {
    back: "Back to all projects",
    crumb: "~/damusi/projects/simulador",
    title: "Drone simulator",
    stateLabel: "status:",
    state: "finished",
    lede: [
      "A drone simulator for the Object-Oriented Programming course.",
      "In WinForms we built an environment with 4 lab tables, and at each table we practised one topic with code, together with the professor.",
    ],
    meta: [
      { k: "course", v: "POO26B" },
      { k: "professor", v: "César Froylán Andrade Cervantes" },
      { k: "stack", v: "C# · WinForms · .NET 10 · Visual Studio 2026" },
    ],
    ctaPrimary: "see the 4 tables",
    ctaSecondary: "see screenshots",
    cursor: { primary: "tables", secondary: "screens", photo: "screenshot", back: "home" },
  },
  media: {
    cmd: "ls screenshots/",
    title: "This is how it looks running.",
    lead: "Real screenshots of the program. The GIF is 3 consecutive screenshots of table 03: the drone off, flying, and landed.",
    capture: {
      src: "/assets/img/sim-mesa4-fpv.webp", width: 1200, height: 656,
      alt: "Real screenshot of table 04: first-person free flight, the red drone over a runway in a canyon, with speed, altitude, motor and battery at the bottom.",
      caption: "Table 04 · free flight",
    },
    gif: {
      src: "/assets/img/sim-mesa3-dron.gif", still: "/assets/img/sim-mesa3-dron-still.webp", width: 612, height: 280,
      alt: "GIF of table 03: the drone starts switched off at the bottom left, flies up and ends landed on the right. Buttons: on, propellers, fly, down, forward, back, off.",
      caption: "Table 03 · the drone moves with buttons",
    },
  },
  mesas: {
    cmd: "cat tables.txt",
    title: "What each table practises.",
    lead: "Each table is a tab of the same program, with its own topic.",
    noImage: "no screenshot yet",
    items: [
      { n: "01", name: "Inheritance and people", practice: "Classes and inheritance: weapons (Carma → Cpistola, CEscopeta) and living beings (CSerVivo → CAnimal → person → man / woman), with tables of sample people." },
      { n: "02", name: "Drones with threads", practice: "Cdron and CdronVigilante classes that inherit from PictureBox and move on their own inside an area using threads.",
        image: { src: "/assets/img/sim-mesa2-drones.webp", width: 1200, height: 651, alt: "Real screenshot of table 02: a drone and several white squares inside a dark practice area." } },
      { n: "03", name: "A drone with states", practice: "A drone object with methods: on, propellers, fly, down, forward, back and off. Its state (Off, On the ground, Flying) changes with each button.",
        image: { src: "/assets/img/sim-mesa3-dron.webp", width: 1239, height: 584, alt: "Real screenshot of table 03: the drone flying at the top of the blue area and the text Volando (flying)." } },
      { n: "04", name: "FPV simulator", practice: "A 3D first-person flight simulator, with scenarios, a timer, speed, altitude, motor and battery.",
        image: { src: "/assets/img/sim-mesa4-rescate.webp", width: 1200, height: 649, alt: "Real screenshot of table 04: a rescue mode in a city, the drone in third person with an extraction map and the battery at the bottom." } },
    ],
  },
  scope: {
    cmd: "# note",
    title: "Only the explanation lives here.",
    body: "The full project has many files and is coursework, so it is not uploaded to this site: just this explanation, the screenshots and the GIF.",
  },
};

export default simEn;
