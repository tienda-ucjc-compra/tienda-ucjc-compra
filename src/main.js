
import { REBAJAS, precioRebajado } from './rebajas.js';

const EVT_ADD = 'ucjc:descubrimiento:anadir-al-carrito@1';
const EVT_SES = 'ucjc:identidad:sesion-cambiada@1';
const EVT_PED = 'ucjc:compra:pedido-confirmado@1';
// pedido-confirmado@2: como @1 pero con moneda (obligatoria) y campaña (opcional).
// Se emite junto al @1, que sigue vigente: hay variantes de Datos que solo escuchan @1.
// Va primero el @2: una Datos que escucha los dos se queda con el primero que le llega
// (mismo pedidoId), y así guarda la versión con moneda y campaña.
const EVT_PED2 = 'ucjc:compra:pedido-confirmado@2';
const EVT_CAMPANA = 'ucjc:descubrimiento:campana-cambiada@1';
const EVT_MONEDA = 'ucjc:descubrimiento:moneda-cambiada@1';

// Contrato moneda-cambiada@1: Descubrimiento avisa de la moneda del catálogo (EUR, USD o GBP).
// Los precios siguen llegando en euros por anadir-al-carrito@1, así que el carrito los convierte
// para enseñarlos en la moneda del catálogo. USD usa el mismo tipo que el catálogo de Descubrimiento
// (19,99 € -> 21,99 $); GBP no lo usa ningún catálogo todavía y queda con un tipo provisional.
const TASAS = { EUR: 1, USD: 1.1, GBP: 0.85 };
const redondear = (n) => Math.round(n * 100) / 100;
const convertir = (euros, moneda) => redondear(euros * TASAS[moneda]);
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
  li.linea { list-style:none; display:grid; grid-template-columns:1fr auto auto auto; gap:.2rem .9rem; align-items:start; margin:.55rem 0; }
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
`;

class UcjcCompra extends HTMLElement {
  #lineas = [];
  #usuarioId = null;
  #flash = '';
  #campana = null;
  #moneda = 'EUR';
  #dejarDeEscuchar = [];

  #onAdd = (e) => {
    const d = e.detail || {};
    const productoId = String(d.productoId ?? '');
    const nombre = String(d.nombre ?? 'Producto');
    const precio = Number(d.precio) || 0;
    const cantidad = Math.max(1, Number(d.cantidad) || 1);
    // en Black Friday el precio llega ya rebajado: si coincide con la rebaja
    // del catálogo guardamos el original y el % para enseñarlos
    const rebaja = this.#campana ? REBAJAS[productoId] : null;
    const enOferta = rebaja && precioRebajado(rebaja.precioOriginal, rebaja.descuento) === precio;

    // mismo producto y mismo precio -> se suma la cantidad en la misma línea
    const existente = this.#lineas.find(
      (l) => (l.productoId || l.nombre) === (productoId || nombre) && l.precio === precio
    );
    if (existente) {
      existente.cantidad += cantidad;
    } else {
      this.#lineas.push({
        productoId,
        nombre,
        precio,
        cantidad,
        ...(enOferta ? rebaja : {}),
      });
    }
    this.#flash = `Añadido: ${d.nombre || d.productoId}`;
    this.#pintar();
  };

  #onSes = (e) => {
    const d = e.detail || {};
    this.#usuarioId = d.autenticado ? d.usuario?.id ?? null : null;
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
    if (!Object.hasOwn(TASAS, moneda)) return;
    this.#moneda = moneda;
    this.#pintar();
  };

  connectedCallback() {
    // si el shell quita y vuelve a poner el elemento, el shadowRoot ya existe
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    if (!campus()) console.info('[compra] sin ucjcCampus: se usan los valores de reserva y window.dispatchEvent');
    this.#dejarDeEscuchar.forEach((quitar) => quitar());
    this.#dejarDeEscuchar = [
      escuchar(EVT_ADD, this.#onAdd),
      escuchar(EVT_SES, this.#onSes),
      escuchar(EVT_CAMPANA, this.#onCampana),
      escuchar(EVT_MONEDA, this.#onMoneda),
    ];
    this.#pintar();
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
  #enMoneda(euros) {
    return convertir(euros, this.#moneda);
  }

  #totalEnMoneda() {
    return redondear(this.#lineas.reduce((s, l) => s + this.#enMoneda(l.precio) * l.cantidad, 0));
  }

  #confirmar() {
    if (!this.#usuarioId || !this.#lineas.length) return;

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
    const lineas2 = lineas.map((l) => ({ ...l, precio: this.#enMoneda(l.precio) }));
    emitir(EVT_PED2, {
      pedidoId,
      usuarioId: detail.usuarioId,
      creadoEn: detail.creadoEn,
      total: redondear(lineas2.reduce((s, l) => s + l.precio * l.cantidad, 0)),
      lineas: lineas2,
      moneda,
      ...(this.#campana?.codigo ? { campaña: String(this.#campana.codigo) } : {}),
    });

    emitir(EVT_PED, detail);

    const totalVisto = formatear(this.#totalEnMoneda(), this.#moneda);
    this.#lineas = [];
    this.#flash = `Pedido ${pedidoId} confirmado (${totalVisto})`;
    this.#pintar();
  }

  #pintar() {
    const ses = this.#usuarioId
      ? `Sesión: <b>${escapar(this.#usuarioId)}</b>`
      : '<span class="aviso-error">Inicio de sesión necesario para realizar el pedido</span>';

    const items = this.#lineas.length
      ? this.#lineas
          .map((l, i) => {
            const m = this.#moneda;
            const precio = this.#enMoneda(l.precio);
            const unit = l.descuento
              ? `<span class="tachado">${formatear(this.#enMoneda(l.precioOriginal), m)}</span>${l.cantidad} × <span class="desc">${formatear(precio, m)}</span><span class="dto">-${l.descuento}%</span>`
              : `${l.cantidad} × ${formatear(precio, m)}`;
            // con una sola unidad el − se desactiva (para quitarla está la X)
            const masMenos = `<button type="button" data-a="menos" data-i="${i}" title="Quitar una" ${l.cantidad > 1 ? '' : 'disabled'}>−</button><span class="cant">${l.cantidad}</span><button type="button" data-a="mas" data-i="${i}" title="Añadir una">+</button>`;
            return `<li class="linea"><span class="nombre">${escapar(l.nombre)}</span><span class="unit">${unit}</span><span class="sub">${formatear(redondear(precio * l.cantidad), m)}</span><span class="ctrl">${masMenos}<button type="button" class="quitar" data-a="quitar" data-i="${i}" title="Eliminar del carrito">X</button></span></li>`;
          })
          .join('')
      : '<li><i>No puedes confirmar el pedido porque el carrito está vacío. Añade al menos un producto desde Descubrimiento.</i></li>';

    this.shadowRoot.innerHTML = `
      <style>${css}</style>
      <div class="box${this.#campana ? ' bf' : ''}">
        <h2>Compra</h2>
        ${this.#campana ? `<p class="campana"><b>${escapar(this.#campana.etiqueta)}</b><span>Los precios del carrito ya llevan la rebaja</span></p>` : ''}
        <p class="meta">${ses}</p>
        <ul class="lineas">${items}</ul>
        <p class="total"><b>Total: ${formatear(this.#totalEnMoneda(), this.#moneda)}</b></p>
        <div class="row">
          <button type="button" data-a="ok" ${this.#usuarioId && this.#lineas.length ? '' : 'disabled'}>
            Confirmar pedido
          </button>
          <button type="button" data-a="vaciar" class="sec" ${this.#lineas.length ? '' : 'disabled'}>Vaciar</button>
        </div>
        <p class="ok">${escapar(this.#flash)}</p>
      </div>`;

    this.shadowRoot.querySelector('[data-a="ok"]').onclick = () => this.#confirmar();

    this.shadowRoot.querySelector('ul.lineas').onclick = (e) => {
      const b = e.target.closest('button[data-i]');
      if (!b) return;
      const l = this.#lineas[Number(b.dataset.i)];
      if (!l) return;
      if (b.dataset.a === 'mas') l.cantidad += 1;
      if (b.dataset.a === 'menos') l.cantidad = Math.max(1, l.cantidad - 1);
      if (b.dataset.a === 'quitar') {
        this.#lineas.splice(Number(b.dataset.i), 1);
        this.#flash = `Eliminado: ${l.nombre}`;
      }
      this.#pintar();
    };

    this.shadowRoot.querySelector('[data-a="vaciar"]').onclick = () => {
      this.#lineas = [];
      this.#flash = 'Carrito vacío';
      this.#pintar();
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
