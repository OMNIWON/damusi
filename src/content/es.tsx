// Contenido en español de la página de Vox-e.
// Coherencia 2026: el producto (asistente local, piloto sombra) va primero; la investigación
// ESP32 queda como archivo histórico colapsado al final, con sus fuentes.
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
      { id: "now", label: "Cómo funciona" },
      { id: "demo", label: "Demo" },
      { id: "roadmap", label: "Hoja de ruta" },
      { id: "security", label: "Seguridad" },
      { id: "faq", label: "Preguntas" },
      { id: "archive", label: "Archivo" },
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
    pill: "En desarrollo y validación · piloto en modo sombra",
    crumb: "~/damusi/proyectos/vox-e",
    title: "Vox-e",
    stateLabel: "estado:",
    state: "en proceso",
    cursor: { primary: "demo", secondary: "cómo", photo: "foto", back: "inicio" },
    lede: (
      <>
        Un asistente local y ligero para negocios, primero restaurantes: modelos pequeños que contestarán llamadas y
        WhatsApp, armarán el pedido con un menú cerrado y pasarán a una persona lo dudoso o sensible.
      </>
    ),
    back: "Volver a todos los proyectos",
    ctaPrimary: "Probar el demo de Vox-e",
    ctaSecondary: "Cómo funciona",
    ticket: {
      kicker: "Comanda · estado del piloto",
      rows: [
        { k: "producción interna", v: "v5.1" },
        { k: "v6", v: "en corrección" },
        { k: "voz / oído", v: "apagados por defecto" },
        { k: "canal", v: "simulado (ventana de prueba)" },
        { k: "clientes", v: "0 · precio sin definir" },
        { k: "WhatsApp real", v: "no conectado" },
      ],
      note: "Estado honesto, no marketing: nada aquí es una promesa de venta.",
    },
    transcript: [
      { who: "Cliente", text: "Dos tacos de pollo, por favor." },
      { who: "Vox-e", text: "Dos tacos de pollo. ¿Algo más?", voxe: true },
    ],
  },
  problem: {
    eyebrow: "01 · El problema y la solución",
    title: "El teléfono ocupa en la hora pico. La respuesta, local y con menú cerrado.",
    blocks: [
      {
        h: "Para el restaurante",
        p: [
          "En la hora pico, el teléfono suena cuando todos tienen las manos ocupadas. Las llamadas se quedan sin contestar, o los pedidos se toman con prisa y se entienden mal. Un negocio pequeño no puede pagar un centro de llamadas, y un chatbot genérico que improvisa respuestas es un riesgo, no una ayuda.",
        ],
      },
      {
        h: "La solución: un SLM local con menú cerrado",
        p: [
          "Vox-e corre en una computadora del propio negocio. Al ser local, las conversaciones no salen del negocio y no hay costo por llamada en la nube. Al ser un modelo pequeño y especializado, solo sabe de una cosa: el menú de ese negocio.",
          "Y ese es el seguro: un asistente que solo conoce el menú cerrado no improvisa platos, precios ni promesas. Lo que no está en la lista recibe un amable “no está en nuestro menú”; lo dudoso o sensible va a una persona.",
        ],
      },
    ],
    calloutTitle: "Por eso el pedido se arma así.",
    callout:
      "Vox-e entiende con un menú cerrado, arma el carrito repitiendo el pedido y, en el dinero, es determinista: nunca calcula un total ni un descuento por su cuenta; el personal confirma. La investigación de por qué los modelos grandes no viven en un microcontrolador quedó en el archivo, al final de esta página.",
  },
  now: {
    eyebrow: "02 · Cómo funciona hoy",
    title: "El flujo que ya corre en la ventana de prueba.",
    lead: "Cada paso existe hoy en el canal simulado, o está definido y pendiente de conectar. Lo que no existe aún, se dice.",
    flowTitle: "De la llamada a la comanda",
    flow: [
      { step: "Llamada o WhatsApp", detail: "El cliente pide como siempre: hablando o escribiendo. Hoy, por el canal simulado de la ventana de prueba.", where: "cliente" },
      { step: "Entender", detail: "Un modelo pequeño, local, entiende el pedido con un menú cerrado. Si algo no encaja, no inventa: pregunta o pasa a una persona.", where: "SLM local" },
      { step: "Carrito", detail: "Vox-e arma el pedido y lo confirma repitiéndolo en voz alta o por mensaje.", where: "Vox-e" },
      { step: "Persona", detail: "Si duda, o es algo sensible (quejas, alergias, pagos), pasa a una persona. Siempre disponible.", where: "personal" },
      { step: "Terminal", detail: "El pedido confirmado llega a la terminal de cocina o caja como comanda.", where: "cocina / caja" },
    ],
    anatomyTitle: "Anatomía de Vox-e",
    anatomyLead: "Las piezas del diseño actual. Toca cada nodo para su explicación simple.",
    anatomy: {
      nodes: [
        {
          id: "canal",
          label: "Canal",
          caption: "El oído y la boca, por ahora simulados: la ventana de prueba. La voz y el oído reales vienen apagados por defecto, y el router de voz decide qué va por voz y qué por texto.",
        },
        {
          id: "intencion",
          label: "Intención",
          caption: "Un modelo pequeño (SLM) traduce lo que dijo el cliente a una intención con datos: “dos tacos de pollo”, “quita uno”, “hablar con alguien”.",
        },
        {
          id: "menu",
          label: "Menú cerrado",
          caption: "El formulario del negocio: solo existen los platillos de la lista. Fuera del menú no hay improvisación: se avisa y se muestra la lista.",
        },
        {
          id: "carrito",
          label: "Carrito",
          caption: "Vox-e arma el pedido y lo confirma repitiéndolo, como lo haría el personal. Confirmar antes de avanzar, siempre.",
        },
        {
          id: "dinero",
          label: "Dinero determinista",
          caption: "Nunca un total inventado: los precios los fija el personal y cada confirmación de dinero pasa por reglas fijas, no por el modelo.",
        },
        {
          id: "persona",
          label: "Persona",
          caption: "Duda, queja, alergia, pago o dos malentendidos seguidos: pasa a una persona con el pedido parcial. Nunca se fuerza al bot.",
        },
        {
          id: "terminal",
          label: "Terminal",
          caption: "El pedido confirmado se vuelve una comanda en la terminal de cocina o caja. Ese paso ya existe en la ventana de prueba.",
        },
      ],
      note: "Nodos del diseño actual: lo que ya corre en la ventana de prueba se dice donde corresponde; lo demás está definido y pendiente de conectar.",
    },
    slmTitle: "Un SLM local, explicado simple",
    slm: [
      "Un modelo de lenguaje grande es como una enciclopedia entera: sabe de todo, pero pesa mucho y suele vivir en la nube.",
      "Un SLM (modelo de lenguaje pequeño) es como un cuaderno con un solo tema: aquí, el menú del restaurante. Como sabe poco, cabe en una computadora del propio negocio.",
      "Al ser local, las conversaciones no salen del negocio. Y como su mundo es un menú cerrado, cuando algo no encaja no inventa: pregunta o pasa a una persona.",
    ],
    statusTitle: "Estado real",
    status: [
      { k: "etapa", v: "desarrollo y validación · piloto en modo sombra" },
      { k: "producción interna", v: "v5.1 · la v6 se corrige antes del piloto" },
      { k: "clientes", v: "ninguno todavía" },
      { k: "precio", v: "sin definir" },
      { k: "WhatsApp real", v: "todavía no conectado" },
      { k: "venta automática", v: "no probada aún" },
    ],
    shadowTitle: "Qué significa piloto sombra",
    shadow: [
      "Una persona del negocio atiende como siempre. Vox-e observa el canal de prueba y registra y etiqueta lo que habría hecho: qué entendió, qué habría preguntado, dónde habría pasado a una persona.",
      "Su voz y su oído vienen apagados por defecto: primero se prueban en el canal simulado de la ventana de prueba, nunca con un cliente.",
      "El router de voz decide qué va a voz y qué a texto. Hasta que el negocio no lo apruebe, todo queda en registro y etiquetas.",
    ],
    doorsTitle: "Puertas: nada se abre sin esto",
    doors: [
      { k: "venta automática", v: "sin probar, no hay canal real: primero el supervisor" },
      { k: "dinero", v: "el total y el descuento los confirma el personal, nunca el bot solo" },
      { k: "datos sensibles", v: "quejas, alergias y pagos pasan siempre a una persona" },
      { k: "banco", v: "nunca CLABE ni datos bancarios en conversación: si aparecen, va a una persona por canal verificado" },
      { k: "memoria y rutinas", v: "solo se escriben con autorización expresa del negocio" },
    ],
    archiveNote: "La investigación con ESP32 (micrófono y bocina en el mostrador) es la visión de hardware a futuro: vive en el archivo, al final de esta página.",
  },
  demo: {
    eyebrow: "03 · Ejemplo",
    title: "Vox-e toma un pedido.",
    lead: <>Una llamada simulada a un restaurante <strong>ficticio</strong>: la misma ventana de prueba con la que validamos. Escribe como lo haría un cliente, o usa las sugerencias. Todo corre en tu navegador&nbsp;— no se envía nada a ningún lado.</>,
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
    eyebrow: "04 · Hoja de ruta",
    title: "Del estado actual a un piloto con permiso.",
    lead: "No prometemos fechas. Cada puerta se abre con resultados medidos, no con estimaciones.",
    phases: [
      { state: "Ahora", status: "next", title: "Cerrar v6-piloto-3", body: "La v6 no pasó aún su examen interno sellado: se corrigen el reclamo y la negación antes de pensar en un piloto. La producción interna queda en v5.1 mientras tanto." },
      { state: "Siguiente", title: "Diseño del piloto sombra", body: "Definir con el negocio qué registra y etiqueta Vox-e, qué observa el supervisor y qué nunca hace solo. Sin clientes todavía: primero el diseño." },
      { state: "Después", title: "Supervisor en el circuito", body: "Una persona del negocio revisa lo que Vox-e entendió y etiquetó. Cero respuestas automáticas a clientes mientras el supervisor no dé el visto bueno." },
      { state: "Después", title: "Datos reales etiquetados", body: "Con los registros del canal de prueba se etiquetan pedidos reales, con permiso del negocio, para medir dónde falla el entendimiento. Sin inventar métricas." },
      { state: "Se decide ahí", title: "Decidir WhatsApp, impresora y precio", body: "Con datos del piloto sombra se decide si conectar WhatsApp real, imprimir comandas en cocina y qué precio tendría. Cada puerta, con evidencia." },
    ],
  },
  security: {
    eyebrow: "05 · Seguridad",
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
      "Local primero: las conversaciones se procesan en la computadora del negocio. El plan es que no salgan a ninguna nube para tomar un pedido.",
      "Voz y oído apagados por defecto: el micrófono se enciende cuando el negocio lo decide, y primero en el canal simulado.",
      "Dinero determinista: Vox-e nunca calcula totales, descuentos ni cambios por su cuenta. Nunca pide ni repite CLABE ni datos bancarios: si aparecen en la conversación, pasa a una persona.",
      "Datos sensibles —quejas, alergias, pagos— siempre pasan a una persona, sin que el bot lo intente.",
      "Sin llaves de API ni credenciales en el cliente: cada negocio tendría su credencial propia, revocable. (planeado)",
      "Memoria y rutinas del negocio: solo se escriben con autorización expresa del dueño. (planeado)",
      "Una persona siempre está a una frase de distancia.",
    ],
  },
  faq: {
    eyebrow: "06 · Preguntas",
    title: "Respuestas directas.",
    lead: "Si algo todavía es un plan, lo decimos.",
    items: [
      { q: "¿Vox-e contesta llamadas hoy?", a: "Todavía no. Hoy es desarrollo y validación con piloto sombra: una persona atiende y Vox-e registra y etiqueta por el canal simulado. La producción interna va en la v5.1; la v6 se corrige antes de pensar en un piloto." },
      { q: "¿Qué es el piloto sombra?", a: "Que el bot no atiende a nadie todavía: el personal sigue atendiendo y Vox-e observa, registra y etiqueta lo que habría hecho. Su voz y su oído vienen apagados por defecto." },
      { q: "¿Por qué un menú cerrado?", a: "Porque un asistente que solo conoce el menú del negocio no improvisa platos, precios ni promesas. Lo que no está en la lista recibe un “no está en nuestro menú” y, si hay duda, una persona." },
      { q: "¿Quién calcula el total?", a: "Nunca Vox-e solo. El dinero es determinista: el personal confirma cada total y cada descuento. Y si en la conversación aparecen datos bancarios (CLABE, tarjetas), el caso va a una persona." },
      { q: "¿El demo de esta página envía lo que escribo a algún lado?", a: "No. Es JavaScript local, y la Content Security Policy de la página bloquea toda petición de red desde los scripts. Si recargas la página, desaparece." },
      { q: "¿El restaurante del ejemplo es real?", a: "No. “Restaurante de Ejemplo” y su menú son ficticios y no tienen precios. Un piloto real usará un menú y precios reales capturados por el dueño, y solo con su consentimiento." },
      { q: "¿Qué pasa cuando Vox-e no entiende?", a: "Pregunta una vez. Si sigue sin entender, o el cliente pide hablar con alguien, pasa la llamada al personal con el pedido parcial." },
      { q: "¿Se van a grabar las llamadas?", a: "El plan es que no: el audio se procesa y se descarta. Cualquier grabación, por ejemplo para mejorar la precisión, requeriría aviso claro y consentimiento antes." },
      { q: "¿Y el ESP32?", a: "Es la visión de hardware a futuro: micrófono y bocina en el mostrador. No es la pieza principal de Vox-e hoy. La investigación completa, con sus cifras y fuentes, está en el archivo al final de esta página." },
    ],
  },
  archive: {
    eyebrow: "Archivo · investigación ESP32 (histórico)",
    title: "La ruta de hardware del mostrador, guardada con fuentes.",
    lead: "Esta investigación definió los límites del proyecto: por qué los modelos no caben en un microcontrolador y cómo se dividiría el trabajo. No es la pieza principal de Vox-e hoy; es la visión de hardware a futuro.",
    detailLabel: "Abrir el archivo: investigación ESP32, cifras y fuentes",
    summary: [
      <>Lo que sigue es la investigación de la ruta con ESP32 que originó a Vox-e: el recorrido del audio, la memoria que necesita cada modelo frente a la que tiene el microcontrolador, las capacidades por ubicación con su evidencia y las rutas telefónicas evaluadas. Se conserva tal cual, como referencia histórica y como guía si algún día se construye el mostrador con voz propia.</>,
      <>Si ese día llega, la seguridad del aparato empezaría por Secure Boot y Flash Encryption del ESP32-S3<Cite n={21} />, con credenciales por dispositivo revocables y el audio procesándose y descartándose, nunca grabado sin aviso claro y consentimiento.</>,
    ],
    pipelineTitle: "El recorrido del audio que se investigó",
    pipeline: [
      { name: "Palabra de activación y audio", where: "ESP32-S3" },
      { name: "Envío por Wi‑Fi", where: "ESP32-S3" },
      { name: "Voz a texto", where: "Raspberry Pi" },
      { name: "Intención con menú cerrado", where: "Raspberry Pi" },
      { name: "Respuesta por la bocina", where: "Pi → ESP32" },
    ],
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
    pathsTitle: "Rutas telefónicas que se evaluaron",
    paths: [
      { kicker: "Ruta telefónica A", title: "La línea llega al dispositivo", body: <>Una placa ESP32 con módulo GSM SIM800, como la LilyGO T-Call<Cite n={10} />, puede hacer y recibir llamadas; SIMCom documenta una interfaz de audio PCM para el módulo<Cite n={11} />. Ojo: el SIM800 es un módulo 2G y las redes 2G se están apagando en varios países. Hay que verificar la cobertura local antes de comprar hardware.</> },
      { kicker: "Ruta telefónica B · preferida para un primer piloto", title: "La línea llega al cerebro", recommended: true, body: <>Las llamadas entran por SIP a una central telefónica abierta como Asterisk<Cite n={20} />, o por un proveedor de telefonía que envía el audio de la llamada en vivo por WebSockets<Cite n={19} />. El ESP32 se queda como dispositivo de mostrador: bocina, botón y avisos de pedidos. No hemos evaluado costos de proveedores.</> },
    ],
    sources: {
      title: "Fuentes del archivo",
      note: "Las cifras de esta sección vienen de estos documentos, consultados en diciembre de 2026 (la mayoría están en inglés). Lo que no está cubierto aquí está marcado como estimación o como pendiente de verificar.",
      items: SOURCES.es,
    },
  },
  footer: {
    line1: <><strong>Damusi</strong> · IA aplicada. Vox-e es un proyecto de Damusi en etapa de desarrollo y validación.</>,
    line2: "© 2026 Damusi · Sin cookies. Sin rastreo.",
    credits: <>Estructura adaptada de la <a href="https://github.com/ali-abassi/aster-landing-page-template" rel="noopener noreferrer">plantilla Aster Landing Page</a> (MIT). Hecho con React, Vite y Tailwind CSS. Fuente: Geist Mono (SIL OFL 1.1). Fotos de <a href="https://unsplash.com/license" rel="noopener noreferrer">Unsplash</a> (Licencia de Unsplash); créditos completos en el README del proyecto.</>,
  },
};

export default es;
