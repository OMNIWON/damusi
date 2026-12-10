// Contenido en español (traducido a mano en la V3, migrado tal cual).
import Cite from "@/components/Cite";
import type { Content } from "./types";
import { SOURCES } from "./sources";

const es: Content = {
  lang: "es",
  skip: "Saltar al contenido",
  nav: {
    aria: "Principal",
    brandAria: "Damusi, inicio",
    brandHref: "/es/",
    links: [
      { id: "problem", label: "Problema" },
      { id: "how", label: "Cómo funciona" },
      { id: "architecture", label: "Arquitectura" },
      { id: "demo", label: "Demo" },
      { id: "roadmap", label: "Hoja de ruta" },
      { id: "security", label: "Seguridad" },
      { id: "faq", label: "Preguntas" },
    ],
    contact: "Contacto",
    contactHref: "/es/#contact",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    langAria: "Idioma",
    otherLang: { code: "EN", href: "/vox-e/", aria: "View in English" },
    currentCode: "ES",
  },
  hero: {
    pill: "Etapa de prototipo · investigación con fuentes",
    crumb: "~/damusi/proyectos/vox-e",
    title: "Vox-e",
    stateLabel: "estado:",
    state: "en proceso",
    cursor: { primary: "demo", secondary: "cómo", photo: "foto", back: "inicio" },
    lede: (
      <>
        Un agente de voz que toma pedidos de restaurante con un menú cerrado&nbsp;— y pasa la llamada a una persona en
        cuanto no está seguro. Un ESP32 en el borde y modelos pequeños y especializados en un cerebro cercano.
      </>
    ),
    back: "Volver a todos los proyectos",
    ctaPrimary: "Probar el demo de Vox-e",
    ctaSecondary: "Cómo funciona",
    deviceTag: "Placa ESP32",
    deviceAlt: "Una placa de desarrollo ESP32 sobre papel cuadriculado.",
    pipeline: [
      { name: "Palabra de activación y audio", where: "ESP32-S3" },
      { name: "Envío por Wi‑Fi", where: "ESP32-S3" },
      { name: "Voz a texto", where: "Raspberry Pi" },
      { name: "Intención con menú cerrado", where: "Raspberry Pi" },
      { name: "Respuesta por la bocina", where: "Pi → ESP32" },
    ],
    transcript: [
      { who: "Cliente", text: "Dos tacos de pollo, por favor." },
      { who: "Vox-e", text: "Dos tacos de pollo. ¿Algo más?", voxe: true },
    ],
    marqueeLabel: "Componentes abiertos que estamos evaluando",
    components: ["ESP32-S3", "ESP-SR WakeNet", "ESP-SR MultiNet", "TensorFlow Lite Micro", "microWakeWord", "Vosk", "whisper.cpp", "Piper TTS", "Raspberry Pi 5", "Asterisk"],
  },
  problem: {
    eyebrow: "01 · El problema",
    title: "Dos problemas, dichos con honestidad.",
    blocks: [
      {
        h: "Para el restaurante",
        p: [
          "En la hora pico, el teléfono suena cuando todos tienen las manos ocupadas. Las llamadas se quedan sin contestar, o los pedidos se toman con prisa y se entienden mal. Un negocio pequeño no puede pagar un centro de llamadas, y un chatbot genérico que improvisa respuestas es un riesgo, no una ayuda.",
        ],
      },
      {
        h: "Para la ingeniería",
        p: [
          <>
            Un modelo de lenguaje completo no cabe en un microcontrolador. El ESP32 tiene 520&nbsp;KB de SRAM interna<Cite n={1} />;
            el ESP32-S3 tiene 512&nbsp;KB<Cite n={2} />. Incluso un modelo <em>pequeño</em> de voz a texto, como whisper.cpp
            &ldquo;tiny&rdquo;, necesita unos 273&nbsp;MB de memoria<Cite n={12} />&nbsp;— unas 500 veces más.
          </>,
          <>
            Los modelos de uso general, como Claude, corren en la nube del proveedor y se usan a través de una API por HTTPS
            <Cite n={18} />. No corren dentro de un ESP32, y Vox-e no finge que lo hacen.
          </>,
        ],
      },
    ],
    calloutTitle: "Por eso dividimos el trabajo.",
    callout:
      "El microcontrolador hace lo que sabe hacer bien: escuchar la palabra de activación, capturar audio limpio, reproducir la respuesta y mover datos por Wi‑Fi. La comprensión ocurre en una Raspberry Pi o un servidor cercano, con modelos pequeños y especializados. Un LLM en la nube es opcional — nunca es necesario para tomar un pedido.",
    chart: {
      title: "Memoria necesaria vs. memoria disponible",
      sub: "Escala logarítmica · cifras de las fuentes citadas",
      rows: [
        { label: <>Modelo &ldquo;micro_speech&rdquo; de TFLM<Cite n={6} /></>, value: "< 20 kB", cls: "m-micro" },
        { label: <>SRAM interna del ESP32<Cite n={1} /></>, value: "520 KB", cls: "m-esp", kind: "limit" },
        { label: <>whisper.cpp tiny, en ejecución<Cite n={12} /></>, value: "~273 MB", cls: "m-tiny" },
        { label: <>Modelo pequeño de Vosk, en ejecución<Cite n={13} /></>, value: "~300 MB", cls: "m-vosk" },
        { label: <>whisper.cpp base, en ejecución<Cite n={12} /></>, value: "~388 MB", cls: "m-base" },
        { label: <>Raspberry Pi 5, opción con más RAM<Cite n={17} /></>, value: "16 GB", cls: "m-pi", kind: "host" },
      ],
      note: "Todo lo que queda a la derecha de la línea blanca del ESP32 no cabe en el microcontrolador. Los LLM de uso general son aún más grandes (normalmente gigabytes; depende del modelo — es una estimación, no lo medimos aquí).",
    },
  },
  how: {
    eyebrow: "02 · Cómo funciona Vox-e",
    title: "Seis pasos. Cada uno donde le corresponde.",
    lead: "Cada paso dice en qué hardware corre y qué componente real y abierto pensamos evaluar para él.",
    steps: [
      {
        title: "Escuchar", where: "En el dispositivo · ESP32-S3", visual: "wave",
        body: <>Una palabra de activación o un botón. WakeNet corre en el ESP32 y el ESP32-S3 y admite hasta cinco palabras de activación<Cite n={4} />; microWakeWord crea palabras propias para TensorFlow Lite Micro<Cite n={7} />, ya integradas en ESPHome<Cite n={8} />. La cancelación de eco y la detección de voz vienen de ESP-SR<Cite n={3} />.</>,
      },
      {
        title: "Enviar", where: "ESP32-S3 → red local", visual: "wifi",
        body: <>El audio comprimido viaja por Wi&#8209;Fi hasta el cerebro. El proyecto abierto XiaoZhi ESP32 usa la misma división: activación sin internet en el chip, audio Opus por WebSocket o MQTT&nbsp;+&nbsp;UDP, y los modelos pesados en otro lado<Cite n={9} />.</>,
      },
      {
        title: "Transcribir", where: "Cerebro · Raspberry Pi 5 o servidor", visual: "text", sample: ['"dos tacos de', '  pollo, porfa"'],
        body: <>Los modelos pequeños de Vosk pesan unos 50&nbsp;MB y necesitan unos 300&nbsp;MB al ejecutarse, y hay uno en español<Cite n={13} />; whisper.cpp &ldquo;tiny&rdquo; y &ldquo;base&rdquo; son alternativas<Cite n={12} />. La precisión en una cocina ruidosa todavía falta medirla.</>,
      },
      {
        title: "Entender", where: "Cerebro · modelo pequeño especializado", visual: "intent",
        body: <>Un clasificador de intención y un extractor de datos relacionan la frase con el menú. Snips demostró que la comprensión del lenguaje privada y en el dispositivo es práctica<Cite n={16} />; DistilBERT es 40% más pequeño que BERT y conserva el 97% de su comprensión del lenguaje<Cite n={15} />. No hace falta un LLM general.</>,
      },
      {
        title: "Responder", where: "Cerebro → bocina del ESP32", visual: "speaker",
        body: <>La respuesta se dice en voz alta con Piper, un motor local y rápido de texto a voz con redes neuronales<Cite n={14} />, y el pedido confirmado se vuelve una comanda después de repetírselo al cliente.</>,
      },
      {
        title: "Pasar a una persona", where: "Siempre disponible", visual: "handoff",
        body: "Dos malentendidos seguidos, una petición para hablar con alguien o un pedido fuera de lo normal, y la llamada pasa al personal con el pedido parcial. Sin adivinar.",
      },
    ],
  },
  arch: {
    eyebrow: "03 · Arquitectura",
    title: "Qué cabe dónde.",
    lead: "Tres niveles. Solo el primero es un microcontrolador. El tercero es opcional y viene apagado.",
    photoAlt: "Una computadora de placa única Raspberry Pi sobre una mesa oscura.",
    photoCaption: "El cerebro: una computadora tipo Raspberry Pi",
    tiers: [
      { kicker: "Nivel 1 · Dispositivo", title: "Dispositivo ESP32-S3", items: ["Micrófono y bocina (I²S)", "Palabra de activación, cancelación de eco, detección de voz", "Envío de audio por Wi‑Fi", "Botón y luz de estado", "Opcional: módulo GSM para línea telefónica"] },
      { kicker: "Nivel 2 · Cerebro", title: "Raspberry Pi 5 o servidor pequeño", kind: "brain", items: ["Voz a texto", "Clasificador de intención y extractor de datos", "Máquina de estados del pedido y menú cerrado", "Texto a voz", "Comanda para cocina y paso a una persona"] },
      { kicker: "Nivel 3 · Nube opcional", title: "Servicios externos", kind: "cloud", items: ["API de LLM (p. ej. Claude) para texto libre de respaldo", "Proveedor de telefonía o troncal SIP", "Nunca necesaria para tomar un pedido"] },
    ],
    links: ["Wi‑Fi · TLS", "HTTPS · opcional"],
    table: {
      caption: "Capacidad por ubicación, con evidencia",
      head: ["Capacidad", "Corre en", "¿Cabe en el ESP32?", "Evidencia"],
      rows: [
        { cap: "Detección de palabra de activación", where: "ESP32 / ESP32-S3", fit: "yes", fitLabel: "Sí", evidence: <>WakeNet<Cite n={4} />, microWakeWord<Cite n={7} /></> },
        { cap: "Detección mínima de palabras clave", where: "Familia ESP32", fit: "yes", fitLabel: "Sí", evidence: <>micro_speech, modelo de &lt;&nbsp;20&nbsp;kB, 2 palabras<Cite n={6} /></> },
        { cap: "Comandos de voz fijos", where: "ESP32-S3", fit: "partial", fitLabel: "Con límites", evidence: <>MultiNet: hasta 200 comandos según la documentación<Cite n={5} />, 300 según el repositorio<Cite n={3} />. Falta verificarlo en hardware.</> },
        { cap: "Cancelación de eco, detección de voz", where: "ESP32-S3", fit: "yes", fitLabel: "Sí", evidence: <>Front-end de audio de ESP-SR<Cite n={3} /></> },
        { cap: "Audio por Wi‑Fi", where: "ESP32-S3", fit: "yes", fitLabel: "Sí", evidence: <>XiaoZhi ESP32<Cite n={9} /></> },
        { cap: "Línea telefónica (GSM)", where: "ESP32 + módulo SIM800", fit: "partial", fitLabel: "Necesita módulo", evidence: <>LilyGO T-Call<Cite n={10} />, nota PCM de SIMCom<Cite n={11} /></> },
        { cap: "Voz a texto abierto", where: "Raspberry Pi / servidor", fit: "no", fitLabel: "No", evidence: <>~273&ndash;388&nbsp;MB<Cite n={12} />, ~300&nbsp;MB<Cite n={13} /></> },
        { cap: "Clasificación de intención", where: "Raspberry Pi / servidor", fit: "partial", fitLabel: "Versiones mínimas, sin verificar", evidence: <>Snips<Cite n={16} />, DistilBERT<Cite n={15} /></> },
        { cap: "Texto a voz", where: "Raspberry Pi / servidor", fit: "no", fitLabel: "No", evidence: <>Piper<Cite n={14} /></> },
        { cap: "LLM general (Claude)", where: "Nube del proveedor, por API", fit: "no", fitLabel: "No", evidence: <>API de Claude<Cite n={18} /></> },
      ],
    },
    paths: [
      { kicker: "Ruta telefónica A", title: "La línea llega al dispositivo", body: <>Una placa ESP32 con módulo GSM SIM800, como la LilyGO T-Call<Cite n={10} />, puede hacer y recibir llamadas; SIMCom documenta una interfaz de audio PCM para el módulo<Cite n={11} />. Ojo: el SIM800 es un módulo 2G y las redes 2G se están apagando en varios países. Hay que verificar la cobertura local antes de comprar hardware.</> },
      { kicker: "Ruta telefónica B · preferida para un primer piloto", title: "La línea llega al cerebro", recommended: true, body: <>Las llamadas entran por SIP a una central telefónica abierta como Asterisk<Cite n={20} />, o por un proveedor de telefonía que envía el audio de la llamada en vivo por WebSockets<Cite n={19} />. El ESP32 se queda como dispositivo de mostrador: bocina, botón y avisos de pedidos. No hemos evaluado costos de proveedores.</> },
    ],
  },
  demo: {
    eyebrow: "04 · Ejemplo",
    title: "Vox-e toma un pedido.",
    lead: <>Una llamada simulada a un restaurante <strong>ficticio</strong>. Escribe como lo haría un cliente, o usa las sugerencias. Todo corre en tu navegador&nbsp;— no se envía nada a ningún lado.</>,
    photoAlt: "Bancos de madera vacíos frente a la barra de un restaurante, sin personas.",
    photoCaption: "Foto de banco de imágenes · no es el restaurante del ejemplo",
    name: "Restaurante de Ejemplo",
    fictional: "ficticio",
    restart: "Reiniciar llamada",
    transcriptAria: "Transcripción de la llamada",
    noscript: "El demo interactivo necesita JavaScript.",
    suggestionsAria: "Frases sugeridas",
    suggestions: ["Dos tacos de pollo, por favor", "Agrégame una horchata", "¿Cuánto es?", "¿Tienen sushi?", "Quita un taco", "Es todo", "¿Me comunica con una persona?"],
    inputLabel: "Lo que dice el cliente",
    placeholder: "Escribe como si fueras el cliente…",
    send: "Enviar",
    disclaimer: "Demo simulado · solo JavaScript local · sin audio, sin peticiones de red.",
    sideAria: "Detalles del pedido",
    menuTitle: "Menú cerrado",
    menuNote: "Los precios los fija y confirma el personal del restaurante. Este demo nunca da ni inventa precios.",
    ticketTitle: "Comanda",
    traceTitle: "Cómo decidió Vox-e",
    rules: [
      { h: "Menú cerrado", p: "Solo se puede pedir lo que está en la lista. Lo demás recibe un amable “no está en nuestro menú” y la lista de opciones." },
      { h: "Sin precios inventados", p: "Vox-e nunca dice un precio que no le hayan dado. El personal confirma el total antes de hacer el pedido." },
      { h: "Una persona cuando hay duda", p: "Dos malentendidos seguidos, o si el cliente pide hablar con alguien, y la llamada pasa al personal con el pedido parcial." },
    ],
  },
  roadmap: {
    eyebrow: "05 · Hoja de ruta",
    title: "De la investigación a un mostrador real.",
    lead: "No prometemos fechas. Cada fase termina con resultados medidos, no con estimaciones.",
    phases: [
      { state: "Hecho", status: "done", title: "Fase 0 · Investigación y concepto", body: "Límites del hardware, modelos candidatos y arquitectura documentados con fuentes. Demo interactivo del concepto y este sitio." },
      { state: "Siguiente", status: "next", title: "Fase 1 · Prototipo de banco", body: "Placa ESP32-S3 con micrófono y bocina, palabra de activación en el dispositivo, audio enviado a una Raspberry Pi con voz a texto y texto a voz. Medir latencia y precisión." },
      { state: "Planeado", title: "Fase 2 · Motor de pedidos", body: "Modelo de intención con menú cerrado, datos de cantidad y platillo, confirmación repitiendo el pedido, paso a una persona y pantalla de comandas." },
      { state: "Planeado", title: "Fase 3 · Telefonía", body: "Conectar llamadas reales por SIP. Evaluar la ruta GSM en el dispositivo según la cobertura local." },
      { state: "Planeado", title: "Fase 4 · Piloto", body: "Un restaurante, con el consentimiento de su dueño, su menú y precios reales capturados por el dueño, y el personal siempre al tanto." },
    ],
  },
  security: {
    eyebrow: "06 · Seguridad",
    title: "Privado por defecto. Sin atajos.",
    siteTitle: "Este sitio",
    site: [
      "Solo archivos estáticos. Sin cookies, analítica, rastreadores, CDN ni scripts de terceros; las fuentes y las imágenes están alojadas aquí mismo.",
      <>Una Content Security Policy estricta<Cite n={22} /> bloquea toda petición de red desde los scripts (<code>connect-src 'none'</code>), así que el demo no puede enviar datos ni por error.</>,
      "Solo HTTPS, forzado por el hosting, con HSTS.",
      "El formulario de contacto es un demo visual y no envía nada.",
    ],
    headersAria: "Encabezados HTTP de seguridad que pone el hosting",
    voxeTitle: "Vox-e, por diseño",
    planned: "(planeado)",
    voxe: [
      "Comunicación cifrada entre el dispositivo y el cerebro.",
      <>Secure Boot y Flash Encryption en el ESP32-S3<Cite n={21} />.</>,
      "Sin llaves de API en el firmware: cada dispositivo tiene su propia credencial, que se puede revocar.",
      "El audio se procesa y se descarta. No se graba nada sin aviso claro y consentimiento.",
      "Primero lo local: se puede tomar un pedido sin ningún servicio en la nube.",
      "Una persona siempre está a una frase de distancia.",
    ],
  },
  faq: {
    eyebrow: "07 · Preguntas",
    title: "Respuestas directas.",
    lead: "Si algo todavía es un plan, lo decimos.",
    items: [
      { q: "¿Claude, o algún modelo de lenguaje grande, corre en el ESP32?", a: <>No. El ESP32 tiene 520&nbsp;KB de SRAM<Cite n={1} />. Los modelos grandes corren en la nube del proveedor a través de una API<Cite n={18} />. En Vox-e, el microcontrolador se encarga del audio y la palabra de activación; la comprensión ocurre en una Raspberry Pi o un servidor.</> },
      { q: "¿Vox-e necesita internet para tomar un pedido?", a: "Está diseñado para no necesitarlo. La voz a texto, la intención y el texto a voz están planeados para correr en una Raspberry Pi local. Un LLM en la nube es opcional y viene apagado." },
      { q: "¿El demo de esta página envía lo que escribo a algún lado?", a: "No. Es JavaScript local, y la Content Security Policy de la página bloquea toda petición de red desde los scripts. Si recargas la página, desaparece." },
      { q: "¿El restaurante del ejemplo es real?", a: "No. “Restaurante de Ejemplo” y su menú son ficticios y no tienen precios. Un piloto real usará un menú y precios reales capturados por el dueño, y solo con su consentimiento." },
      { q: "¿Qué pasa cuando Vox-e no entiende?", a: "Pregunta una vez. Si sigue sin entender, o el cliente pide hablar con alguien, pasa la llamada al personal con el pedido parcial." },
      { q: "¿Se van a grabar las llamadas?", a: "El plan es que no: el audio se procesa y se descarta. Cualquier grabación, por ejemplo para mejorar la precisión, requeriría aviso claro y consentimiento antes." },
      { q: "¿Puedo probarlo con una llamada real?", a: "Todavía no. Vox-e está en etapa de investigación y prototipo. La hoja de ruta de arriba dice lo que sigue." },
    ],
  },
  sources: {
    title: "Fuentes",
    note: "Las cifras de esta página vienen de estos documentos, consultados en diciembre de 2026 (la mayoría están en inglés). Lo que no está cubierto aquí está marcado como estimación o como pendiente de verificar.",
    items: SOURCES.es,
  },
  footer: {
    line1: <><strong>Damusi</strong> · IA aplicada. Vox-e es un proyecto de Damusi en etapa de prototipo.</>,
    line2: "© 2026 Damusi · Sin cookies. Sin rastreo.",
    credits: <>Estructura adaptada de la <a href="https://github.com/ali-abassi/aster-landing-page-template" rel="noopener noreferrer">plantilla Aster Landing Page</a> (MIT). Hecho con React, Vite y Tailwind CSS. Fuente: Geist Mono (SIL OFL 1.1). Fotos de <a href="https://unsplash.com/license" rel="noopener noreferrer">Unsplash</a> (Licencia de Unsplash); créditos completos en el README del proyecto.</>,
  },
};

export default es;
