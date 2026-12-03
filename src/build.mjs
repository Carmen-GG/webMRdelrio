// Genera la web estática en /public a partir de src/data.mjs.
// Uso: node src/build.mjs
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, categories, stores } from './data.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const year = new Date().getFullYear();
const esc = (s = '') => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const nav = [
  ['/', 'Inicio'],
  ['/nosotros/', 'Nosotros'],
  ['/productos/', 'Productos'],
  ['/celiaquia/', 'Celiaquía'],
  ['/donde-comprar/', 'Dónde comprar'],
  ['/contacto/', 'Contacto'],
];

const icon = {
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 5l7 7-7 7M20 12H4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

function layout({ path, title, description, body }) {
  const fullTitle = path === '/' ? `${site.name} · Panadería y pastelería artesana sin gluten` : `${title} · ${site.short}`;
  const links = nav.map(([href, label]) => `<a href="${href}"${href === path ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${site.url}${path}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0e1a5c">
<link rel="icon" href="/img/logo-mrdelrio.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/styles.css">
</head>
<body>
<a class="skip" href="#main">Saltar al contenido</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="/" aria-label="${esc(site.name)}, inicio">
      <img class="brand-logo" src="/img/logo-mrdelrio.png" alt="" width="54" height="51">
      <span class="brand-text"><strong>MR del Río</strong><small>Artesanos sin gluten · desde 1940</small></span>
    </a>
    <button class="menu-toggle" aria-expanded="false" aria-controls="site-nav">Menú</button>
    <nav id="site-nav" class="site-nav" aria-label="Principal">${links}</nav>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div>
      <img class="footer-logo" src="/img/logo-mrdelrio.png" alt="Artesanos MR del Río, desde 1940" width="110" height="103">
      <p>${esc(site.tagline)}</p>
      <p class="badge-line"><span class="badge">100% sin gluten</span></p>
    </div>
    <div>
      <p class="footer-title">Visítanos</p>
      <p>${esc(site.address)}<br>${esc(site.postal)}<br>${esc(site.region)}</p>
      <p><a href="${site.phoneHref}">${esc(site.phone)}</a></p>
    </div>
    <div>
      <p class="footer-title">Explora</p>
      <ul class="plain">${nav.slice(1).map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul>
    </div>
    <div>
      <p class="footer-title">Síguenos</p>
      <ul class="plain">${site.social.map(s => `<li><a href="${s.url}" rel="noopener" target="_blank">${s.name}</a></li>`).join('')}</ul>
    </div>
  </div>
  <div class="wrap footer-legal">
    <span>© ${year} Artesanos MR del Río</span>
    <span><a href="/aviso-legal/">Aviso legal</a> · <a href="/privacidad/">Privacidad</a> · <a href="/cookies/">Cookies</a></span>
  </div>
</footer>
<script src="/assets/site.js" defer></script>
</body>
</html>
`;
}

function page(path, opts) {
  const dir = join(root, path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), layout({ path, ...opts }));
}

const productCard = (c) => `
  <a class="cat-card" href="/productos/#${c.id}">
    <span class="cat-emoji" aria-hidden="true">${c.emoji}</span>
    <h3>${esc(c.name)}</h3>
    <p>${esc(c.intro)}</p>
    <span class="more">Ver ${c.items.length} producto${c.items.length > 1 ? 's' : ''} ${icon.arrow}</span>
  </a>`;

// ---------- Inicio ----------
page('/', {
  title: 'Inicio',
  description: 'Panadería, pastelería y empanadas artesanas 100% sin gluten en Santiago de Compostela. Obrador exclusivo sin gluten desde 2004, tradición panadera desde 1940.',
  body: `
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">Obrador artesano en Santiago de Compostela</p>
      <h1>Pan, empanadas y dulces <em>100% sin gluten</em>, como siempre.</h1>
      <p class="lead">Somos una panadería gallega con tradición desde 1940. Desde 2004 elaboramos solo productos sin gluten, a mano y en instalaciones exclusivas, para que toda la familia pueda compartir mesa.</p>
      <div class="cta-row">
        <a class="btn btn-primary" href="/productos/">Ver productos</a>
        <a class="btn btn-ghost" href="/donde-comprar/">Dónde comprar</a>
      </div>
    </div>
    <div class="hero-art" aria-hidden="true">
      ${existsSync(join(root, 'img/hero.jpg')) ? `<img class="hero-photo" src="/img/hero.jpg" alt="Logotipo de Artesanos MR del Río, desde 1940, sin gluten" width="784" height="718">` : `<div class="hero-photo hero-fallback"><img class="hero-logo" src="/img/logo-mrdelrio.png" alt=""></div>`}
      <div class="hero-stamp"><strong>100%</strong><span>sin gluten</span></div>
    </div>
  </div>
</section>

<section class="facts">
  <div class="wrap facts-grid">
    <div class="fact"><strong>100%</strong><span>sin gluten. Nada más entra en nuestro obrador.</span></div>
    <div class="fact"><strong>Cero</strong><span>riesgo de contaminación cruzada en la elaboración.</span></div>
    <div class="fact"><strong>A mano</strong><span>en la mayor parte del proceso, como en la panadería del abuelo.</span></div>
    <div class="fact"><strong>Para todos</strong><span>también opciones sin lactosa, sin huevo y veganas.</span></div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head">
      <p class="eyebrow">Nuestro obrador</p>
      <h2>Todo lo que hacemos, sin gluten</h2>
      <p>Productos aptos para celíacos e ideales para todos: buen sabor, textura esponjosa y elaboración artesanal.</p>
    </div>
    <div class="cat-grid">${categories.map(productCard).join('')}</div>
  </div>
</section>

<section class="section story">
  <div class="wrap story-grid">
    ${existsSync(join(root, 'img/obrador-2.webp')) ? `<img class="story-photo" src="/img/obrador-2.webp" alt="Masa de pan recién amasada sobre la mesa del obrador" loading="lazy" width="800" height="327">` : `<div class="story-photo story-fallback" aria-hidden="true"><strong>1940</strong><span>Panadería M. del Río</span><strong>2004</strong><span>Artesanos MR del Río, 100% sin gluten</span><strong>Hoy</strong><span>La tercera generación</span></div>`}
    <div>
      <p class="eyebrow">Nuestra historia</p>
      <h2>Tres generaciones de panaderos</h2>
      <p>La panadería M. del Río nació en 1940 de la mano de Manuel del Río y Manuela. Se hizo conocida por su pan de leña, sus empanadas, sus bizcochos y sus roscas.</p>
      <p>En 2004, a raíz de un cliente que no podía tomar gluten, nació Artesanos MR del Río: una de las primeras panificadoras de Galicia dedicada solo a productos sin gluten. Hoy su nieto continúa el oficio, uniendo lo que aprendió de sus abuelos con las técnicas actuales.</p>
      <a class="link-arrow" href="/nosotros/">Conoce nuestra historia ${icon.arrow}</a>
    </div>
  </div>
</section>

<section class="family-band">
  <img src="/img/historia.webp" alt="Niño comiendo un bocadillo de pan sin gluten" loading="lazy" width="1200" height="557">
  <div class="family-copy wrap">
    <p class="family-quote">Como siempre,<br>para toda la familia.</p>
  </div>
</section>

<section class="section">
  <div class="wrap split-cta">
    <div>
      <p class="eyebrow">Dónde encontrarnos</p>
      <h2>En tu supermercado o en nuestro obrador</h2>
      <p>Encuentra nuestros productos en supermercados Consum, Lupa y E.Leclerc, o pásate por Santiago de Compostela.</p>
    </div>
    <div class="cta-row">
      <a class="btn btn-primary" href="/donde-comprar/">Puntos de venta</a>
      <a class="btn btn-ghost" href="/contacto/">Contacto</a>
    </div>
  </div>
</section>
`,
});

// ---------- Nosotros ----------
page('/nosotros/', {
  title: 'Nosotros',
  description: 'La historia de Artesanos MR del Río: panadería gallega fundada en 1940 y obrador pionero 100% sin gluten desde 2004.',
  body: `
<section class="page-hero">
  <div class="wrap">
    <p class="eyebrow">Nosotros</p>
    <h1>Artesanos desde 1940, sin gluten desde 2004</h1>
    <p class="lead">Nuestro mayor objetivo: ofrecer el mejor servicio a nuestros clientes.</p>
  </div>
</section>
<section class="section">
  <div class="wrap prose-grid">
    <div class="prose">
      <h2>Una panadería de las de antes</h2>
      <p>La panadería M. del Río se fundó en 1940. Desde el principio fue conocida por la calidad de sus productos: el pan de leña, las empanadas, los bizcochos y sus magníficas roscas.</p>
      <p>Sus fundadores, Manuel del Río y Manuela, elaboraban cada pieza con cariño, trabajo y empeño, con un único afán: que sus clientes quedaran contentos.</p>
      <h2>El cliente que lo cambió todo</h2>
      <p>En 2004 un cliente nos pidió productos sin gluten por su intolerancia. De esa petición nació Artesanos MR del Río, una panificadora pionera en Galicia dedicada exclusivamente a productos sin gluten, que ha ayudado a impulsar este tipo de productos en toda España.</p>
      <h2>La tercera generación</h2>
      <p>Hoy el proyecto lo lleva el nieto de los fundadores. Combina lo artesano, aprendido de sus abuelos, con las nuevas tecnologías y lo que piden los clientes de hoy.</p>
      <p>Somos un equipo ágil y cercano. Trabajamos cada día para mejorar y para que quien nos elige quede satisfecho.</p>
    </div>
    <aside class="side-card">
      <img class="side-img" src="/img/obrador-1.webp" alt="Niñas merendando pan y bollería sin gluten" loading="lazy" width="800" height="575">
      <h3>Lo que nos define</h3>
      <ul class="check">
        <li>Instalaciones dedicadas solo a productos sin gluten</li>
        <li>Sin riesgo de contaminación cruzada</li>
        <li>Elaboración a mano en la mayor parte del proceso</li>
        <li>Productos sin lactosa, sin huevo y aptos para veganos</li>
        <li>Pensados para toda la familia</li>
      </ul>
    </aside>
  </div>
</section>
`,
});

// ---------- Productos ----------
const productImg = (name) => {
  const webp = name.replace(/\.(jpe?g|png)$/i, '.webp');
  if (existsSync(join(root, 'img/productos', webp))) return webp;
  if (existsSync(join(root, 'img/productos', name))) return name;
  return null;
};
const nutriRows = [
  ['energy', 'Valor energético'], ['fat', 'Grasas'], ['sat', '  de las cuales saturadas'],
  ['carbs', 'Hidratos de carbono'], ['sugar', '  de los cuales azúcares'], ['protein', 'Proteínas'], ['salt', 'Sal'],
];
const itemHtml = (it) => {
  const tags = [it.weight, it.vegan ? 'Apto para veganos' : null].filter(Boolean);
  const hasInfo = it.storage || it.usage || it.nutrition || (it.freeFrom && it.freeFrom.length);
  return `
      <li class="product">
        ${it.img && productImg(it.img) ? `<img src="/img/productos/${productImg(it.img)}" alt="${esc(it.name)} sin gluten" loading="lazy" width="600" height="450">` : `<div class="product-ph" aria-hidden="true">${it.emoji || ''}</div>`}
        <div class="product-body">
          <h3>${esc(it.name)}${it.note ? ` <span class="note">${esc(it.note)}</span>` : ''}</h3>
          ${tags.length ? `<p class="tags">${tags.map(t => `<span>${esc(t)}</span>`).join('')}</p>` : ''}
          ${it.desc ? `<p>${esc(it.desc)}</p>` : ''}
          ${hasInfo ? `<details>
            <summary>Alérgenos, conservación y nutrición</summary>
            ${it.freeFrom && it.freeFrom.length ? `<p><strong>Sin:</strong> ${esc(it.freeFrom.join(', '))}.</p>` : ''}
            ${it.storage ? `<p><strong>Conservación:</strong> ${esc(it.storage)}</p>` : ''}
            ${it.usage ? `<p><strong>Cómo consumir:</strong> ${esc(it.usage)}</p>` : ''}
            ${it.nutrition ? `<table class="nutri"><caption>Por cada 100 g</caption><tbody>${nutriRows.filter(([k]) => it.nutrition[k]).map(([k, l]) => `<tr${l.startsWith('  ') ? ' class="sub"' : ''}><th scope="row">${esc(l.trim())}</th><td>${esc(it.nutrition[k])}</td></tr>`).join('')}</tbody></table>` : ''}
          </details>` : ''}
        </div>
      </li>`;
};

page('/productos/', {
  title: 'Productos sin gluten',
  description: 'Catálogo de Artesanos MR del Río: pan, empanadas, bollería, tartas, chocolate y roscones de Reyes, todo sin gluten y elaborado artesanalmente.',
  body: `
<section class="page-hero">
  <div class="wrap">
    <p class="eyebrow">Catálogo</p>
    <h1>Productos sin gluten</h1>
    <p class="lead">Todo lo que sale de nuestro obrador es sin gluten. Si buscas algo concreto o tienes dudas sobre alérgenos, <a href="/contacto/">escríbenos</a>.</p>
    <nav class="chips" aria-label="Categorías">${categories.map(c => `<a href="#${c.id}">${c.emoji} ${esc(c.name)}</a>`).join('')}</nav>
  </div>
</section>
${categories.map(c => `
<section class="section cat-section" id="${c.id}">
  <div class="wrap">
    <div class="section-head left">
      <h2><span aria-hidden="true">${c.emoji}</span> ${esc(c.name)}</h2>
      <p>${esc(c.intro)}</p>
    </div>
    <ul class="product-grid">${c.items.map(it => itemHtml({ emoji: c.emoji, ...it })).join('')}
    </ul>
  </div>
</section>`).join('')}
`,
});

// ---------- Celiaquía ----------
page('/celiaquia/', {
  title: 'Qué es la celiaquía',
  description: 'Información básica sobre la enfermedad celíaca y el gluten, explicada por Artesanos MR del Río.',
  body: `
<section class="page-hero">
  <div class="wrap">
    <p class="eyebrow">Información</p>
    <h1>Celiaquía y gluten</h1>
    <p class="lead">Lo básico que conviene saber, explicado de forma sencilla.</p>
  </div>
</section>
<section class="section">
  <div class="wrap prose-grid">
    <div class="prose">
      <h2>¿Qué es la celiaquía?</h2>
      <p>La enfermedad celíaca es una afección autoinmune que daña el revestimiento del intestino delgado. El daño se produce como reacción al comer gluten.</p>
      <p>En las personas celíacas, el gluten provoca una inflamación que atrofia las vellosidades del intestino. Eso hace que el cuerpo absorba mal los nutrientes.</p>
      <p>No todas las reacciones al gluten son iguales: hay personas con alergia al gluten y personas con predisposición genética a no tolerarlo, que es la celiaquía. Esta última tiene síntomas más graves y se asocia a otras enfermedades.</p>
      <p>En ambos casos, eliminar por completo el gluten de la dieta basta para controlar la enfermedad.</p>
      <h2>¿Qué es el gluten?</h2>
      <p>El gluten es un conjunto de proteínas presente en el trigo, la cebada, el centeno y, posiblemente, la avena. Da elasticidad a las masas, por eso está en muchísimos panes y dulces.</p>
      <p class="callout">Se calcula que alrededor del 1% de la población es celíaca, y que seis de cada siete personas celíacas aún no lo saben.</p>
      <p class="small">Esta información es divulgativa y no sustituye el consejo médico. Si sospechas que eres celíaco, consulta a tu médico antes de retirar el gluten de tu dieta.</p>
    </div>
    <aside class="side-card">
      <img class="side-img" src="/img/obrador-3.webp" alt="Niños sonrientes señalando hacia arriba" loading="lazy" width="800" height="297">
      <h3>¿Por qué un obrador exclusivo?</h3>
      <p>Para una persona celíaca, unas migas bastan para hacer daño. Por eso en nuestras instalaciones solo se elaboran productos sin gluten: así no hay riesgo de contaminación cruzada.</p>
      <a class="btn btn-primary" href="/productos/">Ver productos</a>
    </aside>
  </div>
</section>
`,
});

// ---------- Dónde comprar ----------
page('/donde-comprar/', {
  title: 'Dónde comprar',
  description: 'Puntos de venta de Artesanos MR del Río: supermercados Consum, Lupa y E.Leclerc, y nuestro obrador en Santiago de Compostela.',
  body: `
<section class="page-hero">
  <div class="wrap">
    <p class="eyebrow">Puntos de venta</p>
    <h1>Dónde comprar</h1>
    <p class="lead">Encuentra nuestros productos en estos supermercados. Si no los ves en tu tienda, <a href="/contacto/">pregúntanos</a>.</p>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <ul class="store-grid">
      ${stores.map(s => `<li class="store"><h3>${esc(s.name)}</h3><p>${esc(s.detail)}</p></li>`).join('')}
    </ul>
  </div>
</section>
<section class="section">
  <div class="wrap split-cta">
    <div>
      <h2>Nuestro obrador</h2>
      <p>${esc(site.address)}, ${esc(site.postal)} (${esc(site.region)})</p>
    </div>
    <div class="cta-row">
      <a class="btn btn-primary" href="${site.mapsUrl}" target="_blank" rel="noopener">Cómo llegar</a>
      <a class="btn btn-ghost" href="${site.phoneHref}">Llamar</a>
    </div>
  </div>
</section>
`,
});

// ---------- Contacto ----------
page('/contacto/', {
  title: 'Contacto',
  description: 'Contacta con Artesanos MR del Río en Santiago de Compostela: dirección, teléfono y redes sociales.',
  body: `
<section class="page-hero">
  <div class="wrap">
    <p class="eyebrow">Contacto</p>
    <h1>Hablemos</h1>
    <p class="lead">¿Quieres hacer un pedido, distribuir nuestros productos o tienes una duda sobre alérgenos? Estamos encantados de ayudarte.</p>
  </div>
</section>
<section class="section">
  <div class="wrap contact-grid">
    <a class="contact-card" href="${site.phoneHref}">${icon.phone}<h3>Teléfono</h3><p>${esc(site.phone)}</p></a>
    <a class="contact-card" href="${site.mapsUrl}" target="_blank" rel="noopener">${icon.pin}<h3>Dirección</h3><p>${esc(site.address)}<br>${esc(site.postal)}<br>${esc(site.region)}</p></a>
    ${site.email ? `<a class="contact-card" href="mailto:${site.email}">${icon.mail}<h3>Correo</h3><p>${esc(site.email)}</p></a>` : ''}
  </div>
</section>
`,
});

// ---------- Legales ----------
const legal = (path, title, html) => page(path, {
  title, description: `${title} de ${site.name}.`,
  body: `<section class="page-hero"><div class="wrap"><h1>${title}</h1></div></section>
<section class="section"><div class="wrap prose">${html}</div></section>`,
});

legal('/aviso-legal/', 'Aviso legal', `
<p class="callout">Pendiente: completar con los datos fiscales del titular (razón social, NIF y datos registrales).</p>
<h2>Titular del sitio web</h2>
<p>Artesanos MR del Río · ${esc(site.address)}, ${esc(site.postal)} (${esc(site.region)}) · Teléfono ${esc(site.phone)}.</p>
<h2>Uso del sitio</h2>
<p>Este sitio es informativo. Los textos, imágenes y marcas que aparecen pertenecen a Artesanos MR del Río y no pueden reproducirse sin autorización.</p>
<h2>Responsabilidad</h2>
<p>Revisamos la información con cuidado, pero puede contener errores o no estar actualizada. Para información sobre alérgenos de un producto concreto, consulta siempre la etiqueta o contacta con nosotros.</p>`);

legal('/privacidad/', 'Política de privacidad', `
<p>Este sitio web no tiene formularios ni recoge datos personales. Si nos escribes o llamas, usaremos tus datos solo para responderte y gestionar nuestra relación comercial.</p>
<p>Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a Artesanos MR del Río, ${esc(site.address)}, ${esc(site.postal)} (${esc(site.region)}). También puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).</p>`);

legal('/cookies/', 'Política de cookies', `
<p>Este sitio web no utiliza cookies propias ni de terceros para analítica o publicidad.</p>
<p>Las fuentes tipográficas se cargan desde Google Fonts, que puede registrar datos técnicos de la conexión (como la dirección IP) según su propia política de privacidad.</p>`);

// ---------- 404 ----------
writeFileSync(join(root, '404.html'), layout({
  path: '/404', title: 'Página no encontrada', description: 'Página no encontrada.',
  body: `<section class="page-hero"><div class="wrap"><p class="eyebrow">Error 404</p><h1>Esta página no existe</h1><p class="lead">Puede que haya cambiado de sitio con la nueva web.</p><div class="cta-row"><a class="btn btn-primary" href="/">Ir al inicio</a><a class="btn btn-ghost" href="/productos/">Ver productos</a></div></div></section>`,
}));

console.log('Web generada en', root);
