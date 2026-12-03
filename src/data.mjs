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

// Catálogo. `desc` se completa con los textos de cada ficha antigua.
export const categories = [
  {
    id: 'pan', name: 'Pan sin gluten', emoji: '🥖',
    intro: 'Pan de cada día, tierno por dentro y con corteza, como el de toda la vida.',
    items: [
      {
        name: 'Baguettina', img: '030101-Baguettina.jpg', weight: '100 g', vegan: true,
        desc: 'Pan suave y delicioso en formato individual, ideal para bocadillos y meriendas.',
        storage: 'Mantener congelado a -18 ºC. Una vez descongelado, no volver a congelar; conservar en lugar fresco y seco y consumir antes de 4 días.', usage: 'Descongelar dentro del envase a temperatura ambiente 20 minutos. Opcional: hornear congelado dentro del envase 5 minutos a 200 ºC.',
        nutrition: { energy: '1296 kJ / 306 kcal', fat: '3,4 g', sat: '0,5 g', carbs: '68,0 g', sugar: '1,7 g', protein: '0,6 g', salt: '1,4 g' },
      },
      {
        name: 'Mini bocata', img: '030102-Mini-Bocata.jpg', weight: '40 g', vegan: true,
        desc: 'Pan suave en formato individual, perfecto para las meriendas de pequeños y mayores.',
        storage: 'Mantener congelado a -18 ºC. Una vez descongelado, no volver a congelar; conservar en lugar fresco y seco y consumir antes de 4 días.', usage: 'Descongelar dentro del envase a temperatura ambiente 20 minutos. Opcional: hornear congelado, fuera del envase, 5 minutos a 200 ºC.',
        nutrition: { energy: '1340 kJ / 317 kcal', fat: '5,44 g', sat: '0,9 g', carbs: '66,3 g', sugar: '1,8 g', protein: '0,6 g', salt: '0,9 g' },
      },
      { name: 'Bollo 60 g' },
      { name: 'Bollo 80 g' },
      {
        name: 'Pan de molde', img: '030105-Pan-de-Molde.jpg', weight: '300 g',
        desc: 'Pan de molde de textura suave y esponjosa, para tus mejores sándwiches.',
        storage: 'Mantener congelado a -18 ºC. Una vez descongelado, no volver a congelar; conservar en lugar fresco y seco y consumir antes de 4 días.', usage: 'Descongelar dentro del envase a temperatura ambiente 20 minutos.',
        nutrition: { energy: '1130 kJ / 267 kcal', fat: '4,9 g', sat: '0,7 g', carbs: '54,5 g', sugar: '1,9 g', protein: '1,1 g', salt: '1,2 g' },
      },
      { name: 'Pan de payés' },
    ],
  },
  {
    id: 'salados', name: 'Salados', emoji: '🥟',
    intro: 'Empanadas gallegas de siempre y bases para tus pizzas caseras.',
    items: [
      { name: 'Empanada de carne' },
      { name: 'Empanada de pollo' },
      { name: 'Empanada de atún' },
      { name: 'Mini empanada de carne' },
      { name: 'Mini empanada de pollo' },
      { name: 'Mini empanada de atún' },
      { name: 'Bases de pizza' },
    ],
  },
  {
    id: 'dulces', name: 'Dulces', emoji: '🥐',
    intro: 'Para el desayuno y la merienda: bollería esponjosa hecha a mano.',
    items: [
      { name: 'Napolitana de chocolate' },
      { name: 'Croissant' },
      { name: 'Churros' },
      { name: 'Magdalenas de azúcar' },
      { name: 'Magdalenas de chocolate' },
      { name: 'Plum-cake' },
    ],
  },
  {
    id: 'reposteria', name: 'Repostería', emoji: '🎂',
    intro: 'Tartas, mini tartas y brazos para celebrar sin preocupaciones.',
    items: [
      { name: 'Tarta Selva Negra', note: '450 g y 900 g' },
      { name: 'Tarta San Marcos', note: '450 g y 900 g' },
      { name: 'Tarta de almendra', note: '400 g' },
      { name: 'Mini tarta San Marcos', note: '90 g' },
      { name: 'Mini tarta Selva Negra', note: '90 g' },
      { name: 'Brazo de bombón' },
      { name: 'Brazo de trufa y yema tostada' },
      { name: 'Brazo de crema' },
    ],
  },
  {
    id: 'chocolate', name: 'Chocolate', emoji: '🍫',
    intro: 'Un recuerdo dulce del Camino de Santiago.',
    items: [
      { name: 'O Bastón do Peregrino' },
    ],
  },
  {
    id: 'roscones', name: 'Roscones de Reyes', emoji: '👑',
    intro: 'De temporada: el roscón de siempre, también para quien no puede tomar gluten.',
    items: [
      { name: 'Roscón de Reyes' },
      { name: 'Roscón de Reyes con nata' },
      { name: 'Roscón de Reyes con trufa' },
    ],
  },
];

export const stores = [
  { name: 'Consum', detail: 'En supermercados Consum de toda España.' },
  { name: 'Lupa', detail: 'En supermercados Lupa.' },
  { name: 'E.Leclerc Salamanca', detail: 'Carbadis, Salamanca.' },
  { name: 'E.Leclerc Ciudad Real', detail: 'Eurohiper, Ciudad Real.' },
];
