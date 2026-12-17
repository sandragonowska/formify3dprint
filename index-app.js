/* ===== ПОДЕСУВАЊА / SETTINGS ===== */
const CH = {
  whatsapp: "38972686006",
  viber: "38972686006",
  instagram: "formify3dprint"
}; // телефонот е во меѓународен формат без +.
const LANGS = ["mk", "en", "sq"];
/* ===== ПРЕВОДИ / TRANSLATIONS ===== */
const T = {
  mk: {
    title: "Formify 3D — 3D производи и подароци",
    desc: "Formify 3D – персонализирани 3D производи и подароци. Избери и нарачај преку WhatsApp, Viber или Instagram. Испорака низ Македонија.",
    navGuide: "Услуги",
    nav2: "Категории",
    nav3: "Каталог",
    order: "Нарачај",
    fab: "💬 Нарачај",
    heroEye: "3D печатење · Македонија",
    h1: "Персонализирани 3D производи и подароци",
    hp: "Избери производ и прати ни порака — ние го печатиме и го испраќаме до тебе.",
    browse: "Производи",
    birthdayCatalog: "Роденденски каталог",
    guideCta: "Услуги",
    guideEye: "Услуги",
    guideOpenImage: "Отвори слика {n}",
    guidePrev: "Претходна слика",
    guideNext: "Следна слика",
    guideStep: "Слика",
    guideOf: "од",
    t1: "Персонализација",
    t2: "Испорака низ Македонија",
    t3: "Нарачка за 1 минута",
    catEye: "Shop by category",
    catH: "Категории",
    allEye: "Full catalog",
    allH: "Сите производи",
    search: "Пребарај производ...",
    all: "Сите",
    catalogError: "Не можевме да ги вчитаме новите производи од серверот:",
    catalogLoading: "Се вчитуваат производите...",
    footerDesc: "Персонализирани 3D производи и подароци, изработени по нарачка.",
    copy: "© 2026 Formify 3D. Сите права се задржани.",
    lblColor: "Боја",
    lblNote: "Персонализација / детали",
    notePh: "Име, датум, големина...",
    close: "Затвори",
    colors: ["Не е битно", "Црна", "Бела", "Црвена", "Сина", "Розова", "Зелена", "Друга – договор"],
    details: "Детали",
    empty: "Нема производи за ова пребарување.",
    pickH: "Како сакаш да нарачаш?",
    pickSub: "Избери апликација — пораката со производот е веќе подготвена.",
    pickNote: "За Viber и Instagram пораката се копира автоматски — само залепи ја во разговорот.",
    toast: "Пораката е копирана — залепи ја во разговорот.",
    msgGeneral: "Здраво Formify 3D! Сакам да нарачам.",
    msgOrder: "Здраво Formify 3D! Сакам да нарачам: {n}.",
    msgPrice: "\nЦена: {price}",
    msgCode: "\nШифра: {code}.",
    msgLink: "\nЛинк до производот: {link}",
    msgColor: " Боја: {c}.",
    msgNote: " Детали: {d}.",
    msgEnd: " Ве молам потврдете достапност и испорака."
  },
  en: {
    title: "Formify 3D — 3D products & gifts",
    desc: "Formify 3D – personalized 3D-printed products and gifts. Pick and order via WhatsApp, Viber or Instagram. Delivery across North Macedonia.",
    navGuide: "Services",
    nav2: "Categories",
    nav3: "Catalog",
    order: "Order",
    fab: "💬 Order",
    heroEye: "3D printing · North Macedonia",
    h1: "Personalized 3D products and gifts",
    hp: "Pick a product and send us a message — we print it and ship it to you.",
    browse: "Products",
    birthdayCatalog: "Birthday catalog",
    guideCta: "Services",
    guideEye: "Services",
    guideOpenImage: "Open image {n}",
    guidePrev: "Previous image",
    guideNext: "Next image",
    guideStep: "Image",
    guideOf: "of",
    t1: "Personalization",
    t2: "Delivery across North Macedonia",
    t3: "Order in 1 minute",
    catEye: "Shop by category",
    catH: "Categories",
    allEye: "Full catalog",
    allH: "All products",
    search: "Search products...",
    all: "All",
    catalogError: "Could not load new products from the server:",
    catalogLoading: "Loading products...",
    footerDesc: "Personalized 3D products and gifts, made to order.",
    copy: "© 2026 Formify 3D. All rights reserved.",
    lblColor: "Color",
    lblNote: "Personalization / details",
    notePh: "Name, date, size...",
    close: "Close",
    colors: ["Any", "Black", "White", "Red", "Blue", "Pink", "Green", "Other – let's talk"],
    details: "Details",
    empty: "No products match your search.",
    pickH: "How would you like to order?",
    pickSub: "Choose an app — the message with your product is already prepared.",
    pickNote: "For Viber and Instagram the message is copied automatically — just paste it into the chat.",
    toast: "Message copied — paste it into the chat.",
    msgGeneral: "Hello Formify 3D! I would like to place an order.",
    msgOrder: "Hello Formify 3D! I would like to order: {n}.",
    msgPrice: "\nPrice: {price}",
    msgCode: "\nProduct code: {code}.",
    msgLink: "\nProduct link: {link}",
    msgColor: " Color: {c}.",
    msgNote: " Details: {d}.",
    msgEnd: " Please confirm availability and delivery."
  },
  sq: {
    title: "Formify 3D — produkte dhe dhurata 3D",
    desc: "Formify 3D – produkte dhe dhurata 3D të personalizuara. Zgjidh dhe porosit përmes WhatsApp, Viber ose Instagram. Dërgesë në të gjithë Maqedoninë.",
    navGuide: "Shërbime",
    nav2: "Kategoritë",
    nav3: "Katalogu",
    order: "Porosit",
    fab: "💬 Porosit",
    heroEye: "Printim 3D · Maqedoni",
    h1: "Produkte dhe dhurata 3D të personalizuara",
    hp: "Zgjidh produktin dhe na dërgo një mesazh — ne e printojmë dhe ta dërgojmë.",
    browse: "Produktet",
    birthdayCatalog: "Katalogu i ditëlindjes",
    guideCta: "Shërbime",
    guideEye: "Shërbime",
    guideOpenImage: "Hap imazhin {n}",
    guidePrev: "Imazhi i mëparshëm",
    guideNext: "Imazhi tjetër",
    guideStep: "Imazhi",
    guideOf: "nga",
    t1: "Personalizim",
    t2: "Dërgesë në të gjithë Maqedoninë",
    t3: "Porosi për 1 minutë",
    catEye: "Sipas kategorisë",
    catH: "Kategoritë",
    allEye: "Katalogu i plotë",
    allH: "Të gjitha produktet",
    search: "Kërko produkt...",
    all: "Të gjitha",
    catalogError: "Produktet e reja nuk mund të ngarkoheshin nga serveri:",
    catalogLoading: "Produktet po ngarkohen...",
    footerDesc: "Produkte dhe dhurata 3D të personalizuara, të bëra me porosi.",
    copy: "© 2026 Formify 3D. Të gjitha të drejtat e rezervuara.",
    lblColor: "Ngjyra",
    lblNote: "Personalizimi / detaje",
    notePh: "Emri, data, madhësia...",
    close: "Mbyll",
    colors: ["Nuk ka rëndësi", "E zezë", "E bardhë", "E kuqe", "Blu", "Rozë", "E gjelbër", "Tjetër – bisedojmë"],
    details: "Detaje",
    empty: "Nuk ka produkte për këtë kërkim.",
    pickH: "Si dëshiron të porosisësh?",
    pickSub: "Zgjidh aplikacionin — mesazhi me produktin është gati.",
    pickNote: "Për Viber dhe Instagram mesazhi kopjohet automatikisht — thjesht ngjite në bisedë.",
    toast: "Mesazhi u kopjua — ngjite në bisedë.",
    msgGeneral: "Përshëndetje Formify 3D! Dua të bëj një porosi.",
    msgOrder: "Përshëndetje Formify 3D! Dua të porosis: {n}.",
    msgPrice: "\nÇmimi: {price}",
    msgCode: "\nKodi i produktit: {code}.",
    msgLink: "\nLidhja e produktit: {link}",
    msgColor: " Ngjyra: {c}.",
    msgNote: " Detaje: {d}.",
    msgEnd: " Ju lutem konfirmoni disponueshmërinë dhe dërgesën."
  }
};
const ORDER_GUIDE = [{
  image: "images/IMG_6800.JPG",
  title: [
    "6 работи што треба да ги знаеш пред нарачка",
    "6 things to know before ordering",
    "6 gjëra që duhen ditur para porosisë"
  ]
}, {
  image: "images/IMG_6801.JPG",
  title: [
    "Можности за изработка",
    "What we can make",
    "Çfarë mund të krijojmë"
  ]
}, {
  image: "images/IMG_6798.JPG",
  title: [
    "Големина и детали",
    "Size and detail",
    "Madhësia dhe detajet"
  ]
}, {
  image: "images/IMG_6795.JPG",
  title: [
    "Бои и материјали",
    "Colors and materials",
    "Ngjyrat dhe materialet"
  ]
}, {
  image: "images/IMG_6799.JPG",
  title: [
    "Завршна обработка",
    "Finishing",
    "Përfundimi"
  ]
}, {
  image: "images/IMG_6796.JPG",
  title: [
    "Како се формира цената",
    "How pricing works",
    "Si përcaktohet çmimi"
  ]
}, {
  image: "images/IMG_6797.jpg",
  title: [
    "Достава низ Македонија",
    "Delivery across North Macedonia",
    "Dërgesa në gjithë Maqedoninë e Veriut"
  ]
}];
/* ===== ПОДАТОЦИ / DATA — n,d,s = [MK, EN, SQ] ===== */
/* За фотографија додади img:"images/ime.jpg" / To use a photo add img:"images/name.jpg" */
const categories = [{
  id: "holiday",
  e: "🎄",
  bg: "#285848",
  n: ["Новогодишни украси", "Holiday ornaments", "Dekorime festive"],
  s: ["Празнични украси", "Festive decorations", "Dekorime për festat"]
}, {
  id: "gifts",
  e: "🎁",
  bg: "#784a54",
  n: ["Персонализирани подароци", "Personalized gifts", "Dhurata të personalizuara"],
  s: ["Со име и датум", "With name and date", "Me emër dhe datë"]
}, {
  id: "fidget",
  e: "🌀",
  bg: "#4d3b77",
  n: ["Fidget Toys", "Fidget Toys", "Fidget Toys"],
  s: ["Играчки за раце", "Toys for your hands", "Lodra për duar"]
}, {
  id: "home",
  e: "🪩",
  bg: "#653c62",
  n: ["Дом и декорација", "Home & decor", "Shtëpi dhe dekor"],
  s: ["Вазни и организери", "Vases and organizers", "Vazo dhe organizues"]
}, {
  id: "pets",
  e: "🐾",
  bg: "#315b4b",
  n: ["Pets & Accessories", "Pets & Accessories", "Kafshë & aksesorë"],
  s: ["Садови и NFC ознаки", "Bowls and NFC tags", "Enë dhe etiketa NFC"]
}, {
  id: "kids",
  e: "🧩",
  bg: "#31546d",
  n: ["Деца и играчки", "Kids & toys", "Fëmijë dhe lodra"],
  s: ["Мали играчки", "Small toys", "Lodra të vogla"]
}];
function legacyStaticProductCode(product, index) {
  const filename = product.img?.split("/").pop()?.replace(/\.[^.]+$/, "");
  const identifier = filename?.toUpperCase().replace(/[^A-Z0-9]+/g, "-").replace(/^-|-$/g, "");
  return identifier ? `F3D-${identifier}` : `F3D-STATIC-${String(index + 1).padStart(4, "0")}`;
}
function staticProductCode(index) {
  return `F3D-${String(index + 1).padStart(3, "0")}`;
}
function productCodeFromId(id) {
  const identifier = String(id ?? "").replace(/-/g, "").slice(0, 16).toUpperCase();
  if (!identifier) throw new Error("Cannot identify a product without its database ID.");
  return `F3D-${identifier}`;
}
const staticProducts = window.FORMIFY_STATIC_PRODUCTS.map((product, index) => ({
  ...product,
  code: product.code || staticProductCode(index),
  legacyCode: legacyStaticProductCode(product, index)
}));
let products = [];
let liveSupabaseClient = null;
let catalogLoading = true;
/* ===== КОД / CODE ===== */
const $ = id => document.getElementById(id);
let lang = "mk";
try {
  lang = localStorage.getItem("f3d_lang") || "mk"
} catch (e) {}
if (!LANGS.includes(lang)) {
  lang = "mk"
}
let filterNow = "all",
  selected = null,
  guideLightboxIndex = 0,
  guideLightboxTrigger = null,
  pending = "";
const t = k => T[lang][k],
  li = () => LANGS.indexOf(lang);
const catName = id => categories.find(c => c.id === id)?.n[li()] || id;

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char])
}

function formatPrice(value) {
  if (value === null || value === undefined || value === "") return "";
  const amount = Number(value);
  if (!Number.isSafeInteger(amount) || amount < 0) {
    throw new Error("Product price must be a non-negative whole number of denars.");
  }
  return `${new Intl.NumberFormat("mk-MK").format(amount)} ден.`;
}

function vis(o, alt) {
  return o.img ? `<img src="${escapeHtml(window.publicImage(o.img))}" alt="${escapeHtml(alt)}" loading="lazy">` : `<span class="symbol">${escapeHtml(o.e)}</span>`
}

function card(p) {
  const i = products.indexOf(p),
    n = p.n[li()],
    label = p.l ? `<span class="flag">${escapeHtml(p.l)}</span>` : "",
    price = formatPrice(p.price),
    priceBadge = price ? `<span class="price-badge">${escapeHtml(price)}</span>` : "";
  return `<article class="product"><div class="visual" style="--tone:${p.bg}" data-open-product="${i}">${label}${vis(p,n)}${priceBadge}</div><div class="pbody"><div class="pcat">${escapeHtml(catName(p.c))}</div><h3>${escapeHtml(n)}</h3><div class="pact"><button class="btn btn-order" data-order-product="${i}">${t("order")}</button><button class="btn btn-ghost detail" data-open-product="${i}">${t("details")}</button></div></div></article>`
}

function showCatalogError(error) {
  const notice = $("catalogStatus");
  notice.textContent = `${t("catalogError")} ${error.message || String(error)}`;
  notice.hidden = false;
  console.error("Supabase catalog error:", error)
}

async function refreshLiveProducts() {
  const [productsResult, categoriesResult] = await Promise.all([
    liveSupabaseClient
      .from("products")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false }),
    liveSupabaseClient
      .from("categories")
      .select("id, name_mk, name_en, name_sq, icon, color, sort_order")
      .order("sort_order", { ascending: true })
      .order("id", { ascending: true })
  ]);
  if (productsResult.error) throw productsResult.error;
  if (categoriesResult.error && categoriesResult.error.code !== "PGRST205") throw categoriesResult.error;
  if (categoriesResult.error) {
    console.warn("Supabase categories table is unavailable; using built-in categories.", categoriesResult.error);
  }

  const data = productsResult.data;
  if (!categoriesResult.error) {
    categories.splice(0, categories.length, ...categoriesResult.data.map(category => ({
      id: category.id,
      e: category.icon,
      bg: category.color,
      n: [category.name_mk, category.name_en, category.name_sq],
      s: ["", "", ""]
    })));
  }
  const categoriesById = new Map(categories.map(category => [category.id, category]));
  products = data.map(product => {
    const category = categoriesById.get(product.category);
    return {
      id: product.id,
      c: product.category,
      e: category?.e || "📦",
      code: product.product_code || productCodeFromId(product.id),
      img: product.image_path || "",
      bg: category?.bg || "#4d3b77",
      l: product.label || "",
      price: product.price ?? null,
      n: [product.name_mk, product.name_en, product.name_sq],
      d: [product.description_mk, product.description_en, product.description_sq]
    };
  });
  catalogLoading = false;
  $("catalogStatus").hidden = true;
  renderCatalog()
}

async function initializeLiveCatalog() {
  try {
    liveSupabaseClient = window.createFormifySupabaseClient();
    if (!liveSupabaseClient) {
      products = [...staticProducts];
      catalogLoading = false;
      renderCatalog();
      openProductFromHash();
      return;
    }

    await refreshLiveProducts();
    openProductFromHash();
    liveSupabaseClient
      .channel("formify-live-products")
      .on("postgres_changes", {
        event: "*",
        schema: "public",
        table: "products"
      }, () => refreshLiveProducts().catch(showCatalogError))
      .on("postgres_changes", {
        event: "*",
        schema: "public",
        table: "categories"
      }, () => refreshLiveProducts().catch(showCatalogError))
      .subscribe(status => {
        if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
          showCatalogError(new Error(`Realtime connection ${status.toLowerCase()}.`))
        }
      })
  } catch (error) {
    catalogLoading = false;
    renderCatalog();
    showCatalogError(error)
  }
}

function renderCatalog() {
  const q = $("search").value.toLowerCase(),
    L = li();
  const l = products.filter(p => (filterNow === "all" || p.c === filterNow) && (p.n[L] + " " + p.d[L] + " " + catName(p.c)).toLowerCase().includes(q));
  $("products").innerHTML = l.length ? l.map(card).join("") : `<div class="empty">${catalogLoading ? t("catalogLoading") : t("empty")}</div>`
}

function renderFilters() {
  $("filters").innerHTML = [
    ["all", t("all")], ...categories.map(c => [c.id, c.n[li()]])
  ].map(([id, n]) => `<button class="filter${id===filterNow?" active":""}" data-filter="${escapeHtml(id)}">${escapeHtml(n)}</button>`).join("")
}

function setFilter(f) {
  filterNow = f;
  renderFilters();
  renderCatalog()
}

function openProduct(i) {
  selected = products[i];
  const s = selected;
  $("mvisual").style.background = s.bg;
  $("mvisual").innerHTML = s.img ? `<img src="${escapeHtml(window.publicImage(s.img))}" alt="${escapeHtml(s.n[li()])}">` : escapeHtml(s.e);
  $("mcat").textContent = catName(s.c);
  $("mtitle").textContent = s.n[li()];
  const price = formatPrice(s.price);
  $("mprice").textContent = price;
  $("mprice").hidden = !price;
  $("mdesc").textContent = s.d[li()];
  modal.classList.add("show")
}

function openProductFromHash() {
  const code = new URLSearchParams(location.hash.slice(1)).get("product");
  if (!code) return;
  const index = products.findIndex(product =>
    product.code === code ||
    product.legacyCode === code ||
    (product.id && productCodeFromId(product.id) === code)
  );
  if (index >= 0) openProduct(index)
}

window.addEventListener("hashchange", openProductFromHash);

function closeModal() {
  modal.classList.remove("show")
}

function pick(m) {
  pending = m;
  picker.classList.add("show")
}

function closePicker() {
  picker.classList.remove("show")
}

function toast(m) {
  const e = $("toast");
  e.textContent = m;
  e.style.display = "block";
  setTimeout(() => e.style.display = "none", 4500)
}

function orderProduct(p, color, note) {
  let m = t("msgOrder").replace("{n}", p.n[li()]);
  const price = formatPrice(p.price);
  if (price) m += t("msgPrice").replace("{price}", price);
  if (color) m += t("msgColor").replace("{c}", color);
  if (note) m += t("msgNote").replace("{d}", note);
  m += t("msgEnd");
  const productUrl = new URL("https://formify3d.org/");
  productUrl.hash = `product=${encodeURIComponent(p.code)}`;
  m += t("msgCode").replace("{code}", p.code);
  m += t("msgLink").replace("{link}", productUrl.href);
  closeModal();
  pick(m)
}

function sendOrder(c) {
  const m = pending,
    q = encodeURIComponent(m);
  if (c === "whatsapp") {
    window.open(`https://wa.me/${CH.whatsapp}?text=${q}`, "_blank", "noopener,noreferrer")
  } else {
    try {
      navigator.clipboard.writeText(m)
    } catch (e) {}
    toast(t("toast"));
    if (c === "viber") location.href = `viber://chat?number=%2B${CH.viber}`;
    else window.open(`https://ig.me/m/${CH.instagram}`, "_blank", "noopener,noreferrer")
  }
  closePicker()
}

function setLang(l) {
  lang = l;
  try {
    localStorage.setItem("f3d_lang", l)
  } catch (e) {}
  closeModal();
  apply()
}

function renderOrderGuide() {
  $("guideStrip").innerHTML = ORDER_GUIDE.map((step, index) => {
    const title = step.title[li()];
    const label = `${t("guideOpenImage").replace("{n}", index + 1)}: ${title}`;
    return `<button class="guide-thumb" type="button" data-guide-open="${index}" aria-label="${escapeHtml(label)}"><img src="${escapeHtml(window.publicImage(step.image))}" alt="" loading="lazy" decoding="async"></button>`;
  }).join("");
}

function renderGuideLightbox() {
  const step = ORDER_GUIDE[guideLightboxIndex];
  $("guideLightboxImage").src = window.publicImage(step.image);
  $("guideLightboxImage").alt = step.title[li()];
  $("guideLightboxCounter").textContent = `${t("guideStep")} ${guideLightboxIndex + 1} ${t("guideOf")} ${ORDER_GUIDE.length}`;
}

function openGuideLightbox(index, trigger) {
  guideLightboxIndex = index;
  guideLightboxTrigger = trigger;
  renderGuideLightbox();
  $("guideLightbox").showModal();
  $("guideLightboxClose").focus()
}

function moveGuideLightbox(offset) {
  guideLightboxIndex = (guideLightboxIndex + offset + ORDER_GUIDE.length) % ORDER_GUIDE.length;
  renderGuideLightbox()
}

function apply() {
  document.documentElement.lang = lang;
  document.title = t("title");
  $("metaDesc").content = t("desc");
  document.querySelectorAll("[data-i18n]").forEach(e => e.textContent = t(e.dataset.i18n));
  document.querySelectorAll("[data-i18n-ph]").forEach(e => e.placeholder = t(e.dataset.i18nPh));
  $("color").innerHTML = t("colors").map(c => `<option>${c}</option>`).join("");
  $("lang").innerHTML = LANGS.map(l => `<button class="${l===lang?"on":""}" data-language="${l}" aria-label="${l.toUpperCase()}">${l.toUpperCase()}</button>`).join("");
  $("guideLightboxClose").setAttribute("aria-label", t("close"));
  $("guideLightboxPrev").setAttribute("aria-label", t("guidePrev"));
  $("guideLightboxNext").setAttribute("aria-label", t("guideNext"));
  renderOrderGuide();
  renderFilters();
  renderCatalog()
}
document.querySelectorAll("[data-order]").forEach(a => a.addEventListener("click", event => {
  event.preventDefault();
  pick(t("msgGeneral"))
}));
document.querySelectorAll("[data-ch]").forEach(a => {
  const channel = a.dataset.ch;
  if (channel === "instagram") a.href = `https://instagram.com/${CH.instagram}`;
  else if (channel === "whatsapp") a.href = `https://wa.me/${CH.whatsapp}`;
  else if (channel === "viber") a.href = `viber://chat?number=%2B${CH.viber}`
});
$("search").addEventListener("input", renderCatalog);
$("modal").addEventListener("click", event => {
  if (event.target === event.currentTarget) closeModal();
});
$("picker").addEventListener("click", event => {
  if (event.target === event.currentTarget) closePicker();
});
const guideLightbox = $("guideLightbox");
guideLightbox.addEventListener("close", () => {
  if (guideLightboxTrigger?.isConnected) guideLightboxTrigger.focus();
  guideLightboxTrigger = null
});
guideLightbox.addEventListener("click", event => {
  if (event.target === event.currentTarget) guideLightbox.close()
});
guideLightbox.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    event.preventDefault();
    guideLightbox.close()
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    moveGuideLightbox(-1)
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    moveGuideLightbox(1)
  }
});
document.addEventListener("click", event => {
  const target = event.target.closest("[data-guide-open], [data-guide-lightbox-prev], [data-guide-lightbox-next], [data-guide-lightbox-close], [data-action], [data-open-product], [data-order-product], [data-filter], [data-language], [data-send-channel]");
  if (!target) return;

  if (target.dataset.guideOpen !== undefined) openGuideLightbox(Number(target.dataset.guideOpen), target);
  else if (target.hasAttribute("data-guide-lightbox-prev")) moveGuideLightbox(-1);
  else if (target.hasAttribute("data-guide-lightbox-next")) moveGuideLightbox(1);
  else if (target.hasAttribute("data-guide-lightbox-close")) guideLightbox.close();
  else if (target.dataset.action === "close-modal") closeModal();
  else if (target.dataset.action === "close-picker") closePicker();
  else if (target.dataset.action === "order-selected") orderProduct(selected, $("color").value, $("note").value);
  else if (target.dataset.openProduct !== undefined) openProduct(Number(target.dataset.openProduct));
  else if (target.dataset.orderProduct !== undefined) orderProduct(products[Number(target.dataset.orderProduct)]);
  else if (target.dataset.filter !== undefined) setFilter(target.dataset.filter);
  else if (target.dataset.language) setLang(target.dataset.language);
  else if (target.dataset.sendChannel) sendOrder(target.dataset.sendChannel);
});
apply();
initializeLiveCatalog();
