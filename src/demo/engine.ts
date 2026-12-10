// Motor del demo de Vox-e (lógica pura, sin React y sin red).
// Es un sustituto basado en reglas del modelo de intención real: busca platillos del menú cerrado,
// cantidades y palabras clave. Nunca inventa precios y, si no entiende dos veces, pasa a una persona.
import type { Lang } from "@/content/types";

export const MAX_QTY = 20; // pedidos más grandes los confirma una persona
export const MAX_MISSES = 2; // malentendidos seguidos antes de pasar a una persona

export type Mode = "ordering" | "confirming" | "sent" | "handoff";

export interface DemoState {
  order: Record<string, number>;
  mode: Mode;
  misses: number;
  pending: string | null; // platillo por el que preguntamos "¿cuántos?"
}

export interface Outcome {
  state: DemoState;
  reply: string;
  trace: { intent: string; detail: string };
  system?: string; // mensaje del sistema al final (transferida / terminada)
  status?: "handoff" | "ended";
}

interface MenuItem { id: string; one: string; many: string; g?: "m" | "f"; aliases: string[] }

interface Locale {
  menu: MenuItem[];
  offMenu: string[];
  numbers: Record<string, number>;
  articles: string[];
  stopWords: string[];
  and: string;
  re: Record<"human" | "cancelAll" | "price" | "menu" | "doYouHave" | "remove" | "done" | "yes" | "no" | "greet" | "orderVerb", RegExp>;
  t: {
    hello: string;
    got: (x: string) => string;
    price: string;
    cancel: string;
    offMenu: (x: string, n: number, menu: string) => string;
    haveIt: (m: MenuItem) => string;
    menu: (menu: string) => string;
    notInOrder: string;
    removed: (x: string, left: string) => string;
    emptyDone: string;
    readBack: (x: string) => string;
    confirmed: string;
    deny: string;
    greet: string;
    miss: (menu: string) => string;
    missReason: string;
    humanReason: string;
    largeReason: string;
    handoff: (reason: string, hasItems: boolean) => string;
    sysHandoff: (hasItems: boolean) => string;
    sysSent: string;
    status: { connected: string; handoff: string; ended: string };
    ticket: Record<Mode, string>;
    noItems: string;
    traceEmpty: string;
    priceLabel: string;
    caller: string;
    tr: {
      human: string; confirm: string; deny: string; price: string; cancel: string; off: string; ask: string; menu: string;
      notIn: string; empty: string; readBack: string; greet: string; prev: string;
      large: (q: number, id: string) => string; miss: (n: number) => string; noItem: string; noIntent: string;
    };
  };
}

export const L10N: Record<Lang, Locale> = {
  en: {
    menu: [
      { id: "chicken_taco", one: "chicken taco", many: "chicken tacos", aliases: ["chicken tacos", "chicken taco", "tacos", "taco"] },
      { id: "quesadilla", one: "bean and cheese quesadilla", many: "bean and cheese quesadillas", aliases: ["bean and cheese quesadillas", "bean and cheese quesadilla", "cheese quesadillas", "cheese quesadilla", "quesadillas", "quesadilla"] },
      { id: "veggie_bowl", one: "veggie rice bowl", many: "veggie rice bowls", aliases: ["veggie rice bowls", "veggie rice bowl", "vegetarian bowls", "vegetarian bowl", "veggie bowls", "veggie bowl", "rice bowls", "rice bowl", "bowls", "bowl"] },
      { id: "beans", one: "side of beans", many: "sides of beans", aliases: ["sides of beans", "side of beans", "beans"] },
      { id: "horchata", one: "horchata", many: "horchatas", aliases: ["horchatas", "horchata"] },
      { id: "lemonade", one: "lemonade", many: "lemonades", aliases: ["lemonades", "lemonade"] },
      { id: "water", one: "bottled water", many: "bottled waters", aliases: ["bottled waters", "bottled water", "waters", "water"] },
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
      orderVerb: /\b(want|like|get|have|order|give me|bring|add|need|take)\b/,
    },
    t: {
      hello: "Hello, thanks for calling Example Restaurant. This is Vox-e, an automated assistant. What would you like to order?",
      got: x => `Got it: ${x}. Anything else?`,
      price: "I can't quote prices on this call. A member of staff confirms the total before your order is placed. What else can I get you?",
      cancel: "Okay, I've cleared your order. What would you like?",
      offMenu: (x, n, menu) => `Sorry, ${x}${n > 1 ? " aren't" : " isn't"} on our menu. We have ${menu}. What would you like?`,
      haveIt: m => `Yes, we have ${m.many}. How many would you like?`,
      menu: menu => `We have ${menu}. What would you like?`,
      notInOrder: "That isn't in your order yet. What would you like?",
      removed: (x, left) => `Removed ${x}. ` + (left ? `You now have ${left}. Anything else?` : "Your order is empty. What would you like?"),
      emptyDone: "Your order is empty so far. What would you like?",
      readBack: x => `So that's ${x}. A member of staff will confirm the total. Shall I send it to the kitchen?`,
      confirmed: "Thank you! Your order is in. A member of staff will confirm the total and pickup time. Goodbye!",
      deny: "No problem. What would you like to change?",
      greet: "Hi! What would you like to order?",
      miss: menu => `Sorry, I didn't catch that. You can order ${menu}. Or say “talk to a person”.`,
      missReason: "Sorry, I'm not sure I understood.",
      humanReason: "Of course.",
      largeReason: "That's a large order, and a person should confirm it.",
      handoff: (reason, has) => `${reason} I'll pass you to a member of staff now${has ? "; they can see what you've ordered so far." : "."}`,
      sysHandoff: has => "Call transferred to staff" + (has ? " · partial order attached" : ""),
      sysSent: "Call ended · ticket sent to kitchen (simulated)",
      status: { connected: "Call connected", handoff: "Transferred to staff", ended: "Call ended" },
      ticket: { ordering: "Open", confirming: "Confirming", sent: "Sent to kitchen (simulated)", handoff: "Handed to staff" },
      noItems: "No items yet",
      traceEmpty: "Each turn shows the detected intent and the action taken.",
      priceLabel: "price by staff",
      caller: "Caller",
      tr: {
        human: "caller asked for a person", confirm: "order sent to kitchen screen (simulated)", deny: "back to ordering",
        price: "prices are not quoted by Vox-e", cancel: "ticket cleared", off: "not on menu: ", ask: "on menu: ", menu: "read closed menu",
        notIn: "item not in order", empty: "order is empty", readBack: "read back order, ask to confirm", greet: "no item mentioned",
        prev: " (from previous question)", large: (q, id) => `${q} × ${id} exceeds ${MAX_QTY}`,
        miss: n => ` · miss ${n} of ${MAX_MISSES}`, noItem: "order intent, but no menu item recognised", noIntent: "no intent recognised",
      },
    },
  },
  es: {
    menu: [
      { id: "chicken_taco", one: "taco de pollo", many: "tacos de pollo", g: "m", aliases: ["tacos de pollo", "taco de pollo", "tacos", "taco"] },
      { id: "quesadilla", one: "quesadilla de frijol con queso", many: "quesadillas de frijol con queso", g: "f", aliases: ["quesadillas de frijol con queso", "quesadilla de frijol con queso", "quesadillas de queso", "quesadilla de queso", "quesadillas", "quesadilla"] },
      { id: "veggie_bowl", one: "bowl de arroz con verduras", many: "bowls de arroz con verduras", g: "m", aliases: ["bowls de arroz con verduras", "bowl de arroz con verduras", "bowls vegetarianos", "bowl vegetariano", "bowls de arroz", "bowl de arroz", "bowls", "bowl", "tazones", "tazon"] },
      { id: "beans", one: "orden de frijoles", many: "órdenes de frijoles", g: "f", aliases: ["ordenes de frijoles", "orden de frijoles", "frijoles"] },
      { id: "horchata", one: "agua de horchata", many: "aguas de horchata", g: "f", aliases: ["aguas de horchata", "agua de horchata", "horchatas", "horchata"] },
      { id: "lemonade", one: "limonada", many: "limonadas", g: "f", aliases: ["limonadas", "limonada"] },
      { id: "water", one: "agua embotellada", many: "aguas embotelladas", g: "f", aliases: ["aguas embotelladas", "agua embotellada", "botellas de agua", "botella de agua", "aguas", "agua"] },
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
      orderVerb: /\b(quiero|quisiera|me das|me da|dame|deme|pedir|ordenar|me pones|agrega|agregar|anade|necesito|traeme|regalame|me trae)\b/,
    },
    t: {
      hello: "Hola, gracias por llamar a Restaurante de Ejemplo. Soy Vox-e, un asistente automático. ¿Qué te gustaría pedir?",
      got: x => `Listo: ${x}. ¿Algo más?`,
      price: "No puedo dar precios en esta llamada. Una persona del personal confirma el total antes de hacer tu pedido. ¿Qué más te sirvo?",
      cancel: "Listo, borré tu pedido. ¿Qué te gustaría?",
      offMenu: (x, _n, menu) => `Lo siento, no manejamos ${x}. Tenemos ${menu}. ¿Qué te gustaría?`,
      haveIt: m => `Sí, tenemos ${m.many}. ¿${m.g === "f" ? "Cuántas" : "Cuántos"} quieres?`,
      menu: menu => `Tenemos ${menu}. ¿Qué te gustaría?`,
      notInOrder: "Eso todavía no está en tu pedido. ¿Qué te gustaría?",
      removed: (x, left) => `Quité ${x}. ` + (left ? `Ahora llevas ${left}. ¿Algo más?` : "Tu pedido está vacío. ¿Qué te gustaría?"),
      emptyDone: "Tu pedido todavía está vacío. ¿Qué te gustaría?",
      readBack: x => `Entonces son ${x}. Una persona del personal confirmará el total. ¿Lo mando a cocina?`,
      confirmed: "¡Gracias! Tu pedido quedó registrado. Una persona del personal confirmará el total y la hora para recoger. ¡Hasta luego!",
      deny: "Sin problema. ¿Qué quieres cambiar?",
      greet: "¡Hola! ¿Qué te gustaría pedir?",
      miss: menu => `Perdón, no te entendí. Puedes pedir ${menu}. O di “hablar con una persona”.`,
      missReason: "Lo siento, no estoy seguro de haber entendido.",
      humanReason: "Claro.",
      largeReason: "Es un pedido grande y es mejor que lo confirme una persona.",
      handoff: (reason, has) => `${reason} Te paso con una persona del personal${has ? "; podrá ver lo que llevas pedido." : "."}`,
      sysHandoff: has => "Llamada transferida al personal" + (has ? " · pedido parcial adjunto" : ""),
      sysSent: "Llamada terminada · comanda enviada a cocina (simulado)",
      status: { connected: "Llamada conectada", handoff: "Transferida al personal", ended: "Llamada terminada" },
      ticket: { ordering: "Abierto", confirming: "Confirmando", sent: "Enviado a cocina (simulado)", handoff: "Con el personal" },
      noItems: "Sin platillos todavía",
      traceEmpty: "Cada turno muestra la intención detectada y la acción tomada.",
      priceLabel: "precio lo da el personal",
      caller: "Cliente",
      tr: {
        human: "el cliente pidió una persona", confirm: "pedido enviado a la pantalla de cocina (simulado)", deny: "regresa a tomar el pedido",
        price: "Vox-e no da precios", cancel: "comanda borrada", off: "fuera del menú: ", ask: "en el menú: ", menu: "leyó el menú cerrado",
        notIn: "el platillo no está en el pedido", empty: "el pedido está vacío", readBack: "repite el pedido y pide confirmar", greet: "no se mencionó platillo",
        prev: " (de la pregunta anterior)", large: (q, id) => `${q} × ${id} supera ${MAX_QTY}`,
        miss: n => ` · fallo ${n} de ${MAX_MISSES}`, noItem: "quiere pedir, pero no se reconoció ningún platillo", noIntent: "no se reconoció ninguna intención",
      },
    },
  },
};

export const initialState = (): DemoState => ({ order: {}, mode: "ordering", misses: 0, pending: null });

const stripAccents = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Deja el texto en minúsculas, sin acentos ni signos, con un espacio al inicio y al final.
function normalize(s: string, lang: Lang): string {
  return " " + stripAccents(String(s).toLowerCase())
    .replace(/[\u2018\u2019']/g, "")
    .replace(/&/g, lang === "es" ? " y " : " and ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim() + " ";
}

export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function makeHelpers(lang: Lang) {
  const C = L10N[lang];
  const byId: Record<string, MenuItem> = {};
  C.menu.forEach(m => { byId[m.id] = m; });

  const parseQty = (token?: string): number | null => {
    if (!token) return null;
    if (/^\d+$/.test(token)) return parseInt(token, 10);
    return Object.prototype.hasOwnProperty.call(C.numbers, token) ? C.numbers[token] : null;
  };
  const joinList = (parts: string[]) =>
    parts.length <= 1 ? parts.join("") : parts.slice(0, -1).join(", ") + C.and + parts[parts.length - 1];
  const label = (id: string, qty: number) => `${qty} ${qty === 1 ? byId[id].one : byId[id].many}`;
  const menuSentence = () => joinList(C.menu.map(m => m.many));
  const orderParts = (order: Record<string, number>) =>
    Object.keys(order).filter(id => order[id] > 0).map(id => label(id, order[id]));

  // Encuentra platillos del menú y la cantidad dicha justo antes de cada uno.
  const extractItems = (text: string) => {
    const found: { id: string; qty: number | null; at: number }[] = [];
    let masked = text;
    const all: { id: string; alias: string }[] = [];
    C.menu.forEach(m => m.aliases.forEach(a => all.push({ id: m.id, alias: stripAccents(a) })));
    all.sort((x, y) => y.alias.length - x.alias.length);
    all.forEach(entry => {
      const re = new RegExp(" " + escapeRe(entry.alias) + "(?= )", "g");
      let m: RegExpExecArray | null;
      while ((m = re.exec(masked)) !== null) {
        const before = masked.slice(0, m.index).trim().split(" ").filter(Boolean);
        let qty: number | null = null;
        for (let k = before.length - 1; k >= Math.max(0, before.length - 3); k--) {
          if (before[k].charAt(0) === "#" || C.stopWords.includes(before[k])) break;
          const q = parseQty(before[k]);
          if (q !== null) { qty = q; break; }
        }
        found.push({ id: entry.id, qty, at: m.index });
        masked = masked.slice(0, m.index) + " " + "#".repeat(entry.alias.length) + masked.slice(m.index + m[0].length);
        re.lastIndex = 0;
      }
    });
    return found.sort((a, b) => a.at - b.at);
  };
  const extractOffMenu = (text: string) => C.offMenu.filter(w => new RegExp(" " + escapeRe(w) + "(?= )").test(text));
  const bareNumber = (text: string): number | null => {
    const t = text.trim().split(" ");
    if (t.length > 3) return null;
    for (const tok of t) {
      const q = parseQty(tok);
      if (q !== null && !C.articles.includes(tok)) return q;
    }
    return null;
  };

  return { C, byId, joinList, label, menuSentence, orderParts, extractItems, extractOffMenu, bareNumber };
}

// Procesa una frase del cliente y devuelve el nuevo estado + la respuesta de Vox-e.
export function respond(lang: Lang, prev: DemoState, raw: string): Outcome {
  const H = makeHelpers(lang);
  const { C } = H;
  const T = C.t;
  const R = C.re;
  const text = normalize(raw, lang);
  const items = H.extractItems(text);
  const off = H.extractOffMenu(text);
  const state: DemoState = { ...prev, order: { ...prev.order } };

  const handoff = (reason: string, intent: string, detail: string): Outcome => {
    state.mode = "handoff";
    const has = H.orderParts(state.order).length > 0;
    return { state, reply: T.handoff(reason, has), trace: { intent, detail }, system: T.sysHandoff(has), status: "handoff" };
  };
  const ok = (reply: string, intent: string, detail: string): Outcome => ({ state, reply, trace: { intent, detail } });

  // Agrega platillos; si el pedido es muy grande pasa a una persona.
  const addItems = (list: { id: string; qty: number | null }[]): string[] | Outcome | null => {
    const added: string[] = [];
    for (const it of list) {
      const qty = it.qty == null ? 1 : it.qty;
      if (qty < 1) continue;
      const total = (state.order[it.id] || 0) + qty;
      if (qty > MAX_QTY || total > MAX_QTY) return handoff(T.largeReason, "large_order", T.tr.large(qty, it.id));
      state.order[it.id] = total;
      added.push(H.label(it.id, qty));
    }
    return added.length ? added : null;
  };

  // 1. Pedir una persona siempre gana.
  if (R.human.test(text)) return handoff(T.humanReason, "handoff_request", T.tr.human);

  // 2. Paso de confirmación.
  if (state.mode === "confirming") {
    if (R.yes.test(text) && !items.length) {
      state.mode = "sent"; state.misses = 0;
      return { state, reply: T.confirmed, trace: { intent: "confirm", detail: T.tr.confirm }, system: T.sysSent, status: "ended" };
    }
    if (R.no.test(text) && !items.length) { state.mode = "ordering"; return ok(T.deny, "deny", T.tr.deny); }
    state.mode = "ordering";
  }

  // 3. Precios: nunca se dan ni se inventan.
  if (R.price.test(text)) { state.misses = 0; return ok(T.price, "ask_price", T.tr.price); }
  // 4. Cancelar todo.
  if (R.cancelAll.test(text)) { state.order = {}; state.misses = 0; return ok(T.cancel, "cancel_order", T.tr.cancel); }
  // 5. Fuera del menú (menú cerrado).
  if (off.length) { state.misses = 0; return ok(T.offMenu(H.joinList(off), off.length, H.menuSentence()), "off_menu", T.tr.off + off.join(", ")); }
  // 6. Preguntas sobre el menú.
  if (R.doYouHave.test(text) && items.length) {
    state.misses = 0; state.pending = items[0].id;
    return ok(T.haveIt(H.byId[items[0].id]), "ask_item", T.tr.ask + items[0].id);
  }
  if (R.menu.test(text)) { state.misses = 0; return ok(T.menu(H.menuSentence()), "ask_menu", T.tr.menu); }

  // 7. Quitar platillos.
  if (R.remove.test(text) && items.length) {
    state.misses = 0;
    const changes: string[] = [];
    items.forEach(it => {
      const have = state.order[it.id] || 0;
      if (!have) return;
      const n = it.qty == null ? have : Math.min(it.qty, have);
      state.order[it.id] = have - n;
      changes.push(H.label(it.id, n));
    });
    if (!changes.length) return ok(T.notInOrder, "remove_item", T.tr.notIn);
    const left = H.orderParts(state.order);
    return ok(T.removed(H.joinList(changes), left.length ? H.joinList(left) : ""), "remove_item", "− " + changes.join(", "));
  }

  // 8. Terminar el pedido: se repite y se pide confirmar.
  if (R.done.test(text) && !items.length) {
    state.misses = 0;
    const parts = H.orderParts(state.order);
    if (!parts.length) return ok(T.emptyDone, "done", T.tr.empty);
    state.mode = "confirming";
    return ok(T.readBack(H.joinList(parts)), "done", T.tr.readBack);
  }

  // 9. Agregar platillos.
  if (items.length) {
    state.misses = 0; state.pending = null;
    const added = addItems(items);
    if (added && !Array.isArray(added)) return added;
    if (added) return ok(T.got(H.joinList(added)), "add_item", "+ " + added.join(", "));
  }

  // 10. Un número suelto que contesta "¿cuántos?".
  const n = H.bareNumber(text);
  if (state.pending && n !== null) {
    const id = state.pending;
    state.pending = null; state.misses = 0;
    const res = addItems([{ id, qty: n }]);
    if (res && !Array.isArray(res)) return res;
    if (res) return ok(T.got(H.joinList(res)), "add_item", "+ " + res.join(", ") + T.tr.prev);
  }

  // 11. Saludo.
  if (R.greet.test(text)) return ok(T.greet, "greet", T.tr.greet);

  // 12. No se entendió: cuenta un fallo; dos seguidos pasan a una persona.
  state.misses += 1;
  const detail = (R.orderVerb.test(text) ? T.tr.noItem : T.tr.noIntent) + T.tr.miss(state.misses);
  if (state.misses >= MAX_MISSES) return handoff(T.missReason, "unknown", detail);
  return ok(T.miss(H.menuSentence()), "unknown", detail);
}
