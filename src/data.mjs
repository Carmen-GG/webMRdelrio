// Contenido de la web. Textos recuperados de la web antigua (copias limpias)
// y reescritos. Editar aquí y ejecutar `node src/build.mjs`.

export const site = {
  name: 'Artesanos MR del Río',
  short: 'MR del Río',
  tagline: 'Como siempre, para toda la familia.',
  url: 'https://mrdelrio.com',
  address: 'Rúa do Cruceiro da Coruña, 94',
  postal: '15703 Santiago de Compostela',
  region: 'A Coruña',
  phone: '+34 981 586 703',
  phoneHref: 'tel:+34981586703',
  email: '', // pendiente de confirmar con Carmen
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=R%C3%BAa+do+Cruceiro+da+Coru%C3%B1a+94+Santiago+de+Compostela',
  social: [
    { name: 'Instagram', url: 'https://www.instagram.com/artesanos_mrdelrio_singluten' },
    { name: 'Facebook', url: 'https://www.facebook.com/mrdelrio.singluten' },
  ],
};

// Catálogo. Fichas en src/products.json, recuperadas de la web anterior:
// [categoría, nombre, descripción, vegano(1/0), peso, conservación, uso, nutrición x100g, foto, códigos "libre de"]
import { readFileSync } from 'node:fs';
const raw = JSON.parse(readFileSync(new URL('./products.json', import.meta.url), 'utf8'));

const STORAGE = {
  C4: 'Mantener congelado a -18 ºC. Una vez descongelado, no volver a congelar; conservar en lugar fresco y seco y consumir antes de 4 días.',
  C2: 'Mantener congelado a -18 ºC. Una vez descongelado, no volver a congelar; conservar en lugar fresco y seco y consumir antes de 2 días.',
  C0: 'Mantener congelado a -18 ºC. Una vez descongelado, no volver a congelar.',
  CS: 'Mantener congelado a -18 ºC. Una vez descongelado, no volver a congelar; conservar en lugar fresco y seco.',
};
// Códigos de los iconos "libre de" de la web anterior (pendiente de verificar)
const FREE = [['Glu', 'gluten'], ['Hu', 'huevo'], ['Ca', 'cacahuete'], ['So', 'soja'], ['Pro', 'proteína de leche'], ['Lac', 'lactosa'], ['Fru', 'frutos secos']];
const g = (v) => (/[a-z]/i.test(v) ? v : `${v} g`);

const products = raw.map(([cat, name, desc, vegan, weight, st, usage, n, img, free]) => ({
  cat, name, desc, vegan: !!vegan, weight, storage: STORAGE[st], usage, img,
  freeFrom: FREE.filter(([code]) => free.includes(code)).map(([, label]) => label),
  nutrition: { energy: n[0], fat: g(n[1]), sat: g(n[2]), carbs: g(n[3]), sugar: g(n[4]), protein: g(n[5]), salt: g(n[6]) },
}));

const CATS = [
  ['pan', 'Pan sin gluten', '🥖', 'Pan de cada día, tierno y esponjoso, como el de toda la vida.'],
  ['salados', 'Salados', '🥟', 'Empanadas gallegas de siempre y bases para tus pizzas caseras.'],
  ['dulces', 'Dulces', '🥐', 'Para el desayuno y la merienda: bollería esponjosa hecha a mano.'],
  ['reposteria', 'Repostería', '🎂', 'Tartas, mini tartas y brazos para celebrar sin preocupaciones.'],
  ['chocolate', 'Chocolate', '🍫', 'Un recuerdo dulce del Camino de Santiago.'],
  ['roscones', 'Roscones de Reyes', '👑', 'De temporada: el roscón de siempre, también sin gluten.'],
];
export const categories = CATS.map(([id, name, emoji, intro]) => ({ id, name, emoji, intro, items: products.filter(p => p.cat === id) }));

export const stores = [
  { name: 'Consum', detail: 'En supermercados Consum de toda España.' },
  { name: 'Lupa', detail: 'En supermercados Lupa.' },
  { name: 'E.Leclerc Salamanca', detail: 'Carbadis, Salamanca.' },
  { name: 'E.Leclerc Ciudad Real', detail: 'Eurohiper, Ciudad Real.' },
];
