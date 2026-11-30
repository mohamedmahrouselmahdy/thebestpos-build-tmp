/**
 * Demo data for screenshots only (`?promo=1` with `VITE_E2E=1`): an Egyptian shop on top of the fake
 * backend. It never ships in the app and never touches a real database.
 */
import { CATEGORIES, PRODUCTS as FAKE } from "./fake-backend";

const FOOD = new URLSearchParams(window.location.search).get("activity") === "food_service";

const NAMES: Record<string, string> = {
  "Supérette El Amel": "سوبر ماركت النور",
  "Amine Benali": "أحمد السيد",
  Amine: "أحمد",
  Yacine: "محمود",
  Benali: "السيد",
  '"T1"': '"طاولة 1"',
  '"T2"': '"طاولة 2"',
  '"T3"': '"طاولة 3"',
  '"T4"': '"طاولة 4"',
  Terrasse: "التراس",
  Comptoir: "الكاونتر",
  "Salle": "الصالة",
  "Semoule moyenne 1 kg": "أرز مصري 1 كجم",
  "Medium semolina 1 kg": "أرز مصري 1 كجم",
  "Eau minérale 1,5 L": "مياه معدنية 1.5 لتر",
  "Mineral water 1.5 L": "مياه معدنية 1.5 لتر",
  "Lait UHT 1 L": "لبن جهينة 1 لتر",
  "UHT milk 1 L": "لبن جهينة 1 لتر",
  "Huile 5 L": "زيت عباد الشمس 1 لتر",
  "Oil 5 L": "زيت عباد الشمس 1 لتر",
  "Sucre 1 kg": "سكر 1 كجم",
  "Sugar 1 kg": "سكر 1 كجم",
  "Café moulu 250 g": "قهوة 250 جم",
  "Ground coffee 250 g": "قهوة 250 جم",
  "Pâtes 500 g": "مكرونة 400 جم",
  "Pasta 500 g": "مكرونة 400 جم",
  "Thé vert 500 g": "شاي العروسة 250 جم",
  "Green tea 500 g": "شاي العروسة 250 جم",
  "Jus d'orange 1 L": "عصير برتقال 1 لتر",
  "Orange juice 1 L": "عصير برتقال 1 لتر",
  "Yaourt nature": "زبادي",
  "Plain yoghurt": "زبادي",
  "Savon 125 g": "صابون 125 جم",
  "Soap 125 g": "صابون 125 جم",
  "Eau de Javel 1 L": "كلور 1 لتر",
  "Bleach 1 L": "كلور 1 لتر",
};
const SUPER: Record<string, [string, number, number]> = {
  "p-semoule": ["أرز مصري 1 كجم", 3800, 31],
  "p-eau": ["مياه معدنية 1.5 لتر", 700, 96],
  "p-lait": ["لبن جهينة 1 لتر", 4500, 42],
  "p-huile": ["زيت عباد الشمس 1 لتر", 8500, 18],
  "p-sucre": ["سكر 1 كجم", 3000, 55],
  "p-cafe": ["قهوة 250 جم", 9500, 12],
  "p-pates": ["مكرونة 400 جم", 1400, 120],
  "p-the": ["شاي العروسة 250 جم", 6500, 27],
  "p-jus": ["عصير برتقال 1 لتر", 2800, 40],
  "p-yaourt": ["زبادي", 1000, 80],
  "p-savon": ["صابون 125 جم", 1800, 64],
  "p-javel": ["كلور 1 لتر", 2200, 9],
};
const CAFE: Record<string, [string, number, number]> = {
  "p-semoule": ["ساندوتش فول", 1000, 60],
  "p-huile": ["ساندوتش فلافل", 800, 60],
  "p-sucre": ["ساندوتش شاورما فراخ", 6500, 40],
  "p-cafe": ["كريب بالجبنة", 5500, 30],
  "p-pates": ["بيتزا مارجريتا", 8500, 25],
  "p-the": ["برجر لحم", 9500, 30],
  "p-eau": ["مياه معدنية", 700, 96],
  "p-jus": ["عصير برتقال طازج", 3000, 50],
  "p-lait": ["أم علي", 4500, 20],
  "p-yaourt": ["رز بلبن", 2500, 25],
  "p-savon": ["بطاطس مقلية", 2000, 80],
  "p-javel": ["سلطة", 1500, 40],
};
const PRODUCTS = FOOD ? CAFE : SUPER;
const ARABIC_OLD: Record<string, string> = {};
if (FOOD && new URLSearchParams(window.location.search).get("promo") === "1") {
  const catNames: Record<string, string> = { "c-grocery": "ساندوتشات وأطباق", "c-drinks": "مشروبات", "c-dairy": "حلويات", "c-hygiene": "إضافات" };
  for (const c of CATEGORIES) {
    const n = catNames[c.id];
    if (n) {
      c.nameAr = n;
      c.nameFr = n;
      c.nameEn = n;
    }
  }
}
const ON = new URLSearchParams(window.location.search).get("promo") === "1";
for (const p of ON ? FAKE : []) {
  const d = PRODUCTS[p.id];
  if (d) {
    p.nameAr = d[0];
    p.nameFr = d[0];
    p.nameEn = d[0];
    p.sellPrice = d[1];
  }
}

const swapNames = (value: unknown): unknown => {
  let text = JSON.stringify(value);
  for (const [from, to] of Object.entries(NAMES)) text = text.split(from).join(to);
  return JSON.parse(text);
};

const fix = (node: unknown): unknown => {
  if (Array.isArray(node)) return node.map(fix);
  if (node && typeof node === "object") {
    const o = { ...(node as Record<string, unknown>) };
    const id = (o.id ?? o.productId) as string | undefined;
    const p = id ? PRODUCTS[id] : undefined;
    if (p) {
      o.nameAr = p[0];
      o.nameFr = p[0];
      o.nameEn = p[0];
      if ("sellPrice" in o) o.sellPrice = p[1];
    }
    for (const k of Object.keys(o)) if (o[k] && typeof o[k] === "object") o[k] = fix(o[k]);
    return o;
  }
  return node;
};

const levels = () =>
  Object.entries(PRODUCTS).map(([id, [name, price, qty]]) => ({
    productId: id,
    reference: id.slice(2).toUpperCase(),
    nameAr: name,
    nameFr: name,
    nameEn: name,
    unitCode: "unit",
    locationId: "loc-main",
    qty: qty * 1000,
    minQty: 10_000,
    costPrice: Math.round(price * 0.8),
    costValue: Math.round(price * 0.8 * qty),
    sellPrice: price,
    retailValue: price * qty,
    archived: false,
  }));

const hits = () =>
  Object.entries(PRODUCTS).map(([id, [name, price, qty]]) => ({
    id,
    reference: id.slice(2).toUpperCase(),
    nameAr: name,
    nameFr: name,
    nameEn: name,
    kind: "piece",
    categoryId: id === "p-eau" || id === "p-jus" ? "c-drinks" : id === "p-lait" || id === "p-yaourt" ? "c-dairy" : id === "p-savon" || id === "p-javel" ? "c-hygiene" : "c-grocery",
    unitCode: "unit",
    sellPrice: price,
    barcode: `62230000${id.length}${price}`,
    stock: qty * 1000,
    image: null,
    archived: false,
    availableAtTill: true,
  }));

const sold = Object.entries(PRODUCTS).map(([id, [name, price]], i) => ({ id, name, price, qty: 6 + ((i * 7) % 23) }));
const view = (kind: string, from: string, to: string, labels: string[], cols: { key: string; kind: string; tag?: string }[], rows: (string | number | null)[][], totals: (string | number | null)[] | null, title: string) => ({
  report: { kind, from, to, table: { columns: cols, rows, totals }, chart: null, truncated: false },
  title,
  subtitle: `${from} → ${to}`,
  labels,
  tagLabels: { cash: "نقدي", card: "بطاقة", wallet: "محفظة إلكترونية", credit: "آجل" },
});

const INFOS = [
  ["sales_by_product", "sales", "المبيعات حسب الصنف"],
  ["top_products", "sales", "الأصناف الأكثر مبيعاً"],
  ["sales_by_method", "sales", "المبيعات حسب طريقة الدفع"],
];

export function promoOverride(cmd: string, args: Record<string, unknown>, next: () => unknown): unknown {
  switch (cmd) {
    case "products_catalog":
    case "products_grid":
    case "products_search":
      return hits();
    case "stock_levels_view":
      return levels();
    case "reports_catalog":
      return INFOS.map(([kind, group, title]) => ({ kind, group, title, groupTitle: "المبيعات", filters: [], dated: true, requiredFilter: null, allowed: true }));
    case "reports_run": {
      const r = args.request as { kind: string; from: string; to: string };
      if (r.kind === "sales_by_method") {
        const rows = [["نقدي", 41, 1_842_500], ["بطاقة", 12, 653_000], ["محفظة إلكترونية", 9, 318_500]];
        return view(r.kind, r.from, r.to, ["طريقة الدفع", "عدد الفواتير", "الإجمالي"], [{ key: "m", kind: "text" }, { key: "n", kind: "int" }, { key: "t", kind: "money" }], rows, [null, 62, 2_814_000], "المبيعات حسب طريقة الدفع");
      }
      const rows = sold.map((s) => [s.name, s.qty * 1000, s.qty * s.price]);
      const total = rows.reduce((a, r) => a + (r[2] as number), 0);
      return view(r.kind, r.from, r.to, ["الصنف", "الكمية", "الإجمالي"], [{ key: "p", kind: "text" }, { key: "q", kind: "qty" }, { key: "t", kind: "money" }], rows, [null, null, total], r.kind === "top_products" ? "الأصناف الأكثر مبيعاً" : "المبيعات حسب الصنف");
    }
    default: {
      const out = next();
      void ARABIC_OLD;
      return out instanceof Promise ? out.then((v) => fix(swapNames(v))) : fix(swapNames(out));
    }
  }
}
