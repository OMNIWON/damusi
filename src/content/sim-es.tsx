// Contenido de la página del SIMULADOR DE DRONES (POO26B), en español.
// Solo explicación, capturas reales y un GIF corto. El código del proyecto NO se publica aquí.
// Datos tomados de: POO26B_MCDA-.csproj (C#, WinForms, net10.0-windows) y capturas que ya existían en la compu.
import type { SimContent } from "./types";
import homeEs from "./home-es";

const simEs: SimContent = {
  lang: "es",
  skip: "Saltar al contenido",
  nav: {
    aria: "Principal",
    brandAria: "Damusi, inicio",
    brandHref: "/es/",
    links: [
      { id: "capturas", label: "Capturas" },
      { id: "mesas", label: "Las 4 mesas" },
      { href: "/es/#projects", label: "Proyectos" },
    ],
    contact: "Contacto",
    contactHref: "/es/#contact",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    langAria: "Idioma",
    otherLang: { code: "EN", href: "/simulador/", aria: "View in English" },
    currentCode: "ES",
  },
  footer: homeEs.footer,
  hero: {
    back: "Volver a todos los proyectos",
    crumb: "~/damusi/proyectos/simulador",
    title: "Simulador de drones",
    stateLabel: "estado:",
    state: "terminado",
    lede: [
      "Un simulador de drones para la clase de Programación Orientada a Objetos.",
      "En WinForms armamos un entorno con 4 mesas de práctica, y en cada mesa practicamos un tema con código junto con el profesor.",
    ],
    meta: [
      { k: "materia", v: "POO26B" },
      { k: "profesor", v: "César Froylán Andrade Cervantes" },
      { k: "stack", v: "C# · WinForms · .NET 10 · Visual Studio 2026" },
    ],
    ctaPrimary: "ver las 4 mesas",
    ctaSecondary: "ver capturas",
    cursor: { primary: "mesas", secondary: "capturas", photo: "captura", back: "inicio" },
  },
  media: {
    cmd: "ls capturas/",
    title: "Así se ve corriendo.",
    lead: "Capturas reales del programa. El GIF son 3 capturas seguidas de la Mesa 03: el dron apagado, volando y aterrizado.",
    capture: {
      src: "/assets/img/sim-mesa4-fpv.webp", width: 1200, height: 656,
      alt: "Captura real de la Mesa 04: vuelo libre en primera persona, el dron rojo sobre una pista en un cañón, con velocidad, altitud, motor y batería abajo.",
      caption: "Mesa 04 · vuelo libre",
    },
    gif: {
      src: "/assets/img/sim-mesa3-dron.gif", still: "/assets/img/sim-mesa3-dron-still.webp", width: 612, height: 280,
      alt: "GIF de la Mesa 03: el dron empieza apagado abajo a la izquierda, sube volando y termina aterrizado a la derecha. Botones Encender, Hélices, Volar, Bajar, Adelante, Atrás y Apagar.",
      caption: "Mesa 03 · el dron se mueve con botones",
    },
  },
  mesas: {
    cmd: "cat mesas.txt",
    title: "Qué se practica en cada mesa.",
    lead: "Cada mesa es una pestaña del mismo programa, con su propio tema.",
    noImage: "sin captura aún",
    items: [
      { n: "01", name: "Herencia y personas", practice: "Clases y herencia: armas (Carma → Cpistola, CEscopeta) y seres vivos (CSerVivo → CAnimal → persona → hombre / mujer), con tablas de personas de prueba." },
      { n: "02", name: "Drones con hilos", practice: "Clases Cdron y CdronVigilante que heredan de PictureBox y se mueven solas dentro de un área usando hilos.",
        image: { src: "/assets/img/sim-mesa2-drones.webp", width: 1200, height: 651, alt: "Captura real de la Mesa 02: un dron y varios cuadros blancos dentro de un área de práctica oscura." } },
      { n: "03", name: "Un dron con estados", practice: "Un objeto dron con métodos: encender, hélices, volar, bajar, adelante, atrás y apagar. El estado (Apagado, En tierra, Volando) cambia con cada botón.",
        image: { src: "/assets/img/sim-mesa3-dron.webp", width: 1239, height: 584, alt: "Captura real de la Mesa 03: el dron volando en la parte de arriba del área azul y el texto Volando." } },
      { n: "04", name: "Simulador FPV", practice: "Un simulador 3D de vuelo en primera persona, con escenarios, cronómetro, velocidad, altitud, motor y batería.",
        image: { src: "/assets/img/sim-mesa4-rescate.webp", width: 1200, height: 649, alt: "Captura real de la Mesa 04: modo de rescate en una ciudad, el dron en tercera persona con un mapa de extracción y la batería abajo." } },
    ],
  },
  scope: {
    cmd: "# nota",
    title: "Aquí solo va la explicación.",
    body: "El proyecto completo tiene muchos archivos y es un trabajo de clase, así que no se sube a esta página: solo esta explicación, las capturas y el GIF.",
  },
};

export default simEs;
