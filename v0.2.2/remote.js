// src/rebajas.js
var e = {
	"prod-101": {
		precioOriginal: 19.99,
		descuento: 20
	},
	"prod-102": {
		precioOriginal: 39.95,
		descuento: 30
	},
	"prod-104": {
		precioOriginal: 55,
		descuento: 25
	},
	"prod-105": {
		precioOriginal: 29.9,
		descuento: 15
	},
	"prod-107": {
		precioOriginal: 9.95,
		descuento: 40
	}
}, t = (e, t) => Math.round(e * (100 - t)) / 100, n = "ucjc:descubrimiento:anadir-al-carrito@1", r = "ucjc:identidad:sesion-cambiada@1", i = "ucjc:compra:pedido-confirmado@1", a = "ucjc:compra:pedido-confirmado@2", o = "ucjc:descubrimiento:campana-cambiada@1", s = "ucjc:descubrimiento:moneda-cambiada@1", c = {
	EUR: 1,
	USD: 1.1,
	GBP: .85
}, l = (e) => Math.round(e * 100) / 100, u = (e, t) => l(e * c[t]), d = (e, t) => {
	let n = e.toFixed(2);
	return t === "USD" ? `$${n}` : t === "GBP" ? `£${n}` : `${n} €`;
}, f = () => window.ucjcCampus?.version === "1" ? window.ucjcCampus : null;
function p(e, t) {
	let n = f();
	n ? n.emitir(e, t) : window.dispatchEvent(new CustomEvent(e, { detail: t }));
}
function m(e, t) {
	let n = f();
	return n ? n.escuchar(e, t) : (window.addEventListener(e, t), () => window.removeEventListener(e, t));
}
var h = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), g = "\n  /* Contrato ucjc-presentacion-campus@1: color, tipografía, radios y espaciados salen de las variables\n     --ucjc-* del shell (llegan al Shadow DOM por herencia). Los valores tras la coma son la reserva,\n     los mismos que comun/campus.css, por si la pieza se abre fuera de la tienda. */\n  :host { display:block; font-family:var(--ucjc-font-sans, \"Segoe UI\", sans-serif); font-size:15px; line-height:1.45; color:var(--ucjc-ink, #1a242c); }\n  .box { background:var(--ucjc-panel, #fbfcfb); border:1px solid var(--ucjc-edge, #d9e1dd); border-radius:var(--ucjc-radius, 6px); padding:var(--ucjc-space, 0.75rem) var(--ucjc-space-lg, 1.25rem); }\n  h2 { margin:0 0 .35rem; font-family:var(--ucjc-font-display, Georgia, serif); font-size:1.1rem; color:var(--ucjc-brand, #0b3d4a); }\n  .meta { color:var(--ucjc-muted, #5a6a76); font-size:.85rem; margin-bottom:var(--ucjc-space, 0.75rem); }\n  ul { margin:.4rem 0 .8rem; padding-left:1.1rem; }\n  li { margin:.2rem 0; }\n  li.linea { list-style:none; display:grid; grid-template-columns:1fr auto auto auto; gap:.2rem .9rem; align-items:start; margin:.55rem 0; }\n  ul.lineas { padding-left:0; }\n  .nombre { word-break:break-word; }\n  .unit { text-align:right; white-space:nowrap; }\n  .tachado { display:block; text-decoration:line-through; color:var(--ucjc-muted, #5a6a76); }\n  .desc { color:var(--ucjc-warn, #8a3a3a); font-weight:700; }\n  .dto { background:var(--ucjc-warn, #8a3a3a); color:var(--ucjc-panel, #fbfcfb); font-weight:700; font-size:.8rem; border-radius:var(--ucjc-radius, 6px); padding:0 .3rem; margin-left:.35rem; }\n  .ctrl { display:flex; gap:.25rem; align-items:center; }\n  .cant { min-width:1.6rem; text-align:center; font-weight:700; }\n  .ctrl button { padding:.1rem .5rem; min-width:1.8rem; background:var(--ucjc-mist, #e6ece8); color:var(--ucjc-ink, #1a242c); }\n  .ctrl button.quitar { background:transparent; color:var(--ucjc-warn, #8a3a3a); font-weight:700; }\n  .sub { text-align:right; font-weight:700; white-space:nowrap; }\n  .total { color:var(--ucjc-brand, #0b3d4a); }\n  .row { display:flex; flex-wrap:wrap; gap:.5rem; align-items:center; }\n  button { font:inherit; border:0; border-radius:var(--ucjc-radius, 6px); padding:.45rem .85rem; cursor:pointer; background:var(--ucjc-brand, #0b3d4a); color:var(--ucjc-panel, #fbfcfb); }\n  button:hover:not(:disabled) { background:var(--ucjc-brand-bright, #146b7a); }\n  button.sec { background:var(--ucjc-mist, #e6ece8); color:var(--ucjc-ink, #1a242c); }\n  button.sec:hover:not(:disabled) { background:var(--ucjc-edge, #d9e1dd); }\n  button:disabled { opacity:.45; cursor:not-allowed; }\n  .ok { color:var(--ucjc-leaf, #2f6f4e); font-size:.85rem; min-height:1.2em; }\n\n  /* modo Black Friday: se activa al recibir campana-cambiada@1 con activa=true.\n     Fondo de tinta y textos de panel; los acentos se mezclan desde las variables con color-mix. */\n  .box.bf { background:var(--ucjc-ink, #1a242c); border:2px solid var(--ucjc-panel, #fbfcfb); color:var(--ucjc-panel, #fbfcfb); }\n  .bf h2 { color:var(--ucjc-panel, #fbfcfb); text-transform:uppercase; letter-spacing:.04em; }\n  .bf .meta, .bf .tachado { color:color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 70%, transparent); }\n  .bf .desc { color:color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 45%, var(--ucjc-panel, #fbfcfb)); }\n  .bf .dto { background:color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 45%, var(--ucjc-panel, #fbfcfb)); color:var(--ucjc-ink, #1a242c); }\n  .bf .ctrl button { background:color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 15%, var(--ucjc-ink, #1a242c)); color:var(--ucjc-panel, #fbfcfb); }\n  .bf .ctrl button.quitar { background:transparent; color:color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 45%, var(--ucjc-panel, #fbfcfb)); }\n  .bf .ok { color:color-mix(in srgb, var(--ucjc-leaf, #2f6f4e) 45%, var(--ucjc-panel, #fbfcfb)); }\n  .bf .aviso-error { color:color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 45%, var(--ucjc-panel, #fbfcfb)); }\n  .bf .total { color:var(--ucjc-panel, #fbfcfb); font-size:1.1rem; }\n  .bf button { background:var(--ucjc-panel, #fbfcfb); color:var(--ucjc-ink, #1a242c); font-weight:700; }\n  .bf button.sec { background:color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 15%, var(--ucjc-ink, #1a242c)); color:var(--ucjc-panel, #fbfcfb); }\n  .campana { display:flex; justify-content:space-between; align-items:center; gap:.5rem; flex-wrap:wrap;\n    background:var(--ucjc-panel, #fbfcfb); color:var(--ucjc-ink, #1a242c); border-radius:var(--ucjc-radius, 6px); padding:.5rem var(--ucjc-space, 0.75rem); margin:0 0 var(--ucjc-space, 0.75rem); }\n  .campana b { font-family:var(--ucjc-font-display, Georgia, serif); font-size:1rem; text-transform:uppercase; }\n  .campana span { font-size:.85rem; }\n\n  .aviso-error {\n    color:var(--ucjc-warn, #8a3a3a);\n    font-weight:700;\n  }\n", _ = class extends HTMLElement {
	#e = [];
	#t = null;
	#n = "";
	#r = null;
	#i = "EUR";
	#a = [];
	#o = (n) => {
		let r = n.detail || {}, i = String(r.productoId ?? ""), a = String(r.nombre ?? "Producto"), o = Number(r.precio) || 0, s = Math.max(1, Number(r.cantidad) || 1), c = this.#r ? e[i] : null, l = c && t(c.precioOriginal, c.descuento) === o, u = this.#e.find((e) => (e.productoId || e.nombre) === (i || a) && e.precio === o);
		u ? u.cantidad += s : this.#e.push({
			productoId: i,
			nombre: a,
			precio: o,
			cantidad: s,
			...l ? c : {}
		}), this.#n = `Añadido: ${r.nombre || r.productoId}`, this.#m();
	};
	#s = (e) => {
		let t = e.detail || {};
		this.#t = t.autenticado ? t.usuario?.id ?? null : null, this.#m();
	};
	#c = (e) => {
		let t = e.detail || {};
		this.#r = t.activa ? {
			codigo: t.codigo,
			etiqueta: t.etiqueta || "Campaña activa"
		} : null, this.#m();
	};
	#l = (e) => {
		let { moneda: t } = e.detail || {};
		Object.hasOwn(c, t) && (this.#i = t, this.#m());
	};
	connectedCallback() {
		this.shadowRoot || this.attachShadow({ mode: "open" }), f() || console.info("[compra] sin ucjcCampus: se usan los valores de reserva y window.dispatchEvent"), this.#a.forEach((e) => e()), this.#a = [
			m(n, this.#o),
			m(r, this.#s),
			m(o, this.#c),
			m(s, this.#l)
		], this.#m();
	}
	disconnectedCallback() {
		this.#a.forEach((e) => e()), this.#a = [];
	}
	#u() {
		return this.#e.reduce((e, t) => e + t.precio * t.cantidad, 0);
	}
	#d(e) {
		return u(e, this.#i);
	}
	#f() {
		return l(this.#e.reduce((e, t) => e + this.#d(t.precio) * t.cantidad, 0));
	}
	#p() {
		if (!this.#t || !this.#e.length) return;
		let e = `PED-${Date.now()}`, t = this.#e.map(({ productoId: e, nombre: t, precio: n, cantidad: r }) => ({
			productoId: e,
			nombre: t,
			precio: n,
			cantidad: r
		})), n = {
			pedidoId: e,
			usuarioId: this.#t,
			creadoEn: (/* @__PURE__ */ new Date()).toISOString(),
			total: Number(this.#u().toFixed(2)),
			lineas: t
		}, r = this.#i, o = t.map((e) => ({
			...e,
			precio: this.#d(e.precio)
		}));
		p(a, {
			pedidoId: e,
			usuarioId: n.usuarioId,
			creadoEn: n.creadoEn,
			total: l(o.reduce((e, t) => e + t.precio * t.cantidad, 0)),
			lineas: o,
			moneda: r,
			...this.#r?.codigo ? { campaña: String(this.#r.codigo) } : {}
		}), p(i, n);
		let s = d(this.#f(), this.#i);
		this.#e = [], this.#n = `Pedido ${e} confirmado (${s})`, this.#m();
	}
	#m() {
		let e = this.#t ? `Sesión: <b>${h(this.#t)}</b>` : "<span class=\"aviso-error\">Inicio de sesión necesario para realizar el pedido</span>", t = this.#e.length ? this.#e.map((e, t) => {
			let n = this.#i, r = this.#d(e.precio), i = e.descuento ? `<span class="tachado">${d(this.#d(e.precioOriginal), n)}</span>${e.cantidad} × <span class="desc">${d(r, n)}</span><span class="dto">-${e.descuento}%</span>` : `${e.cantidad} × ${d(r, n)}`, a = `<button type="button" data-a="menos" data-i="${t}" title="Quitar una" ${e.cantidad > 1 ? "" : "disabled"}>−</button><span class="cant">${e.cantidad}</span><button type="button" data-a="mas" data-i="${t}" title="Añadir una">+</button>`;
			return `<li class="linea"><span class="nombre">${h(e.nombre)}</span><span class="unit">${i}</span><span class="sub">${d(l(r * e.cantidad), n)}</span><span class="ctrl">${a}<button type="button" class="quitar" data-a="quitar" data-i="${t}" title="Eliminar del carrito">X</button></span></li>`;
		}).join("") : "<li><i>No puedes confirmar el pedido porque el carrito está vacío. Añade al menos un producto desde Descubrimiento.</i></li>";
		this.shadowRoot.innerHTML = `
      <style>${g}</style>
      <div class="box${this.#r ? " bf" : ""}">
        <h2>Compra</h2>
        ${this.#r ? `<p class="campana"><b>${h(this.#r.etiqueta)}</b><span>Los precios del carrito ya llevan la rebaja</span></p>` : ""}
        <p class="meta">${e}</p>
        <ul class="lineas">${t}</ul>
        <p class="total"><b>Total: ${d(this.#f(), this.#i)}</b></p>
        <div class="row">
          <button type="button" data-a="ok" ${this.#t && this.#e.length ? "" : "disabled"}>
            Confirmar pedido
          </button>
          <button type="button" data-a="vaciar" class="sec" ${this.#e.length ? "" : "disabled"}>Vaciar</button>
        </div>
        <p class="ok">${h(this.#n)}</p>
      </div>`, this.shadowRoot.querySelector("[data-a=\"ok\"]").onclick = () => this.#p(), this.shadowRoot.querySelector("ul.lineas").onclick = (e) => {
			let t = e.target.closest("button[data-i]");
			if (!t) return;
			let n = this.#e[Number(t.dataset.i)];
			n && (t.dataset.a === "mas" && (n.cantidad += 1), t.dataset.a === "menos" && (n.cantidad = Math.max(1, n.cantidad - 1)), t.dataset.a === "quitar" && (this.#e.splice(Number(t.dataset.i), 1), this.#n = `Eliminado: ${n.nombre}`), this.#m());
		}, this.shadowRoot.querySelector("[data-a=\"vaciar\"]").onclick = () => {
			this.#e = [], this.#n = "Carrito vacío", this.#m();
		};
	}
};
customElements.get("ucjc-compra") || customElements.define("ucjc-compra", _);
var v = {
	nombre: "compra",
	version: "0.2.2"
};
export { v as default };
