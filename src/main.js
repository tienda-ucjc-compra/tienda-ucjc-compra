
import { REBAJAS, PRECIOS_GBP, precioRebajado, rebajaDe } from './rebajas.js';

const EVT_ADD = 'ucjc:descubrimiento:anadir-al-carrito@1';
const EVT_SES = 'ucjc:identidad:sesion-cambiada@1';
const EVT_PED = 'ucjc:compra:pedido-confirmado@1';
// pedido-confirmado@2: como @1 pero con moneda (obligatoria) y campaña (opcional).
// Se emite junto al @1, que sigue vigente: hay variantes de Datos que solo escuchan @1.
// Va el último el @2: Datos B escucha los dos y, con el mismo pedidoId, se queda con el último total
// que le llega. Si el último fuera el @1, enseñaría los euros con la moneda del @2.
const EVT_PED2 = 'ucjc:compra:pedido-confirmado@2';
const EVT_CAMPANA = 'ucjc:descubrimiento:campana-cambiada@1';
const EVT_MONEDA = 'ucjc:descubrimiento:moneda-cambiada@1';
// Contratos firmados el 09/12
const EVT_CARRITO = 'ucjc:compra:carrito-cambiado@1';
const EVT_CHECKOUT = 'ucjc:compra:checkout-iniciado@1';
const EVT_PREFERENCIAS = 'ucjc:identidad:preferencias-cambiadas@1';
const EVT_SELECCION = 'ucjc:descubrimiento:seleccion-cambiada@1';
const EVT_PEDIDOS = 'ucjc:datos:lista-pedidos-cambiada@1';
// Contratos firmados el 14/12 (carrito mono-moneda, Opción A): una línea por productoId.
// anadir-al-carrito@2 y lista-pedidos-cambiada@2 se escuchan; carrito-cambiado@2 se emite
// junto al @1, que sigue vigente para quien solo escucha @1.
const EVT_ADD2 = 'ucjc:descubrimiento:anadir-al-carrito@2';
const EVT_CARRITO2 = 'ucjc:compra:carrito-cambiado@2';
const EVT_PEDIDOS2 = 'ucjc:datos:lista-pedidos-cambiada@2';
const CAUSAS_LISTA = ['carga', 'pedido', 'logout', 'login'];

// Contrato preferencias-cambiadas@1: textos del carrito y del checkout por idioma.
// Un idioma sin traducción se ve en español.
const TEXTOS = {
  es: {
    titulo: 'Compra',
    rebaja: 'Los precios del carrito ya llevan la rebaja',
    sesion: 'Sesión:',
    sinSesion: 'Inicio de sesión necesario para realizar el pedido',
    vacio: 'Tu carrito está vacío. Añade productos desde Descubrimiento.',
    total: 'Total:',
    tramitar: 'Tramitar pedido',
    confirmar: 'Confirmar pedido',
    volver: 'Volver al carrito',
    vaciar: 'Vaciar',
    resumen: (n) => `Revisa tu pedido antes de confirmarlo (unidades: ${n})`,
    quitarUna: 'Quitar una',
    anadirUna: 'Añadir una',
    eliminar: 'Eliminar del carrito',
    anadido: (nombre) => `Añadido: ${nombre}`,
    eliminado: (nombre) => `Eliminado: ${nombre}`,
    vaciado: 'Carrito vacío',
    confirmado: (id, total) => `Pedido ${id} confirmado (${total})`,
    viendo: 'Estás viendo:',
    yaTienes: (n) => `Ya tienes ${n} en el carrito`,
    pedidos: (n) => `Pedidos en Mis pedidos: ${n}`,
    registrado: (id) => `El pedido ${id} ya está en Mis pedidos`,
  },
  en: {
    titulo: 'Cart',
    rebaja: 'Cart prices already include the discount',
    sesion: 'Signed in as:',
    sinSesion: 'Sign in to place your order',
    vacio: 'Your cart is empty. Add products from the catalogue.',
    total: 'Total:',
    tramitar: 'Checkout',
    confirmar: 'Place order',
    volver: 'Back to cart',
    vaciar: 'Empty cart',
    resumen: (n) => `Review your order before placing it (items: ${n})`,
    quitarUna: 'Remove one',
    anadirUna: 'Add one',
    eliminar: 'Remove from cart',
    anadido: (nombre) => `Added: ${nombre}`,
    eliminado: (nombre) => `Removed: ${nombre}`,
    vaciado: 'Cart emptied',
    confirmado: (id, total) => `Order ${id} placed (${total})`,
    viendo: 'You are viewing:',
    yaTienes: (n) => `You already have ${n} in your cart`,
    pedidos: (n) => `Orders in My orders: ${n}`,
    registrado: (id) => `Order ${id} is now in My orders`,
  },
  lt: {
    titulo: 'Krepšelis',
    rebaja: 'Krepšelio kainos jau su nuolaida',
    sesion: 'Prisijungęs:',
    sinSesion: 'Norėdami užsakyti, prisijunkite',
    vacio: 'Krepšelis tuščias. Įdėkite prekių iš katalogo.',
    total: 'Iš viso:',
    tramitar: 'Pirkti',
    confirmar: 'Patvirtinti užsakymą',
    volver: 'Grįžti į krepšelį',
    vaciar: 'Ištuštinti',
    resumen: (n) => `Peržiūrėkite užsakymą prieš patvirtindami (vienetų: ${n})`,
    quitarUna: 'Sumažinti',
    anadirUna: 'Padidinti',
    eliminar: 'Pašalinti iš krepšelio',
    anadido: (nombre) => `Įdėta: ${nombre}`,
    eliminado: (nombre) => `Pašalinta: ${nombre}`,
    vaciado: 'Krepšelis ištuštintas',
    confirmado: (id, total) => `Užsakymas ${id} patvirtintas (${total})`,
    viendo: 'Žiūrite:',
    yaTienes: (n) => `Krepšelyje jau turite: ${n}`,
    pedidos: (n) => `Užsakymų sąraše: ${n}`,
    registrado: (id) => `Užsakymas ${id} jau jūsų užsakymų sąraše`,
  },
};

// Contrato moneda-cambiada@1: Descubrimiento avisa de la moneda del catálogo (EUR, USD o GBP).
// Los precios siguen llegando en euros por anadir-al-carrito@1, así que el carrito los convierte
// para enseñarlos en la moneda del catálogo. USD usa el mismo tipo que el catálogo de Descubrimiento
// (19,99 € -> 21,99 $); GBP no lo usa ningún catálogo todavía y queda con un tipo provisional.
const TASAS = { EUR: 1, USD: 1.1, GBP: 0.85 };
const redondear = (n) => Math.round(n * 100) / 100;
// En libras se usa el precio del catálogo por defecto cuando se conoce (normal o rebajado);
// para el resto, el tipo de cambio.
// `librasPorTasa`: el catálogo que hay en la tienda no usa esa tabla, sino el tipo de cambio.
const convertir = (euros, moneda, productoId, librasPorTasa = false) => {
  const libras = moneda === 'GBP' && !librasPorTasa ? PRECIOS_GBP[productoId] : undefined;
  if (libras !== undefined) {
    const original = REBAJAS[productoId].precioOriginal;
    if (euros === original) return libras;
    const rebaja = rebajaDe(productoId, euros);
    if (rebaja) return precioRebajado(libras, rebaja.descuento);
  }
  return redondear(euros * TASAS[moneda]);
};
// Al revés: un precio recibido en la moneda del catálogo (anadir-al-carrito@2) vuelve a euros,
// que es lo que guarda el carrito. Si el precio es el de un producto conocido (normal o rebajado) se
// usa el euro exacto; si no, se deshace el tipo de cambio.
const eurosConocidos = (precio, moneda, productoId, librasPorTasa) => {
  const r = REBAJAS[productoId];
  if (!r) return undefined;
  const candidatos = [r.precioOriginal, ...r.descuentos.map((d) => precioRebajado(r.precioOriginal, d))];
  return candidatos.find((c) => convertir(c, moneda, productoId, librasPorTasa) === precio);
};
const aEuros = (precio, moneda, productoId, librasPorTasa) => {
  if (moneda === 'EUR') return precio;
  return eurosConocidos(precio, moneda, productoId, librasPorTasa) ?? redondear(precio / TASAS[moneda]);
};
const formatear = (importe, moneda) => {
  const n = importe.toFixed(2);
  if (moneda === 'USD') return `$${n}`;
  if (moneda === 'GBP') return `£${n}`;
  return `${n} €`;
};

// Contrato ucjc-presentacion-campus@1 (regla 7): dentro de la tienda el shell deja window.ucjcCampus
// con version '1'. Si no está (por ejemplo en la demo del repo), la pieza funciona igual con window.
const campus = () => (window.ucjcCampus?.version === '1' ? window.ucjcCampus : null);

function emitir(nombre, detail) {
  const c = campus();
  if (c) c.emitir(nombre, detail);
  else window.dispatchEvent(new CustomEvent(nombre, { detail }));
}

// Devuelve la función que deja de escuchar, igual que ucjcCampus.escuchar (regla 6)
function escuchar(nombre, manejador) {
  const c = campus();
  if (c) return c.escuchar(nombre, manejador);
  window.addEventListener(nombre, manejador);
  return () => window.removeEventListener(nombre, manejador);
}

// los textos que llegan por eventos se escapan antes de meterlos en el HTML
const escapar = (t) =>
  String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const css = `
  /* Contrato ucjc-presentacion-campus@1: color, tipografía, radios y espaciados salen de las variables
     --ucjc-* del shell (llegan al Shadow DOM por herencia). Los valores tras la coma son la reserva,
     los mismos que comun/campus.css, por si la pieza se abre fuera de la tienda. */
  :host { display:block; font-family:var(--ucjc-font-sans, "Segoe UI", sans-serif); font-size:15px; line-height:1.45; color:var(--ucjc-ink, #1a242c); }
  .box { background:var(--ucjc-panel, #fbfcfb); border:1px solid var(--ucjc-edge, #d9e1dd); border-radius:var(--ucjc-radius, 6px); padding:var(--ucjc-space, 0.75rem) var(--ucjc-space-lg, 1.25rem); }
  h2 { margin:0 0 .35rem; font-family:var(--ucjc-font-display, Georgia, serif); font-size:1.1rem; color:var(--ucjc-brand, #0b3d4a); }
  .meta { color:var(--ucjc-muted, #5a6a76); font-size:.85rem; margin-bottom:var(--ucjc-space, 0.75rem); }
  ul { margin:.4rem 0 .8rem; padding-left:1.1rem; }
  li { margin:.2rem 0; }
  li.linea { list-style:none; display:grid; grid-template-columns:minmax(0,1fr) auto auto auto; gap:.2rem .9rem; align-items:start; margin:.55rem 0; }
  /* en una pieza estrecha (móvil) el nombre ocupa su propia fila y debajo van precio, subtotal y botones */
  .box { container-type:inline-size; }
  @container (max-width: 28rem) {
    li.linea { grid-template-columns:minmax(0,1fr) auto auto; }
    li.linea .nombre { grid-column:1 / -1; }
    li.linea .unit { text-align:left; }
  }
  ul.lineas { padding-left:0; }
  .nombre { word-break:break-word; }
  .unit { text-align:right; white-space:nowrap; }
  .tachado { display:block; text-decoration:line-through; color:var(--ucjc-muted, #5a6a76); }
  .desc { color:var(--ucjc-warn, #8a3a3a); font-weight:700; }
  .dto { background:var(--ucjc-warn, #8a3a3a); color:var(--ucjc-panel, #fbfcfb); font-weight:700; font-size:.8rem; border-radius:var(--ucjc-radius, 6px); padding:0 .3rem; margin-left:.35rem; }
  .ctrl { display:flex; gap:.25rem; align-items:center; }
  .cant { min-width:1.6rem; text-align:center; font-weight:700; }
  .ctrl button { padding:.1rem .5rem; min-width:1.8rem; background:var(--ucjc-mist, #e6ece8); color:var(--ucjc-ink, #1a242c); }
  .ctrl button.quitar { background:transparent; color:var(--ucjc-warn, #8a3a3a); font-weight:700; }
  .sub { text-align:right; font-weight:700; white-space:nowrap; }
  .total { color:var(--ucjc-brand, #0b3d4a); }
  .row { display:flex; flex-wrap:wrap; gap:.5rem; align-items:center; }
  button { font:inherit; border:0; border-radius:var(--ucjc-radius, 6px); padding:.45rem .85rem; cursor:pointer; background:var(--ucjc-brand, #0b3d4a); color:var(--ucjc-panel, #fbfcfb); }
  button:hover:not(:disabled) { background:var(--ucjc-brand-bright, #146b7a); }
  button.sec { background:var(--ucjc-mist, #e6ece8); color:var(--ucjc-ink, #1a242c); }
  button.sec:hover:not(:disabled) { background:var(--ucjc-edge, #d9e1dd); }
  button:disabled { opacity:.45; cursor:not-allowed; }
  .anuncio { position:absolute; width:1px; height:1px; margin:-1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; }
  h2:focus:not(:focus-visible) { outline:none; }
  .ok { color:var(--ucjc-leaf, #2f6f4e); font-size:.85rem; min-height:1.2em; }

  /* modo Black Friday: se activa al recibir campana-cambiada@1 con activa=true.
     Fondo de tinta y textos de panel; los acentos se mezclan desde las variables con color-mix. */
  .box.bf { background:var(--ucjc-ink, #1a242c); border:2px solid var(--ucjc-panel, #fbfcfb); color:var(--ucjc-panel, #fbfcfb); }
  .bf h2 { color:var(--ucjc-panel, #fbfcfb); text-transform:uppercase; letter-spacing:.04em; }
  .bf .meta, .bf .tachado { color:color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 70%, transparent); }
  .bf .desc { color:color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 45%, var(--ucjc-panel, #fbfcfb)); }
  .bf .dto { background:color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 45%, var(--ucjc-panel, #fbfcfb)); color:var(--ucjc-ink, #1a242c); }
  .bf .ctrl button { background:color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 15%, var(--ucjc-ink, #1a242c)); color:var(--ucjc-panel, #fbfcfb); }
  .bf .ctrl button.quitar { background:transparent; color:color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 45%, var(--ucjc-panel, #fbfcfb)); }
  .bf .ok { color:color-mix(in srgb, var(--ucjc-leaf, #2f6f4e) 45%, var(--ucjc-panel, #fbfcfb)); }
  .bf .aviso-error { color:color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 45%, var(--ucjc-panel, #fbfcfb)); }
  .bf .total { color:var(--ucjc-panel, #fbfcfb); font-size:1.1rem; }
  .bf button { background:var(--ucjc-panel, #fbfcfb); color:var(--ucjc-ink, #1a242c); font-weight:700; }
  .bf button.sec { background:color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 15%, var(--ucjc-ink, #1a242c)); color:var(--ucjc-panel, #fbfcfb); }
  .campana { display:flex; justify-content:space-between; align-items:center; gap:.5rem; flex-wrap:wrap;
    background:var(--ucjc-panel, #fbfcfb); color:var(--ucjc-ink, #1a242c); border-radius:var(--ucjc-radius, 6px); padding:.5rem var(--ucjc-space, 0.75rem); margin:0 0 var(--ucjc-space, 0.75rem); }
  .campana b { font-family:var(--ucjc-font-display, Georgia, serif); font-size:1rem; text-transform:uppercase; }
  .campana span { font-size:.85rem; }

  .aviso-error {
    color:var(--ucjc-warn, #8a3a3a);
    font-weight:700;
  }

  /* seleccion-cambiada@1, lista-pedidos-cambiada@1 y checkout */
  .seleccion, .pedidos, .checkout p { font-size:.85rem; margin:.4rem 0 var(--ucjc-space, 0.75rem); }
  .seleccion { border-left:3px solid var(--ucjc-brand-bright, #146b7a); padding-left:.5rem; }
  .pedidos { color:var(--ucjc-leaf, #2f6f4e); }
  li.linea.viendo { background:var(--ucjc-mist, #e6ece8); border-radius:var(--ucjc-radius, 6px); padding:.25rem .4rem; }
  .bf li.linea.viendo { background:color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 12%, transparent); }
  .bf .pedidos { color:color-mix(in srgb, var(--ucjc-leaf, #2f6f4e) 45%, var(--ucjc-panel, #fbfcfb)); }

  /* preferencias-cambiadas@1: densidad compacta */
  .box.compacta { font-size:.85rem; line-height:1.25; padding:.35rem var(--ucjc-space, 0.75rem); }
  .compacta h2, .compacta .meta { margin-bottom:.15rem; }
  .compacta li.linea { margin:.2rem 0; }
  .compacta button { padding:.2rem .55rem; }
  .compacta .seleccion, .compacta .pedidos, .compacta .checkout p { margin:.2rem 0; }
`;

class UcjcCompra extends HTMLElement {
  #lineas = [];
  // identifica cada línea entre repintados, para devolverle el foco
  #ultimaClave = 0;
  #usuarioId = null;
  // el aviso se guarda como función para poder volver a traducirlo
  #flash = null;
  #idioma = 'es';
  #densidad = 'comoda';
  #seleccion = null;
  #pedidos = null;
  #pedidoEnviado = null;
  #enCheckout = false;
  #campana = null;
  #moneda = 'EUR';
  // Descubrimiento A tiene precios propios en libras y C usa el tipo de cambio: se sabe cuál es por el
  // primer precio en libras que llega en anadir-al-carrito@2
  #librasPorTasa = false;
  #dejarDeEscuchar = [];

  // Quien emite anadir-al-carrito@1 y @2 por el mismo clic (Descubrimiento A, B y C) manda los dos
  // seguidos, en el mismo instante. Se apuntan los que acaban de llegar para que el segundo de cada
  // pareja no cuente otra vez; al terminar el instante la lista se vacía, así que dos clics son dos.
  // Si llegan los dos, manda el @2: es el único que dice en qué moneda va el precio.
  #recientes = [];

  // Devuelve { repetido } con el apunte del otro formato si este evento es la segunda mitad de una
  // pareja; si no, apunta este como primera mitad y devuelve { apunte }.
  #emparejar(version, productoId, cantidad) {
    const i = this.#recientes.findIndex(
      (r) => r.version !== version && r.productoId === productoId && r.cantidad === cantidad
    );
    if (i >= 0) return { repetido: this.#recientes.splice(i, 1)[0] };
    const apunte = { version, productoId, cantidad, linea: null };
    this.#recientes.push(apunte);
    queueMicrotask(() => {
      const j = this.#recientes.indexOf(apunte);
      if (j >= 0) this.#recientes.splice(j, 1);
    });
    return { apunte };
  }

  #onAdd = (e) => this.#anadir(e.detail || {}, 1);

  #onAdd2 = (e) => {
    const d = e.detail || {};
    // moneda obligatoria en @2: una moneda fuera del contrato no se puede interpretar
    if (!Object.hasOwn(TASAS, d.moneda)) return;
    this.#anadir(d, 2);
  };

  #anadir(d, version) {
    const productoId = String(d.productoId ?? '');
    const nombre = String(d.nombre ?? 'Producto');
    // un evento sin producto, o con un precio que no es un importe (NaN, negativo), no se puede poner
    // en el carrito: se ignora en vez de enseñar un total absurdo
    const importe = Number(d.precio);
    if ((!productoId && d.nombre == null) || !Number.isFinite(importe) || importe < 0) return;
    const cantidad = Math.max(1, Math.floor(Number(d.cantidad)) || 1);
    const { repetido, apunte } = this.#emparejar(version, productoId, cantidad);
    // @1 trae el precio en euros; @2 en la moneda que dice `moneda`, y ese importe se guarda tal cual
    // para enseñar en el carrito el mismo precio que el catálogo
    const recibido = version === 2 ? { moneda: d.moneda, precio: redondear(importe) } : null;
    const antes = this.#preciosVistos();
    if (recibido?.moneda === 'GBP') this.#reconocerLibras(productoId, recibido.precio);
    const precio = version === 2 ? aEuros(importe, d.moneda, productoId, this.#librasPorTasa) : importe;
    // en Black Friday el precio llega ya rebajado: si coincide con la rebaja
    // del catálogo guardamos el original y el % para enseñarlos
    const rebaja = this.#campana ? rebajaDe(productoId, precio) : null;

    if (repetido) {
      // segunda mitad de una pareja: no suma otra vez. Si es el @2, la línea se queda con su precio, y
      // solo se vuelve a anunciar el carrito si con eso cambia lo que se ve
      if (version === 2 && this.#lineas.includes(repetido.linea)) {
        this.#fijarPrecio(repetido.linea, precio, rebaja, recibido);
        if (this.#preciosVistos() !== antes) this.#carritoCambiado();
      }
      return;
    }

    // mismo producto -> una sola línea: se suma la cantidad y se queda el último precio, que es el
    // que enseña el catálogo ahora (carrito mono-moneda, contrato carrito-cambiado@2)
    let linea = this.#lineas.find((l) => (l.productoId || l.nombre) === (productoId || nombre));
    if (linea) {
      linea.cantidad += cantidad;
      this.#fijarPrecio(linea, precio, rebaja, recibido);
    } else {
      linea = { productoId, nombre, precio, recibido, cantidad, clave: ++this.#ultimaClave, ...rebaja };
      this.#lineas.push(linea);
    }
    apunte.linea = linea;
    this.#pedidoEnviado = null;
    const visto = d.nombre || d.productoId;
    this.#flash = (t) => t.anadido(visto);
    this.#carritoCambiado();
  }

  // Si el precio en libras no es el de la tabla pero sí el del tipo de cambio (o al revés), todo el
  // catálogo va así. Un precio que no cuadra con ninguno no dice nada.
  #reconocerLibras(productoId, precio) {
    if (eurosConocidos(precio, 'GBP', productoId, false) !== undefined) this.#librasPorTasa = false;
    else if (eurosConocidos(precio, 'GBP', productoId, true) !== undefined) this.#librasPorTasa = true;
  }

  #preciosVistos() {
    return this.#lineas.map((l) => this.#precioDe(l)).join();
  }

  #fijarPrecio(linea, precio, rebaja, recibido) {
    linea.precio = precio;
    linea.recibido = recibido;
    delete linea.precioOriginal;
    delete linea.descuento;
    Object.assign(linea, rebaja);
  }

  #onSes = (e) => {
    const d = e.detail || {};
    const usuarioId = d.autenticado ? d.usuario?.id ?? null : null;
    const anterior = this.#usuarioId;
    this.#usuarioId = usuarioId;
    // Al salir o cambiar de usuario no queda nada del anterior: ni carrito ni avisos.
    // Lo añadido sin sesión sí se conserva al iniciarla.
    if (anterior && anterior !== usuarioId) {
      this.#lineas = [];
      this.#flash = null;
      this.#pedidoEnviado = null;
      this.#carritoCambiado();
      return;
    }
    this.#pintar();
  };

  #onCampana = (e) => {
    const d = e.detail || {};
    this.#campana = d.activa ? { codigo: d.codigo, etiqueta: d.etiqueta || 'Campaña activa' } : null;
    this.#pintar();
  };

  #onMoneda = (e) => {
    const { moneda } = e.detail || {};
    // Solo las monedas del contrato; cualquier otra cosa se ignora y el carrito sigue como estaba
    if (!Object.hasOwn(TASAS, moneda) || moneda === this.#moneda) return;
    this.#moneda = moneda;
    // los precios de las líneas cambian, así que el carrito se vuelve a anunciar
    this.#carritoCambiado();
  };

  #onPreferencias = (e) => {
    const { idioma, densidad } = e.detail || {};
    if (typeof idioma === 'string' && idioma) {
      const base = idioma.toLowerCase().split('-')[0];
      this.#idioma = Object.hasOwn(TEXTOS, base) ? base : 'es';
    }
    if (densidad === 'comoda' || densidad === 'compacta') this.#densidad = densidad;
    this.#pintar();
  };

  #onSeleccion = (e) => {
    const d = e.detail || {};
    this.#seleccion = d.productoId
      ? { productoId: String(d.productoId), nombre: String(d.nombre ?? d.productoId), precio: Number(d.precio) || 0 }
      : null;
    this.#pintar();
  };

  // lista-pedidos-cambiada@2: `revision` crece con cada emisión de una clave (usuario, o null tras salir);
  // una revisión igual o menor que la última vista es un eco atrasado y se ignora. Desde que llega un
  // @2 el @1 de la misma pieza ya no se usa: puede llegar después con datos viejos.
  #revisiones = new Map();
  #hayLista2 = false;

  #guardarLista(d) {
    this.#pedidos = {
      usuarioId: d.usuarioId ?? null,
      total: Math.max(0, Number(d.totalPedidos) || 0),
      ultimo: d.ultimoPedidoId ?? null,
    };
    this.#pintar();
  }

  #onPedidos = (e) => {
    if (this.#hayLista2) return;
    this.#guardarLista(e.detail || {});
  };

  #onPedidos2 = (e) => {
    const d = e.detail || {};
    if (!Number.isInteger(d.revision) || d.revision < 1 || !CAUSAS_LISTA.includes(d.causa)) return;
    const clave = d.usuarioId ?? '\u0000sin-usuario';
    if (d.revision <= (this.#revisiones.get(clave) ?? 0)) return;
    this.#revisiones.set(clave, d.revision);
    this.#hayLista2 = true;
    this.#guardarLista(d);
  };

  connectedCallback() {
    // si el shell quita y vuelve a poner el elemento, el shadowRoot ya existe
    if (!this.shadowRoot) {
      this.attachShadow({ mode: 'open' });
      // la región de avisos no se vuelve a crear: así el lector de pantalla anuncia sus cambios
      this.shadowRoot.innerHTML = `<style>${css}</style><div class="contenido"></div><p class="anuncio" role="status"></p>`;
    }
    if (!campus()) console.info('[compra] sin ucjcCampus: se usan los valores de reserva y window.dispatchEvent');
    this.#dejarDeEscuchar.forEach((quitar) => quitar());
    this.#dejarDeEscuchar = [
      escuchar(EVT_ADD, this.#onAdd),
      escuchar(EVT_ADD2, this.#onAdd2),
      escuchar(EVT_SES, this.#onSes),
      escuchar(EVT_CAMPANA, this.#onCampana),
      escuchar(EVT_MONEDA, this.#onMoneda),
      escuchar(EVT_PREFERENCIAS, this.#onPreferencias),
      escuchar(EVT_SELECCION, this.#onSeleccion),
      escuchar(EVT_PEDIDOS, this.#onPedidos),
      escuchar(EVT_PEDIDOS2, this.#onPedidos2),
    ];
    // carrito-cambiado@1 se emite también al cargar, para quien llegue tarde
    this.#carritoCambiado();
  }

  disconnectedCallback() {
    this.#dejarDeEscuchar.forEach((quitar) => quitar());
    this.#dejarDeEscuchar = [];
  }

  #total() {
    return this.#lineas.reduce((s, l) => s + l.precio * l.cantidad, 0);
  }

  // Importes que se ven en el carrito, en la moneda del catálogo: precio unitario convertido y redondeado,
  // y subtotal y total a partir de ese precio, para que todo cuadre con lo que se muestra
  #enMoneda(euros, productoId) {
    return convertir(euros, this.#moneda, productoId, this.#librasPorTasa);
  }

  // Precio unitario de una línea: el que mandó el catálogo si fue en la moneda actual; si no, convertido
  #precioDe({ precio, recibido, productoId }) {
    return recibido?.moneda === this.#moneda ? recibido.precio : this.#enMoneda(precio, productoId);
  }

  #lineasEnMoneda() {
    return this.#lineas.map((l) => ({
      productoId: l.productoId,
      nombre: l.nombre,
      precio: this.#precioDe(l),
      cantidad: l.cantidad,
    }));
  }

  #totalEnMoneda() {
    return redondear(this.#lineas.reduce((s, l) => s + this.#precioDe(l) * l.cantidad, 0));
  }

  #unidades() {
    return this.#lineas.reduce((s, l) => s + l.cantidad, 0);
  }

  // Todo cambio del carrito repinta y lo anuncia (carrito-cambiado@2 y @1), con los precios en la moneda actual
  #carritoCambiado() {
    this.#pintar();
    const lineas = this.#lineasEnMoneda();
    const momento = new Date().toISOString();
    // cada evento lleva su propia copia: quien reciba uno no puede tocar lo que recibe el otro
    const copia = () => lineas.map((l) => ({ ...l }));
    emitir(EVT_CARRITO2, { lineas: copia(), totalLineas: this.#unidades(), moneda: this.#moneda, momento });
    emitir(EVT_CARRITO, { lineas: copia(), totalLineas: this.#unidades(), momento });
  }

  // checkout-iniciado@1: el usuario entra a revisar el pedido; todavía no hace falta sesión
  #tramitar() {
    if (!this.#lineas.length) return;
    this.#enCheckout = true;
    this.#flash = null;
    this.#pintar();
    emitir(EVT_CHECKOUT, {
      totalLineas: this.#unidades(),
      totalImporte: this.#totalEnMoneda(),
      moneda: this.#moneda,
      momento: new Date().toISOString(),
    });
  }

  #confirmar() {
    if (!this.#enCheckout || !this.#usuarioId || !this.#lineas.length) return;

    const pedidoId = `PED-${Date.now()}`;
    // solo los 4 campos del contrato pedido-confirmado@1
    const lineas = this.#lineas.map(({ productoId, nombre, precio, cantidad }) => ({ productoId, nombre, precio, cantidad }));

    const detail = {
      pedidoId,
      usuarioId: this.#usuarioId,
      creadoEn: new Date().toISOString(),
      total: Number(this.#total().toFixed(2)),
      lineas,
    };

    // @2 en la moneda actual del carrito (la última que llegó por moneda-cambiada@1):
    // cada precio convertido y redondeado, y el total como suma de esas líneas para que cuadre
    const moneda = this.#moneda;
    // se apunta antes de emitir: Datos puede contestar con lista-pedidos-cambiada@1 en el acto
    this.#pedidoEnviado = pedidoId;
    const lineas2 = this.#lineasEnMoneda();
    emitir(EVT_PED, detail);
    emitir(EVT_PED2, {
      pedidoId,
      usuarioId: detail.usuarioId,
      creadoEn: detail.creadoEn,
      total: redondear(lineas2.reduce((s, l) => s + l.precio * l.cantidad, 0)),
      lineas: lineas2,
      moneda,
      ...(this.#campana?.codigo ? { campaña: String(this.#campana.codigo) } : {}),
    });

    const totalVisto = formatear(this.#totalEnMoneda(), this.#moneda);
    this.#lineas = [];
    this.#flash = (t) => t.confirmado(pedidoId, totalVisto);
    this.#carritoCambiado();
  }

  // Cada repintado sustituye los botones: se apunta cuál tenía el foco para devolvérselo
  #focoActual() {
    const e = this.shadowRoot.activeElement;
    if (!e) return null;
    const lineas = [...this.shadowRoot.querySelectorAll('li.linea')];
    return { accion: e.dataset.a, clave: e.dataset.k, posicion: lineas.indexOf(e.closest('li.linea')) };
  }

  #devolverFoco(foco) {
    if (!foco) return;
    const $ = (sel) => this.shadowRoot.querySelector(`${sel}:not([disabled])`);
    const { accion, clave, posicion } = foco;
    let destino = null;
    if (clave) {
      const deLaLinea = (a) => $(`[data-a="${a}"][data-k="${clave}"]`);
      destino = deLaLinea(accion) ?? deLaLinea('mas');
      // la línea ya no está: la misma acción en la que ocupa su sitio
      if (!destino) {
        const lineas = this.shadowRoot.querySelectorAll('li.linea');
        const vecina = lineas[Math.min(posicion, lineas.length - 1)];
        destino = vecina?.querySelector(`[data-a="${accion}"]:not([disabled])`);
      }
    } else if (accion === 'pagar') {
      destino = $('[data-a="ok"]') ?? $('[data-a="volver"]');
    } else if (accion === 'volver') {
      destino = $('[data-a="pagar"]');
    } else if (accion) {
      destino = $(`[data-a="${accion}"]`);
    }
    (destino ?? this.shadowRoot.querySelector('h2')).focus();
  }

  // lo mismo que se ve en los avisos, para quien usa lector de pantalla
  #anunciar() {
    const region = this.shadowRoot.querySelector('.anuncio');
    const texto = [...this.shadowRoot.querySelectorAll('.contenido .ok, .contenido .pedidos')]
      .map((e) => e.textContent)
      .filter(Boolean)
      .join('. ');
    if (region.textContent !== texto) region.textContent = texto;
  }

  #pintar() {
    const t = TEXTOS[this.#idioma];
    const m = this.#moneda;
    if (!this.#lineas.length) this.#enCheckout = false;

    const ses = this.#usuarioId
      ? `${t.sesion} <b>${escapar(this.#usuarioId)}</b>`
      : `<span class="aviso-error">${t.sinSesion}</span>`;

    const items = this.#lineas.length
      ? this.#lineas
          .map((l, i) => {
            const precio = this.#precioDe(l);
            const unit = l.descuento
              ? `<span class="tachado">${formatear(this.#enMoneda(l.precioOriginal, l.productoId), m)}</span>${l.cantidad} × <span class="desc">${formatear(precio, m)}</span><span class="dto">-${l.descuento}%</span>`
              : `${l.cantidad} × ${formatear(precio, m)}`;
            // con una sola unidad el − se desactiva (para quitarla está la X)
            const boton = (accion, etiqueta, texto, extra = '') =>
              `<button type="button" data-a="${accion}" data-i="${i}" data-k="${l.clave}" title="${etiqueta}" aria-label="${etiqueta}: ${escapar(l.nombre)}" ${extra}>${texto}</button>`;
            const masMenos = `${boton('menos', t.quitarUna, '−', l.cantidad > 1 ? '' : 'disabled')}<span class="cant">${l.cantidad}</span>${boton('mas', t.anadirUna, '+')}`;
            const viendo = l.productoId === this.#seleccion?.productoId ? ' viendo' : '';
            return `<li class="linea${viendo}"><span class="nombre">${escapar(l.nombre)}</span><span class="unit">${unit}</span><span class="sub">${formatear(redondear(precio * l.cantidad), m)}</span><span class="ctrl">${masMenos}${boton('quitar', t.eliminar, 'X', 'class="quitar"')}</span></li>`;
          })
          .join('')
      : `<li><i>${t.vacio}</i></li>`;

    // seleccion-cambiada@1: qué producto se está viendo en Descubrimiento (precio en euros, como anadir-al-carrito@1)
    let seleccion = '';
    if (this.#seleccion) {
      const { productoId, nombre, precio } = this.#seleccion;
      const enCarrito = this.#lineas.filter((l) => l.productoId === productoId).reduce((s, l) => s + l.cantidad, 0);
      seleccion = `<p class="seleccion">${t.viendo} <b>${escapar(nombre)}</b> · ${formatear(this.#enMoneda(precio, productoId), m)}${enCarrito ? ` · ${t.yaTienes(enCarrito)}` : ''}</p>`;
    }

    // lista-pedidos-cambiada@1: solo se enseña la lista del usuario que tiene la sesión
    let pedidos = '';
    if (this.#usuarioId && this.#pedidos?.usuarioId === this.#usuarioId) {
      const registrado = this.#pedidoEnviado && this.#pedidos.ultimo === this.#pedidoEnviado;
      pedidos = `<p class="pedidos">${registrado ? `${escapar(t.registrado(this.#pedidoEnviado))}. ` : ''}${t.pedidos(this.#pedidos.total)}</p>`;
    }

    const vaciar = `<button type="button" data-a="vaciar" class="sec" ${this.#lineas.length ? '' : 'disabled'}>${t.vaciar}</button>`;
    const acciones = this.#enCheckout
      ? `<div class="checkout">
          <p>${t.resumen(this.#unidades())}</p>
          <div class="row">
            <button type="button" data-a="ok" ${this.#usuarioId ? '' : 'disabled'}>${t.confirmar}</button>
            <button type="button" data-a="volver" class="sec">${t.volver}</button>
            ${vaciar}
          </div>
        </div>`
      : `<div class="row">
          <button type="button" data-a="pagar" ${this.#lineas.length ? '' : 'disabled'}>${t.tramitar}</button>
          ${vaciar}
        </div>`;

    const foco = this.#focoActual();
    this.shadowRoot.querySelector('.contenido').innerHTML = `
      <div class="box${this.#campana ? ' bf' : ''}${this.#densidad === 'compacta' ? ' compacta' : ''}" lang="${this.#idioma}">
        <h2 tabindex="-1">${t.titulo}</h2>
        ${this.#campana ? `<p class="campana"><b>${escapar(this.#campana.etiqueta)}</b>${this.#lineas.some((l) => l.descuento) ? `<span>${t.rebaja}</span>` : ''}</p>` : ''}
        <p class="meta">${ses}</p>
        ${seleccion}
        <ul class="lineas">${items}</ul>
        <p class="total"><b>${t.total} ${formatear(this.#totalEnMoneda(), m)}</b></p>
        ${acciones}
        <p class="ok">${escapar(this.#flash ? this.#flash(t) : '')}</p>
        ${pedidos}
      </div>`;

    this.#anunciar();
    this.#devolverFoco(foco);

    const boton = (accion, fn) => {
      const b = this.shadowRoot.querySelector(`[data-a="${accion}"]`);
      if (b) b.onclick = fn;
    };
    boton('pagar', () => this.#tramitar());
    boton('ok', () => this.#confirmar());
    boton('volver', () => {
      this.#enCheckout = false;
      this.#pintar();
    });
    boton('vaciar', () => {
      this.#lineas = [];
      this.#flash = (textos) => textos.vaciado;
      this.#carritoCambiado();
    });

    this.shadowRoot.querySelector('ul.lineas').onclick = (e) => {
      const b = e.target.closest('button[data-i]');
      if (!b) return;
      const l = this.#lineas[Number(b.dataset.i)];
      if (!l) return;
      if (b.dataset.a === 'mas') l.cantidad += 1;
      if (b.dataset.a === 'menos') l.cantidad = Math.max(1, l.cantidad - 1);
      if (b.dataset.a === 'quitar') {
        this.#lineas.splice(Number(b.dataset.i), 1);
        this.#flash = (textos) => textos.eliminado(l.nombre);
      }
      this.#carritoCambiado();
    };
  }
}

if (!customElements.get('ucjc-compra')) customElements.define('ucjc-compra', UcjcCompra);

// Contrato de carga del shell: export por defecto { nombre, version }.
// La versión la pone el workflow de release a partir del tag (v0.2.2 -> '0.2.2'); en local queda 'dev'.
export default {
  nombre: 'compra',
  version: typeof __VERSION__ !== 'undefined' ? __VERSION__ : 'dev',
};
