/* Damusi V3 — script.js
   Local, dependency-free. Makes NO network requests (the CSP also sets connect-src 'none').
   - Scroll progress + hero parallax and one-open FAQ are adapted from the Aster Landing Page
     Template (MIT, (c) 2026 Ali Abassi — see assets/licenses/aster-MIT.txt).
   - Cursor, spotlight, marquee, beams: original code written for Damusi. Ideas only from
     React Bits (Target Cursor), Magic UI (Smooth Cursor, Marquee, Animated Beam) and Aceternity
     (Spotlight); no code was copied from those libraries.
   - The Vox-e demo is a rule-based stand-in for the real intent model; it runs only in this browser. */

(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js"); // reveal styles only apply when JS can undo them

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  var LANG = (root.getAttribute("lang") || "en").slice(0, 2) === "es" ? "es" : "en";

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  ready(function () {
    initScroll();
    initNav();
    initReveal();
    initPipeline();
    initFaq();
    initSpotlight();
    initCursor();
    initDemo();
    initContact();
  });

  var clamp = function (v, min, max) { return Math.min(max, Math.max(min, v)); };

  /* ---------- Scroll: header state, progress bar, hero parallax (Aster pattern) ---------- */
  function initScroll() {
    var header = document.querySelector("[data-header]");
    var progress = document.querySelector(".page-progress span");
    var ticking = false;
    function render() {
      var y = window.scrollY;
      var range = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var heroP = reduceMotion.matches ? 0 : clamp(y / Math.min(760, window.innerHeight * 0.9), 0, 1);
      root.style.setProperty("--hero-progress", heroP.toFixed(4));
      if (progress) progress.style.transform = "scaleX(" + clamp(y / range, 0, 1).toFixed(4) + ")";
      if (header) header.classList.toggle("is-scrolled", y > 24);
      ticking = false;
    }
    function request() { if (!ticking) { ticking = true; window.requestAnimationFrame(render); } }
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request, { passive: true });
    render();
  }

  /* ---------- Navigation ---------- */
  function initNav() {
    var toggle = document.querySelector("[data-nav-toggle]");
    var shell = document.querySelector(".nav-shell");
    var list = document.querySelector("[data-nav-list]");
    var indicator = document.querySelector("[data-nav-indicator]");
    if (!toggle || !shell || !list) return;
    var labels = LANG === "es" ? ["Abrir menú", "Cerrar menú"] : ["Open menu", "Close menu"];

    function setOpen(open) {
      shell.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? labels[1] : labels[0]);
    }
    toggle.addEventListener("click", function () { setOpen(toggle.getAttribute("aria-expanded") !== "true"); });
    list.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { setOpen(false); toggle.focus(); }
    });
    document.addEventListener("click", function (e) { if (!shell.contains(e.target)) setOpen(false); });

    var links = Array.prototype.slice.call(list.querySelectorAll("a[href^='#']"));
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var sections = Object.keys(byId).map(function (id) { return document.getElementById(id); }).filter(Boolean);
    if (!("IntersectionObserver" in window) || !sections.length) return;

    var current = null;
    function move(link) {
      if (!indicator) return;
      if (!link || link.offsetParent === null) { indicator.classList.remove("is-visible"); return; }
      var listBox = list.getBoundingClientRect();
      var box = link.getBoundingClientRect();
      var first = !indicator.classList.contains("is-visible");
      if (first) indicator.style.transition = "opacity 240ms ease";
      indicator.style.width = box.width + "px";
      indicator.style.transform = "translate(" + (box.left - listBox.left) + "px, -50%)";
      indicator.classList.add("is-visible");
      if (first) { void indicator.offsetWidth; requestAnimationFrame(function () { indicator.style.transition = ""; }); }
    }
    function setCurrent(id) {
      if (current === id) return;
      current = id;
      links.forEach(function (a) { a.removeAttribute("aria-current"); });
      var link = id ? byId[id] : null;
      if (link) link.setAttribute("aria-current", "true");
      move(link);
    }
    var visible = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { visible[en.target.id] = en.isIntersecting ? en.intersectionRatio : 0; });
      var best = null, bestR = 0;
      sections.forEach(function (s) { var r = visible[s.id] || 0; if (r > bestR) { bestR = r; best = s.id; } });
      setCurrent(bestR > 0 ? best : null);
    }, { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.01, 0.25, 0.5, 1] });
    sections.forEach(function (s) { io.observe(s); });
    window.addEventListener("resize", function () { move(current ? byId[current] : null); });
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    if (!("IntersectionObserver" in window) || reduceMotion.matches) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var groups = new Map();
    items.forEach(function (el) {
      var p = el.parentElement, i = groups.get(p) || 0;
      el.style.setProperty("--delay", Math.min(i * 70, 280) + "ms");
      groups.set(p, i + 1);
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Hero pipeline animation ---------- */
  function initPipeline() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-pipeline]"), function (rootEl) {
      var steps = Array.prototype.slice.call(rootEl.children);
      if (reduceMotion.matches) { steps.forEach(function (s) { s.classList.add("is-done"); }); return; }
      var i = 0, timer = null;
      function tick() {
        steps.forEach(function (s, idx) { s.classList.toggle("is-active", idx === i); s.classList.toggle("is-done", idx < i); });
        i = (i + 1) % (steps.length + 1);
      }
      function start() { if (!timer) { tick(); timer = setInterval(tick, 1300); } }
      function stop() { clearInterval(timer); timer = null; }
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (en) { (en[0].isIntersecting && !document.hidden) ? start() : stop(); }).observe(rootEl);
      } else { start(); }
      document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); });
    });
  }

  /* ---------- FAQ: one open at a time (Aster pattern) ---------- */
  function initFaq() {
    var all = document.querySelectorAll(".faq details");
    Array.prototype.forEach.call(all, function (item) {
      item.addEventListener("toggle", function () {
        if (!item.open) return;
        Array.prototype.forEach.call(all, function (other) { if (other !== item) other.open = false; });
      });
    });
  }

  /* ---------- Spotlight: glow follows the pointer inside cards ---------- */
  function initSpotlight() {
    if (!finePointer.matches || reduceMotion.matches) return;
    document.addEventListener("pointermove", function (e) {
      var card = e.target.closest && e.target.closest(".spot");
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    }, { passive: true });
  }

  /* ---------- Cursor: smooth ring + target corners + purple glow.
     Desktop only (fine pointer), off with reduced motion. The native cursor is never hidden. ---------- */
  function initCursor() {
    var ring = document.querySelector("[data-cursor-ring]");
    var glow = document.querySelector("[data-cursor-glow]");
    if (!ring || !glow) return;
    if (!finePointer.matches || reduceMotion.matches) return;

    var TARGETS = "a, button, summary, input, textarea, [role='button'], .suggestion";
    var mouse = { x: -100, y: -100 }, pos = { x: -100, y: -100 }, gpos = { x: -100, y: -100 };
    var size = { w: 36, h: 36 }, target = null, running = false, visible = false;

    function frame() {
      var tx = mouse.x, ty = mouse.y, tw = 36, th = 36;
      if (target && document.contains(target)) {
        var r = target.getBoundingClientRect();
        tx = r.left + r.width / 2; ty = r.top + r.height / 2; tw = r.width + 12; th = r.height + 12;
      }
      pos.x += (tx - pos.x) * 0.22; pos.y += (ty - pos.y) * 0.22;
      size.w += (tw - size.w) * 0.22; size.h += (th - size.h) * 0.22;
      gpos.x += (mouse.x - gpos.x) * 0.08; gpos.y += (mouse.y - gpos.y) * 0.08;
      ring.style.width = size.w.toFixed(1) + "px";
      ring.style.height = size.h.toFixed(1) + "px";
      ring.style.transform = "translate3d(" + (pos.x - size.w / 2).toFixed(1) + "px," + (pos.y - size.h / 2).toFixed(1) + "px,0)";
      glow.style.transform = "translate3d(" + (gpos.x - 120).toFixed(1) + "px," + (gpos.y - 120).toFixed(1) + "px,0)";
      requestAnimationFrame(frame);
    }
    document.addEventListener("pointermove", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      mouse.x = e.clientX; mouse.y = e.clientY;
      if (!visible) { pos.x = gpos.x = mouse.x; pos.y = gpos.y = mouse.y; root.classList.add("has-cursor"); visible = true; }
      if (!running) { running = true; requestAnimationFrame(frame); }
    }, { passive: true });
    document.addEventListener("pointerover", function (e) {
      var t = e.target.closest && e.target.closest(TARGETS);
      target = t || null;
      ring.classList.toggle("is-target", !!t);
    });
    document.addEventListener("pointerleave", function () { root.classList.remove("has-cursor"); visible = false; });
    document.documentElement.addEventListener("mouseleave", function () { root.classList.remove("has-cursor"); visible = false; });
    reduceMotion.addEventListener && reduceMotion.addEventListener("change", function () { if (reduceMotion.matches) root.classList.remove("has-cursor"); });
  }

  /* ---------- Toasts ---------- */
  function toast(title, body) {
    var host = document.querySelector("[data-toaster]");
    if (!host) return;
    var el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    var t = document.createElement("strong"); t.textContent = title;
    var b = document.createElement("span"); b.textContent = body;
    el.appendChild(t); el.appendChild(b); host.appendChild(el);
    setTimeout(function () {
      el.classList.add("is-leaving");
      el.addEventListener("animationend", function () { el.remove(); }, { once: true });
      setTimeout(function () { el.remove(); }, 400);
    }, 4600);
  }

  /* ---------- Contact form (visual only) ---------- */
  function initContact() {
    var form = document.querySelector("[data-contact]");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      form.reset();
      if (LANG === "es") toast("Demo — no se envió ningún dato.", "Este formulario es solo visual. Escríbenos a hello@dialonso.codes.");
      else toast("Demo — no data was sent.", "This form is visual only. Please write to hello@dialonso.codes.");
    });
  }

  /* ================================================================
     Vox-e demo — fictional restaurant, closed menu, no prices.
     ================================================================ */
  var MAX_QTY = 20;     // larger orders go to a person
  var MAX_MISSES = 2;   // consecutive misunderstandings before handoff

  var L10N = {
    en: {
      menu: [
        { id: "chicken_taco", one: "chicken taco", many: "chicken tacos", aliases: ["chicken tacos", "chicken taco", "tacos", "taco"] },
        { id: "quesadilla", one: "bean and cheese quesadilla", many: "bean and cheese quesadillas", aliases: ["bean and cheese quesadillas", "bean and cheese quesadilla", "cheese quesadillas", "cheese quesadilla", "quesadillas", "quesadilla"] },
        { id: "veggie_bowl", one: "veggie rice bowl", many: "veggie rice bowls", aliases: ["veggie rice bowls", "veggie rice bowl", "vegetarian bowls", "vegetarian bowl", "veggie bowls", "veggie bowl", "rice bowls", "rice bowl", "bowls", "bowl"] },
        { id: "beans", one: "side of beans", many: "sides of beans", aliases: ["sides of beans", "side of beans", "beans"] },
        { id: "horchata", one: "horchata", many: "horchatas", aliases: ["horchatas", "horchata"] },
        { id: "lemonade", one: "lemonade", many: "lemonades", aliases: ["lemonades", "lemonade"] },
        { id: "water", one: "bottled water", many: "bottled waters", aliases: ["bottled waters", "bottled water", "waters", "water"] }
      ],
      offMenu: ["sushi", "pizza", "pizzas", "burger", "burgers", "hamburger", "hamburgers", "fries", "steak", "fish", "shrimp", "beer", "beers", "wine",
        "coffee", "pasta", "salad", "salads", "hot dog", "hot dogs", "wings", "soda", "coke", "burrito", "burritos", "nachos", "enchilada", "enchiladas",
        "ramen", "sandwich", "sandwiches", "dessert", "cake", "ice cream", "beef", "pork"],
      numbers: { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, couple: 2, dozen: 12 },
      articles: ["a", "an"],
      stopWords: ["and", "plus", "with"],
      and: " and ",
      re: {
        human: /\b(human|person|someone|somebody|staff|manager|employee|operator|waiter|cashier|real person|talk to|speak to|speak with|talk with)\b/,
        cancelAll: /\b(cancel (the |my )?order|start over|forget (it|everything)|clear (the |my )?order)\b/,
        price: /\b(price|prices|cost|costs|how much|total|charge|pay|expensive|cheap)\b/,
        menu: /\b(menu|what do you have|what have you got|what can i (get|order)|options|whats available|what is available)\b/,
        doYouHave: /\b(do you (have|sell|serve)|is there|are there|you got)\b/,
        remove: /\b(remove|take off|take away|delete|no more|minus|drop|cancel)\b/,
        done: /\b(thats all|that is all|thats it|that is it|nothing else|im done|i am done|done|finish|no thanks|no thank you|thatll be all|that will be all)\b/,
        yes: /\b(yes|yeah|yep|yup|correct|right|confirm|sure|ok|okay|sounds good|please do|go ahead)\b/,
        no: /\b(no|nope|not quite|wrong|change|wait)\b/,
        greet: /\b(hi|hello|hey|good (morning|afternoon|evening))\b/,
        orderVerb: /\b(want|like|get|have|order|give me|bring|add|need|take)\b/
      },
      t: {
        hello: "Hello, thanks for calling Example Restaurant. This is Vox-e, an automated assistant. What would you like to order?",
        got: function (x) { return "Got it: " + x + ". Anything else?"; },
        price: "I can't quote prices on this call. A member of staff confirms the total before your order is placed. What else can I get you?",
        cancel: "Okay, I've cleared your order. What would you like?",
        offMenu: function (x, n, menu) { return "Sorry, " + x + (n > 1 ? " aren't" : " isn't") + " on our menu. We have " + menu + ". What would you like?"; },
        haveIt: function (m) { return "Yes, we have " + m.many + ". How many would you like?"; },
        menu: function (menu) { return "We have " + menu + ". What would you like?"; },
        notInOrder: "That isn't in your order yet. What would you like?",
        removed: function (x, left) { return "Removed " + x + ". " + (left ? "You now have " + left + ". Anything else?" : "Your order is empty. What would you like?"); },
        emptyDone: "Your order is empty so far. What would you like?",
        readBack: function (x) { return "So that's " + x + ". A member of staff will confirm the total. Shall I send it to the kitchen?"; },
        confirmed: "Thank you! Your order is in. A member of staff will confirm the total and pickup time. Goodbye!",
        deny: "No problem. What would you like to change?",
        greet: "Hi! What would you like to order?",
        miss: function (menu) { return "Sorry, I didn't catch that. You can order " + menu + ". Or say \u201ctalk to a person\u201d."; },
        missReason: "Sorry, I'm not sure I understood.",
        humanReason: "Of course.",
        largeReason: "That's a large order, and a person should confirm it.",
        handoff: function (reason, hasItems) { return reason + " I'll pass you to a member of staff now" + (hasItems ? "; they can see what you've ordered so far." : "."); },
        sysHandoff: function (hasItems) { return "Call transferred to staff" + (hasItems ? " \u00b7 partial order attached" : ""); },
        sysSent: "Call ended \u00b7 ticket sent to kitchen (simulated)",
        statusConnected: "Call connected", statusHandoff: "Transferred to staff", statusEnded: "Call ended",
        ticket: { ordering: "Open", confirming: "Confirming", sent: "Sent to kitchen (simulated)", handoff: "Handed to staff" },
        noItems: "No items yet",
        traceEmpty: "Each turn shows the detected intent and the action taken.",
        priceLabel: "price by staff",
        caller: "Caller",
        tr: {
          human: "caller asked for a person", confirm: "order sent to kitchen screen (simulated)", deny: "back to ordering",
          price: "prices are not quoted by Vox-e", cancel: "ticket cleared", off: "not on menu: ", ask: "on menu: ", menu: "read closed menu",
          notIn: "item not in order", empty: "order is empty", readBack: "read back order, ask to confirm", greet: "no item mentioned",
          prev: " (from previous question)", large: function (q, id) { return q + " \u00d7 " + id + " exceeds " + MAX_QTY; },
          miss: function (n) { return " \u00b7 miss " + n + " of " + MAX_MISSES; },
          noItem: "order intent, but no menu item recognised", noIntent: "no intent recognised"
        }
      }
    },
    es: {
      menu: [
        { id: "chicken_taco", one: "taco de pollo", many: "tacos de pollo", g: "m", aliases: ["tacos de pollo", "taco de pollo", "tacos", "taco"] },
        { id: "quesadilla", one: "quesadilla de frijol con queso", many: "quesadillas de frijol con queso", g: "f", aliases: ["quesadillas de frijol con queso", "quesadilla de frijol con queso", "quesadillas de queso", "quesadilla de queso", "quesadillas", "quesadilla"] },
        { id: "veggie_bowl", one: "bowl de arroz con verduras", many: "bowls de arroz con verduras", g: "m", aliases: ["bowls de arroz con verduras", "bowl de arroz con verduras", "bowls vegetarianos", "bowl vegetariano", "bowls de arroz", "bowl de arroz", "bowls", "bowl", "tazones", "tazon"] },
        { id: "beans", one: "orden de frijoles", many: "órdenes de frijoles", g: "f", aliases: ["ordenes de frijoles", "orden de frijoles", "frijoles"] },
        { id: "horchata", one: "agua de horchata", many: "aguas de horchata", g: "f", aliases: ["aguas de horchata", "agua de horchata", "horchatas", "horchata"] },
        { id: "lemonade", one: "limonada", many: "limonadas", g: "f", aliases: ["limonadas", "limonada"] },
        { id: "water", one: "agua embotellada", many: "aguas embotelladas", g: "f", aliases: ["aguas embotelladas", "agua embotellada", "botellas de agua", "botella de agua", "aguas", "agua"] }
      ],
      offMenu: ["sushi", "pizza", "pizzas", "hamburguesa", "hamburguesas", "papas", "carne asada", "bistec", "pescado", "camaron", "camarones", "cerveza", "cervezas",
        "vino", "cafe", "pasta", "ensalada", "ensaladas", "hot dog", "hot dogs", "hotdog", "alitas", "refresco", "refrescos", "coca", "burrito", "burritos", "nachos",
        "enchilada", "enchiladas", "pozole", "torta", "tortas", "sandwich", "postre", "pastel", "helado", "res", "cerdo", "pastor", "asada", "birria", "suadero"],
      numbers: { un: 1, una: 1, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11, doce: 12, par: 2, docena: 12 },
      articles: ["un", "una"],
      stopWords: ["y", "mas", "con"],
      and: " y ",
      re: {
        human: /\b(humano|persona|alguien|personal|encargado|encargada|gerente|empleado|empleada|operador|operadora|mesero|mesera|cajero|cajera|hablar con|comunicar con|comunica con|pasame con|pasar con)\b/,
        cancelAll: /\b(cancela(r)? (el |mi |todo el )?pedido|empezar de nuevo|olvidalo|borra(r)? (el |mi )?pedido)\b/,
        price: /\b(precio|precios|cuanto|cuesta|cuestan|costo|total|cobran|pagar|caro|barato)\b/,
        menu: /\b(menu|que tienen|que hay|que venden|opciones|que puedo pedir)\b/,
        doYouHave: /\b(tienen|tienes|hay|venden|manejan)\b/,
        remove: /\b(quita|quitar|quitale|quitame|elimina|eliminar|borra|borrar|menos|cancela|ya no)\b/,
        done: /\b(es todo|seria todo|eso es todo|eso seria todo|nada mas|ya es todo|ya seria todo|termine|no gracias|asi esta bien|asi esta todo)\b/,
        yes: /\b(si|claro|correcto|confirmo|confirmar|dale|va|ok|okay|de acuerdo|esta bien|adelante|mandalo)\b/,
        no: /\b(no|nel|incorrecto|cambiar|espera|mal)\b/,
        greet: /\b(hola|buenas|buenos dias|buenas tardes|buenas noches|que tal)\b/,
        orderVerb: /\b(quiero|quisiera|me das|me da|dame|deme|pedir|ordenar|me pones|agrega|agregar|anade|necesito|traeme|regalame|me trae)\b/
      },
      t: {
        hello: "Hola, gracias por llamar a Restaurante de Ejemplo. Soy Vox-e, un asistente automático. ¿Qué te gustaría pedir?",
        got: function (x) { return "Listo: " + x + ". ¿Algo más?"; },
        price: "No puedo dar precios en esta llamada. Una persona del personal confirma el total antes de hacer tu pedido. ¿Qué más te sirvo?",
        cancel: "Listo, borré tu pedido. ¿Qué te gustaría?",
        offMenu: function (x, n, menu) { return "Lo siento, no manejamos " + x + ". Tenemos " + menu + ". ¿Qué te gustaría?"; },
        haveIt: function (m) { return "Sí, tenemos " + m.many + ". ¿" + (m.g === "f" ? "Cuántas" : "Cuántos") + " quieres?"; },
        menu: function (menu) { return "Tenemos " + menu + ". ¿Qué te gustaría?"; },
        notInOrder: "Eso todavía no está en tu pedido. ¿Qué te gustaría?",
        removed: function (x, left) { return "Quité " + x + ". " + (left ? "Ahora llevas " + left + ". ¿Algo más?" : "Tu pedido está vacío. ¿Qué te gustaría?"); },
        emptyDone: "Tu pedido todavía está vacío. ¿Qué te gustaría?",
        readBack: function (x) { return "Entonces son " + x + ". Una persona del personal confirmará el total. ¿Lo mando a cocina?"; },
        confirmed: "¡Gracias! Tu pedido quedó registrado. Una persona del personal confirmará el total y la hora para recoger. ¡Hasta luego!",
        deny: "Sin problema. ¿Qué quieres cambiar?",
        greet: "¡Hola! ¿Qué te gustaría pedir?",
        miss: function (menu) { return "Perdón, no te entendí. Puedes pedir " + menu + ". O di \u201chablar con una persona\u201d."; },
        missReason: "Lo siento, no estoy seguro de haber entendido.",
        humanReason: "Claro.",
        largeReason: "Es un pedido grande y es mejor que lo confirme una persona.",
        handoff: function (reason, hasItems) { return reason + " Te paso con una persona del personal" + (hasItems ? "; podrá ver lo que llevas pedido." : "."); },
        sysHandoff: function (hasItems) { return "Llamada transferida al personal" + (hasItems ? " \u00b7 pedido parcial adjunto" : ""); },
        sysSent: "Llamada terminada \u00b7 comanda enviada a cocina (simulado)",
        statusConnected: "Llamada conectada", statusHandoff: "Transferida al personal", statusEnded: "Llamada terminada",
        ticket: { ordering: "Abierto", confirming: "Confirmando", sent: "Enviado a cocina (simulado)", handoff: "Con el personal" },
        noItems: "Sin platillos todavía",
        traceEmpty: "Cada turno muestra la intención detectada y la acción tomada.",
        priceLabel: "precio lo da el personal",
        caller: "Cliente",
        tr: {
          human: "el cliente pidió una persona", confirm: "pedido enviado a la pantalla de cocina (simulado)", deny: "regresa a tomar el pedido",
          price: "Vox-e no da precios", cancel: "comanda borrada", off: "fuera del menú: ", ask: "en el menú: ", menu: "leyó el menú cerrado",
          notIn: "el platillo no está en el pedido", empty: "el pedido está vacío", readBack: "repite el pedido y pide confirmar", greet: "no se mencionó platillo",
          prev: " (de la pregunta anterior)", large: function (q, id) { return q + " \u00d7 " + id + " supera " + MAX_QTY; },
          miss: function (n) { return " \u00b7 fallo " + n + " de " + MAX_MISSES; },
          noItem: "quiere pedir, pero no se reconoció ningún platillo", noIntent: "no se reconoció ninguna intención"
        }
      }
    }
  };

  var C = L10N[LANG];
  var MENU_BY_ID = {};
  C.menu.forEach(function (m) { MENU_BY_ID[m.id] = m; });

  function normalize(s) {
    return " " + String(s).toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")   // strip accents: "cuánto" -> "cuanto"
      .replace(/[\u2018\u2019']/g, "")
      .replace(/&/g, LANG === "es" ? " y " : " and ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim() + " ";
  }
  function stripAccents(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function has(text, re) { return re.test(text); }
  function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function parseQty(token) {
    if (!token) return null;
    if (/^\d+$/.test(token)) return parseInt(token, 10);
    return Object.prototype.hasOwnProperty.call(C.numbers, token) ? C.numbers[token] : null;
  }

  function extractItems(text) {
    var found = [], masked = text, all = [];
    C.menu.forEach(function (m) { m.aliases.forEach(function (a) { all.push({ id: m.id, alias: stripAccents(a) }); }); });
    all.sort(function (x, y) { return y.alias.length - x.alias.length; });
    all.forEach(function (entry) {
      var re = new RegExp(" " + escapeRe(entry.alias) + "(?= )", "g");
      var m;
      while ((m = re.exec(masked)) !== null) {
        var before = masked.slice(0, m.index).trim().split(" ").filter(Boolean);
        var qty = null;
        for (var k = before.length - 1; k >= Math.max(0, before.length - 3); k--) {
          if (before[k].charAt(0) === "#" || C.stopWords.indexOf(before[k]) !== -1) break;
          var q = parseQty(before[k]);
          if (q !== null) { qty = q; break; }
        }
        found.push({ id: entry.id, qty: qty, at: m.index });
        masked = masked.slice(0, m.index) + " " + "#".repeat(entry.alias.length) + masked.slice(m.index + m[0].length);
        re.lastIndex = 0;
      }
    });
    found.sort(function (a, b) { return a.at - b.at; });
    return found;
  }
  function extractOffMenu(text) {
    return C.offMenu.filter(function (w) { return new RegExp(" " + escapeRe(w) + "(?= )").test(text); });
  }
  function bareNumber(text) {
    var t = text.trim().split(" ");
    if (t.length > 3) return null;
    for (var i = 0; i < t.length; i++) {
      var q = parseQty(t[i]);
      if (q !== null && C.articles.indexOf(t[i]) === -1) return q;
    }
    return null;
  }
  function label(id, qty) { var m = MENU_BY_ID[id]; return qty + " " + (qty === 1 ? m.one : m.many); }
  function joinList(parts) {
    if (parts.length <= 1) return parts.join("");
    return parts.slice(0, -1).join(", ") + C.and + parts[parts.length - 1];
  }
  function menuSentence() { return joinList(C.menu.map(function (m) { return m.many; })); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  function initDemo() {
    var chat = document.querySelector("[data-chat]");
    if (!chat) return;
    var form = document.querySelector("[data-composer]");
    var input = document.querySelector("[data-input]");
    var suggestions = document.querySelector("[data-suggestions]");
    var statusEl = document.querySelector("[data-status]");
    var menuEl = document.querySelector("[data-menu]");
    var ticketEl = document.querySelector("[data-ticket]");
    var ticketState = document.querySelector("[data-ticket-state]");
    var traceEl = document.querySelector("[data-trace]");
    var resetBtn = document.querySelector("[data-reset]");
    var T = C.t;
    var state;

    C.menu.forEach(function (m) {
      var li = document.createElement("li");
      var n = document.createElement("span"); n.textContent = cap(m.one);
      var p = document.createElement("span"); p.className = "price"; p.textContent = T.priceLabel;
      li.appendChild(n); li.appendChild(p); menuEl.appendChild(li);
    });

    function reset() {
      state = { order: {}, mode: "ordering", misses: 0, pending: null, busy: false };
      chat.textContent = "";
      traceEl.textContent = "";
      var empty = document.createElement("li"); empty.className = "trace-empty"; empty.textContent = T.traceEmpty;
      traceEl.appendChild(empty);
      setStatus(T.statusConnected, "");
      setControls(true);
      renderTicket();
      say(T.hello, 250);
    }
    function setStatus(text, cls) { statusEl.textContent = text; statusEl.className = "demo-status" + (cls ? " " + cls : ""); }
    function setControls(enabled) {
      input.disabled = !enabled;
      form.querySelector("button").disabled = !enabled;
      Array.prototype.forEach.call(suggestions.querySelectorAll("button"), function (b) { b.disabled = !enabled; });
    }
    function addMessage(who, text) {
      var li = document.createElement("li");
      li.className = "msg msg-" + who + (reduceMotion.matches ? "" : " msg-enter");
      if (who !== "system") {
        var w = document.createElement("span"); w.className = "msg-who"; w.textContent = who === "caller" ? T.caller : "Vox-e";
        li.appendChild(w);
      }
      var b = document.createElement("div"); b.className = "msg-bubble";
      b.textContent = text; // textContent only: user input is never parsed as HTML
      li.appendChild(b); chat.appendChild(li);
      chat.scrollTop = chat.scrollHeight;
    }
    function say(text, delay, after) {
      state.busy = true;
      var typing = document.createElement("li");
      typing.className = "msg msg-voxe"; typing.setAttribute("aria-hidden", "true");
      var bubble = document.createElement("div"); bubble.className = "msg-bubble typing";
      for (var i = 0; i < 3; i++) bubble.appendChild(document.createElement("span"));
      typing.appendChild(bubble); chat.appendChild(typing);
      chat.scrollTop = chat.scrollHeight;
      var wait = reduceMotion.matches ? 120 : (delay != null ? delay : 420 + Math.min(text.length * 4, 380));
      setTimeout(function () { typing.remove(); addMessage("voxe", text); state.busy = false; if (after) after(); }, wait);
    }
    function trace(intent, detail) {
      var first = traceEl.querySelector(".trace-empty"); if (first) first.remove();
      var li = document.createElement("li"); if (!reduceMotion.matches) li.className = "trace-row";
      var i = document.createElement("span"); i.className = "intent"; i.textContent = intent;
      var d = document.createElement("span"); d.textContent = detail;
      li.appendChild(i); li.appendChild(d); traceEl.appendChild(li);
      traceEl.scrollTop = traceEl.scrollHeight;
    }
    function orderParts() {
      return Object.keys(state.order).filter(function (id) { return state.order[id] > 0; }).map(function (id) { return label(id, state.order[id]); });
    }
    function renderTicket() {
      ticketEl.textContent = "";
      var ids = Object.keys(state.order).filter(function (id) { return state.order[id] > 0; });
      if (!ids.length) {
        var e = document.createElement("li"); e.className = "ticket-empty"; e.textContent = T.noItems; ticketEl.appendChild(e);
      } else {
        ids.forEach(function (id) {
          var li = document.createElement("li"); if (!reduceMotion.matches) li.className = "ticket-row";
          var n = document.createElement("span"); n.textContent = cap(MENU_BY_ID[id].one);
          var q = document.createElement("span"); q.className = "qty"; q.textContent = "\u00d7 " + state.order[id];
          li.appendChild(n); li.appendChild(q); ticketEl.appendChild(li);
        });
      }
      var cls = { ordering: "", confirming: "", sent: "is-sent", handoff: "is-handoff" }[state.mode];
      ticketState.textContent = T.ticket[state.mode];
      ticketState.className = "ticket-state" + (cls ? " " + cls : "");
    }
    function handoff(reason) {
      state.mode = "handoff"; renderTicket(); setControls(false);
      var hasItems = orderParts().length > 0;
      say(T.handoff(reason, hasItems), null, function () { addMessage("system", T.sysHandoff(hasItems)); setStatus(T.statusHandoff, "is-handoff"); });
    }
    function miss(detail) {
      state.misses += 1;
      trace("unknown", detail + T.tr.miss(state.misses));
      if (state.misses >= MAX_MISSES) handoff(T.missReason);
      else say(T.miss(menuSentence()));
    }
    function addItems(items) {
      var added = [];
      for (var i = 0; i < items.length; i++) {
        var qty = items[i].qty == null ? 1 : items[i].qty;
        if (qty < 1) continue;
        var newTotal = (state.order[items[i].id] || 0) + qty;
        if (qty > MAX_QTY || newTotal > MAX_QTY) { trace("large_order", T.tr.large(qty, items[i].id)); handoff(T.largeReason); return false; }
        state.order[items[i].id] = newTotal;
        added.push(label(items[i].id, qty));
      }
      if (!added.length) return null;
      renderTicket();
      return added;
    }

    function respond(raw) {
      var text = normalize(raw);
      var items = extractItems(text);
      var off = extractOffMenu(text);
      var R = C.re;

      if (has(text, R.human)) { trace("handoff_request", T.tr.human); handoff(T.humanReason); return; }

      if (state.mode === "confirming") {
        if (has(text, R.yes) && !items.length) {
          state.mode = "sent"; state.misses = 0; renderTicket(); setControls(false);
          trace("confirm", T.tr.confirm);
          say(T.confirmed, null, function () { addMessage("system", T.sysSent); setStatus(T.statusEnded, "is-ended"); });
          return;
        }
        if (has(text, R.no) && !items.length) { state.mode = "ordering"; renderTicket(); trace("deny", T.tr.deny); say(T.deny); return; }
        state.mode = "ordering"; renderTicket();
      }

      if (has(text, R.price)) { state.misses = 0; trace("ask_price", T.tr.price); say(T.price); return; }
      if (has(text, R.cancelAll)) { state.order = {}; state.misses = 0; renderTicket(); trace("cancel_order", T.tr.cancel); say(T.cancel); return; }
      if (off.length) { state.misses = 0; trace("off_menu", T.tr.off + off.join(", ")); say(T.offMenu(joinList(off), off.length, menuSentence())); return; }
      if (has(text, R.doYouHave) && items.length) {
        state.misses = 0; state.pending = items[0].id;
        trace("ask_item", T.tr.ask + items[0].id); say(T.haveIt(MENU_BY_ID[items[0].id])); return;
      }
      if (has(text, R.menu)) { state.misses = 0; trace("ask_menu", T.tr.menu); say(T.menu(menuSentence())); return; }

      if (has(text, R.remove) && items.length) {
        state.misses = 0;
        var changes = [];
        items.forEach(function (it) {
          var have = state.order[it.id] || 0;
          if (!have) return;
          var n = it.qty == null ? have : Math.min(it.qty, have);
          state.order[it.id] = have - n;
          changes.push(label(it.id, n));
        });
        renderTicket();
        if (!changes.length) { trace("remove_item", T.tr.notIn); say(T.notInOrder); }
        else { trace("remove_item", "\u2212 " + changes.join(", ")); var left = orderParts(); say(T.removed(joinList(changes), left.length ? joinList(left) : "")); }
        return;
      }

      if (has(text, R.done) && !items.length) {
        state.misses = 0;
        var parts = orderParts();
        if (!parts.length) { trace("done", T.tr.empty); say(T.emptyDone); return; }
        state.mode = "confirming"; renderTicket();
        trace("done", T.tr.readBack); say(T.readBack(joinList(parts))); return;
      }

      if (items.length) {
        state.misses = 0; state.pending = null;
        var added = addItems(items);
        if (added === false) return;
        if (added) { trace("add_item", "+ " + added.join(", ")); say(T.got(joinList(added))); return; }
      }

      var n = bareNumber(text);
      if (state.pending && n !== null) {
        var id = state.pending; state.pending = null; state.misses = 0;
        var res = addItems([{ id: id, qty: n }]);
        if (res === false) return;
        if (res) { trace("add_item", "+ " + res.join(", ") + T.tr.prev); say(T.got(joinList(res))); return; }
      }

      if (has(text, R.greet)) { trace("greet", T.tr.greet); say(T.greet); return; }

      miss(has(text, R.orderVerb) ? T.tr.noItem : T.tr.noIntent);
    }

    function submit(text) {
      text = String(text || "").trim().slice(0, 160);
      if (!text || state.busy || state.mode === "sent" || state.mode === "handoff") return;
      addMessage("caller", text);
      respond(text);
    }
    form.addEventListener("submit", function (e) { e.preventDefault(); var v = input.value; input.value = ""; submit(v); input.focus(); });
    suggestions.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) submit(b.textContent); });
    resetBtn.addEventListener("click", reset);
    reset();
  }
})();
