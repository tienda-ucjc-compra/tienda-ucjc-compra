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
}, t = (e, t) => Math.round(e * (100 - t)) / 100, n = "ucjc:descubrimiento:anadir-al-carrito@1", r = "ucjc:identidad:sesion-cambiada@1", i = "ucjc:compra:pedido-confirmado@1", a = "ucjc:compra:pedido-confirmado@2", o = "ucjc:descubrimiento:campana-cambiada@1", s = "ucjc:descubrimiento:moneda-cambiada@1", c = "ucjc:compra:carrito-cambiado@1", l = "ucjc:compra:checkout-iniciado@1", u = "ucjc:identidad:preferencias-cambiadas@1", d = "ucjc:descubrimiento:seleccion-cambiada@1", f = "ucjc:datos:lista-pedidos-cambiada@1", p = {
	es: {
		titulo: "Compra",
		rebaja: "Los precios del carrito ya llevan la rebaja",
		sesion: "Sesión:",
		sinSesion: "Inicio de sesión necesario para realizar el pedido",
		vacio: "No puedes confirmar el pedido porque el carrito está vacío. Añade al menos un producto desde Descubrimiento.",
		total: "Total:",
		tramitar: "Tramitar pedido",
		confirmar: "Confirmar pedido",
		volver: "Volver al carrito",
		vaciar: "Vaciar",
		resumen: (e) => `Revisa tu pedido antes de confirmarlo (unidades: ${e})`,
		quitarUna: "Quitar una",
		anadirUna: "Añadir una",
		eliminar: "Eliminar del carrito",
		anadido: (e) => `Añadido: ${e}`,
		eliminado: (e) => `Eliminado: ${e}`,
		vaciado: "Carrito vacío",
		confirmado: (e, t) => `Pedido ${e} confirmado (${t})`,
		viendo: "Estás viendo:",
		yaTienes: (e) => `Ya tienes ${e} en el carrito`,
		pedidos: (e) => `Pedidos en Mis pedidos: ${e}`,
		registrado: (e) => `El pedido ${e} ya está en Mis pedidos`
	},
	en: {
		titulo: "Cart",
		rebaja: "Cart prices already include the discount",
		sesion: "Signed in as:",
		sinSesion: "Sign in to place your order",
		vacio: "You cannot place an order because your cart is empty. Add at least one product from the catalogue.",
		total: "Total:",
		tramitar: "Checkout",
		confirmar: "Place order",
		volver: "Back to cart",
		vaciar: "Empty cart",
		resumen: (e) => `Review your order before placing it (items: ${e})`,
		quitarUna: "Remove one",
		anadirUna: "Add one",
		eliminar: "Remove from cart",
		anadido: (e) => `Added: ${e}`,
		eliminado: (e) => `Removed: ${e}`,
		vaciado: "Cart emptied",
		confirmado: (e, t) => `Order ${e} placed (${t})`,
		viendo: "You are viewing:",
		yaTienes: (e) => `You already have ${e} in your cart`,
		pedidos: (e) => `Orders in My orders: ${e}`,
		registrado: (e) => `Order ${e} is now in My orders`
	},
	lt: {
		titulo: "Krepšelis",
		rebaja: "Krepšelio kainos jau su nuolaida",
		sesion: "Prisijungęs:",
		sinSesion: "Norėdami užsakyti, prisijunkite",
		vacio: "Negalite pateikti užsakymo, nes krepšelis tuščias. Įdėkite bent vieną prekę iš katalogo.",
		total: "Iš viso:",
		tramitar: "Pirkti",
		confirmar: "Patvirtinti užsakymą",
		volver: "Grįžti į krepšelį",
		vaciar: "Ištuštinti",
		resumen: (e) => `Peržiūrėkite užsakymą prieš patvirtindami (vienetų: ${e})`,
		quitarUna: "Sumažinti",
		anadirUna: "Padidinti",
		eliminar: "Pašalinti iš krepšelio",
		anadido: (e) => `Įdėta: ${e}`,
		eliminado: (e) => `Pašalinta: ${e}`,
		vaciado: "Krepšelis ištuštintas",
		confirmado: (e, t) => `Užsakymas ${e} patvirtintas (${t})`,
		viendo: "Žiūrite:",
		yaTienes: (e) => `Krepšelyje jau turite: ${e}`,
		pedidos: (e) => `Užsakymų sąraše: ${e}`,
		registrado: (e) => `Užsakymas ${e} jau jūsų užsakymų sąraše`
	}
}, m = {
	EUR: 1,
	USD: 1.1,
	GBP: .85
}, h = (e) => Math.round(e * 100) / 100, g = (e, t) => h(e * m[t]), _ = (e, t) => {
	let n = e.toFixed(2);
	return t === "USD" ? `$${n}` : t === "GBP" ? `£${n}` : `${n} €`;
}, v = () => window.ucjcCampus?.version === "1" ? window.ucjcCampus : null;
function y(e, t) {
	let n = v();
	n ? n.emitir(e, t) : window.dispatchEvent(new CustomEvent(e, { detail: t }));
}
function b(e, t) {
	let n = v();
	return n ? n.escuchar(e, t) : (window.addEventListener(e, t), () => window.removeEventListener(e, t));
}
var x = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), S = "\n  /* Contrato ucjc-presentacion-campus@1: color, tipografía, radios y espaciados salen de las variables\n     --ucjc-* del shell (llegan al Shadow DOM por herencia). Los valores tras la coma son la reserva,\n     los mismos que comun/campus.css, por si la pieza se abre fuera de la tienda. */\n  :host { display:block; font-family:var(--ucjc-font-sans, \"Segoe UI\", sans-serif); font-size:15px; line-height:1.45; color:var(--ucjc-ink, #1a242c); }\n  .box { background:var(--ucjc-panel, #fbfcfb); border:1px solid var(--ucjc-edge, #d9e1dd); border-radius:var(--ucjc-radius, 6px); padding:var(--ucjc-space, 0.75rem) var(--ucjc-space-lg, 1.25rem); }\n  h2 { margin:0 0 .35rem; font-family:var(--ucjc-font-display, Georgia, serif); font-size:1.1rem; color:var(--ucjc-brand, #0b3d4a); }\n  .meta { color:var(--ucjc-muted, #5a6a76); font-size:.85rem; margin-bottom:var(--ucjc-space, 0.75rem); }\n  ul { margin:.4rem 0 .8rem; padding-left:1.1rem; }\n  li { margin:.2rem 0; }\n  li.linea { list-style:none; display:grid; grid-template-columns:minmax(0,1fr) auto auto auto; gap:.2rem .9rem; align-items:start; margin:.55rem 0; }\n  /* en una pieza estrecha (móvil) el nombre ocupa su propia fila y debajo van precio, subtotal y botones */\n  .box { container-type:inline-size; }\n  @container (max-width: 28rem) {\n    li.linea { grid-template-columns:minmax(0,1fr) auto auto; }\n    li.linea .nombre { grid-column:1 / -1; }\n    li.linea .unit { text-align:left; }\n  }\n  ul.lineas { padding-left:0; }\n  .nombre { word-break:break-word; }\n  .unit { text-align:right; white-space:nowrap; }\n  .tachado { display:block; text-decoration:line-through; color:var(--ucjc-muted, #5a6a76); }\n  .desc { color:var(--ucjc-warn, #8a3a3a); font-weight:700; }\n  .dto { background:var(--ucjc-warn, #8a3a3a); color:var(--ucjc-panel, #fbfcfb); font-weight:700; font-size:.8rem; border-radius:var(--ucjc-radius, 6px); padding:0 .3rem; margin-left:.35rem; }\n  .ctrl { display:flex; gap:.25rem; align-items:center; }\n  .cant { min-width:1.6rem; text-align:center; font-weight:700; }\n  .ctrl button { padding:.1rem .5rem; min-width:1.8rem; background:var(--ucjc-mist, #e6ece8); color:var(--ucjc-ink, #1a242c); }\n  .ctrl button.quitar { background:transparent; color:var(--ucjc-warn, #8a3a3a); font-weight:700; }\n  .sub { text-align:right; font-weight:700; white-space:nowrap; }\n  .total { color:var(--ucjc-brand, #0b3d4a); }\n  .row { display:flex; flex-wrap:wrap; gap:.5rem; align-items:center; }\n  button { font:inherit; border:0; border-radius:var(--ucjc-radius, 6px); padding:.45rem .85rem; cursor:pointer; background:var(--ucjc-brand, #0b3d4a); color:var(--ucjc-panel, #fbfcfb); }\n  button:hover:not(:disabled) { background:var(--ucjc-brand-bright, #146b7a); }\n  button.sec { background:var(--ucjc-mist, #e6ece8); color:var(--ucjc-ink, #1a242c); }\n  button.sec:hover:not(:disabled) { background:var(--ucjc-edge, #d9e1dd); }\n  button:disabled { opacity:.45; cursor:not-allowed; }\n  .ok { color:var(--ucjc-leaf, #2f6f4e); font-size:.85rem; min-height:1.2em; }\n\n  /* modo Black Friday: se activa al recibir campana-cambiada@1 con activa=true.\n     Fondo de tinta y textos de panel; los acentos se mezclan desde las variables con color-mix. */\n  .box.bf { background:var(--ucjc-ink, #1a242c); border:2px solid var(--ucjc-panel, #fbfcfb); color:var(--ucjc-panel, #fbfcfb); }\n  .bf h2 { color:var(--ucjc-panel, #fbfcfb); text-transform:uppercase; letter-spacing:.04em; }\n  .bf .meta, .bf .tachado { color:color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 70%, transparent); }\n  .bf .desc { color:color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 45%, var(--ucjc-panel, #fbfcfb)); }\n  .bf .dto { background:color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 45%, var(--ucjc-panel, #fbfcfb)); color:var(--ucjc-ink, #1a242c); }\n  .bf .ctrl button { background:color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 15%, var(--ucjc-ink, #1a242c)); color:var(--ucjc-panel, #fbfcfb); }\n  .bf .ctrl button.quitar { background:transparent; color:color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 45%, var(--ucjc-panel, #fbfcfb)); }\n  .bf .ok { color:color-mix(in srgb, var(--ucjc-leaf, #2f6f4e) 45%, var(--ucjc-panel, #fbfcfb)); }\n  .bf .aviso-error { color:color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 45%, var(--ucjc-panel, #fbfcfb)); }\n  .bf .total { color:var(--ucjc-panel, #fbfcfb); font-size:1.1rem; }\n  .bf button { background:var(--ucjc-panel, #fbfcfb); color:var(--ucjc-ink, #1a242c); font-weight:700; }\n  .bf button.sec { background:color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 15%, var(--ucjc-ink, #1a242c)); color:var(--ucjc-panel, #fbfcfb); }\n  .campana { display:flex; justify-content:space-between; align-items:center; gap:.5rem; flex-wrap:wrap;\n    background:var(--ucjc-panel, #fbfcfb); color:var(--ucjc-ink, #1a242c); border-radius:var(--ucjc-radius, 6px); padding:.5rem var(--ucjc-space, 0.75rem); margin:0 0 var(--ucjc-space, 0.75rem); }\n  .campana b { font-family:var(--ucjc-font-display, Georgia, serif); font-size:1rem; text-transform:uppercase; }\n  .campana span { font-size:.85rem; }\n\n  .aviso-error {\n    color:var(--ucjc-warn, #8a3a3a);\n    font-weight:700;\n  }\n\n  /* seleccion-cambiada@1, lista-pedidos-cambiada@1 y checkout */\n  .seleccion, .pedidos, .checkout p { font-size:.85rem; margin:.4rem 0 var(--ucjc-space, 0.75rem); }\n  .seleccion { border-left:3px solid var(--ucjc-brand-bright, #146b7a); padding-left:.5rem; }\n  .pedidos { color:var(--ucjc-leaf, #2f6f4e); }\n  li.linea.viendo { background:var(--ucjc-mist, #e6ece8); border-radius:var(--ucjc-radius, 6px); padding:.25rem .4rem; }\n  .bf li.linea.viendo { background:color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 12%, transparent); }\n  .bf .pedidos { color:color-mix(in srgb, var(--ucjc-leaf, #2f6f4e) 45%, var(--ucjc-panel, #fbfcfb)); }\n\n  /* preferencias-cambiadas@1: densidad compacta */\n  .box.compacta { font-size:.85rem; line-height:1.25; padding:.35rem var(--ucjc-space, 0.75rem); }\n  .compacta h2, .compacta .meta { margin-bottom:.15rem; }\n  .compacta li.linea { margin:.2rem 0; }\n  .compacta button { padding:.2rem .55rem; }\n  .compacta .seleccion, .compacta .pedidos, .compacta .checkout p { margin:.2rem 0; }\n", C = class extends HTMLElement {
	#e = [];
	#t = null;
	#n = null;
	#r = "es";
	#i = "comoda";
	#a = null;
	#o = null;
	#s = null;
	#c = !1;
	#l = null;
	#u = "EUR";
	#d = [];
	#f = (n) => {
		let r = n.detail || {}, i = String(r.productoId ?? ""), a = String(r.nombre ?? "Producto"), o = Number(r.precio) || 0, s = Math.max(1, Number(r.cantidad) || 1), c = this.#l ? e[i] : null, l = c && t(c.precioOriginal, c.descuento) === o, u = this.#e.find((e) => (e.productoId || e.nombre) === (i || a) && e.precio === o);
		u ? u.cantidad += s : this.#e.push({
			productoId: i,
			nombre: a,
			precio: o,
			cantidad: s,
			...l ? c : {}
		});
		let d = r.nombre || r.productoId;
		this.#n = (e) => e.anadido(d), this.#C();
	};
	#p = (e) => {
		let t = e.detail || {}, n = t.autenticado ? t.usuario?.id ?? null : null;
		n !== this.#t && (this.#s = null), this.#t = n, this.#E();
	};
	#m = (e) => {
		let t = e.detail || {};
		this.#l = t.activa ? {
			codigo: t.codigo,
			etiqueta: t.etiqueta || "Campaña activa"
		} : null, this.#E();
	};
	#h = (e) => {
		let { moneda: t } = e.detail || {};
		Object.hasOwn(m, t) && t !== this.#u && (this.#u = t, this.#C());
	};
	#g = (e) => {
		let { idioma: t, densidad: n } = e.detail || {};
		if (typeof t == "string" && t) {
			let e = t.toLowerCase().split("-")[0];
			this.#r = Object.hasOwn(p, e) ? e : "es";
		}
		(n === "comoda" || n === "compacta") && (this.#i = n), this.#E();
	};
	#_ = (e) => {
		let t = e.detail || {};
		this.#a = t.productoId ? {
			productoId: String(t.productoId),
			nombre: String(t.nombre ?? t.productoId),
			precio: Number(t.precio) || 0
		} : null, this.#E();
	};
	#v = (e) => {
		let t = e.detail || {};
		this.#o = {
			usuarioId: t.usuarioId ?? null,
			total: Math.max(0, Number(t.totalPedidos) || 0),
			ultimo: t.ultimoPedidoId ?? null
		}, this.#E();
	};
	connectedCallback() {
		this.shadowRoot || this.attachShadow({ mode: "open" }), v() || console.info("[compra] sin ucjcCampus: se usan los valores de reserva y window.dispatchEvent"), this.#d.forEach((e) => e()), this.#d = [
			b(n, this.#f),
			b(r, this.#p),
			b(o, this.#m),
			b(s, this.#h),
			b(u, this.#g),
			b(d, this.#_),
			b(f, this.#v)
		], this.#C();
	}
	disconnectedCallback() {
		this.#d.forEach((e) => e()), this.#d = [];
	}
	#y() {
		return this.#e.reduce((e, t) => e + t.precio * t.cantidad, 0);
	}
	#b(e) {
		return g(e, this.#u);
	}
	#x() {
		return h(this.#e.reduce((e, t) => e + this.#b(t.precio) * t.cantidad, 0));
	}
	#S() {
		return this.#e.reduce((e, t) => e + t.cantidad, 0);
	}
	#C() {
		this.#E(), y(c, {
			lineas: this.#e.map(({ productoId: e, nombre: t, precio: n, cantidad: r }) => ({
				productoId: e,
				nombre: t,
				precio: this.#b(n),
				cantidad: r
			})),
			totalLineas: this.#S(),
			momento: (/* @__PURE__ */ new Date()).toISOString()
		});
	}
	#w() {
		this.#e.length && (this.#c = !0, this.#n = null, this.#E(), y(l, {
			totalLineas: this.#S(),
			totalImporte: this.#x(),
			moneda: this.#u,
			momento: (/* @__PURE__ */ new Date()).toISOString()
		}));
	}
	#T() {
		if (!this.#c || !this.#t || !this.#e.length) return;
		let e = `PED-${Date.now()}`, t = this.#e.map(({ productoId: e, nombre: t, precio: n, cantidad: r }) => ({
			productoId: e,
			nombre: t,
			precio: n,
			cantidad: r
		})), n = {
			pedidoId: e,
			usuarioId: this.#t,
			creadoEn: (/* @__PURE__ */ new Date()).toISOString(),
			total: Number(this.#y().toFixed(2)),
			lineas: t
		}, r = this.#u;
		this.#s = e;
		let o = t.map((e) => ({
			...e,
			precio: this.#b(e.precio)
		}));
		y(a, {
			pedidoId: e,
			usuarioId: n.usuarioId,
			creadoEn: n.creadoEn,
			total: h(o.reduce((e, t) => e + t.precio * t.cantidad, 0)),
			lineas: o,
			moneda: r,
			...this.#l?.codigo ? { campaña: String(this.#l.codigo) } : {}
		}), y(i, n);
		let s = _(this.#x(), this.#u);
		this.#e = [], this.#n = (t) => t.confirmado(e, s), this.#C();
	}
	#E() {
		let e = p[this.#r], t = this.#u;
		this.#e.length || (this.#c = !1);
		let n = this.#t ? `${e.sesion} <b>${x(this.#t)}</b>` : `<span class="aviso-error">${e.sinSesion}</span>`, r = this.#e.length ? this.#e.map((n, r) => {
			let i = this.#b(n.precio), a = n.descuento ? `<span class="tachado">${_(this.#b(n.precioOriginal), t)}</span>${n.cantidad} × <span class="desc">${_(i, t)}</span><span class="dto">-${n.descuento}%</span>` : `${n.cantidad} × ${_(i, t)}`, o = `<button type="button" data-a="menos" data-i="${r}" title="${e.quitarUna}" ${n.cantidad > 1 ? "" : "disabled"}>−</button><span class="cant">${n.cantidad}</span><button type="button" data-a="mas" data-i="${r}" title="${e.anadirUna}">+</button>`;
			return `<li class="linea${n.productoId === this.#a?.productoId ? " viendo" : ""}"><span class="nombre">${x(n.nombre)}</span><span class="unit">${a}</span><span class="sub">${_(h(i * n.cantidad), t)}</span><span class="ctrl">${o}<button type="button" class="quitar" data-a="quitar" data-i="${r}" title="${e.eliminar}">X</button></span></li>`;
		}).join("") : `<li><i>${e.vacio}</i></li>`, i = "";
		if (this.#a) {
			let { productoId: n, nombre: r, precio: a } = this.#a, o = this.#e.filter((e) => e.productoId === n).reduce((e, t) => e + t.cantidad, 0);
			i = `<p class="seleccion">${e.viendo} <b>${x(r)}</b> · ${_(this.#b(a), t)}${o ? ` · ${e.yaTienes(o)}` : ""}</p>`;
		}
		let a = "";
		this.#t && this.#o?.usuarioId === this.#t && (a = `<p class="pedidos">${this.#s && this.#o.ultimo === this.#s ? `${x(e.registrado(this.#s))}. ` : ""}${e.pedidos(this.#o.total)}</p>`);
		let o = `<button type="button" data-a="vaciar" class="sec" ${this.#e.length ? "" : "disabled"}>${e.vaciar}</button>`, s = this.#c ? `<div class="checkout">
          <p>${e.resumen(this.#S())}</p>
          <div class="row">
            <button type="button" data-a="ok" ${this.#t ? "" : "disabled"}>${e.confirmar}</button>
            <button type="button" data-a="volver" class="sec">${e.volver}</button>
            ${o}
          </div>
        </div>` : `<div class="row">
          <button type="button" data-a="pagar" ${this.#e.length ? "" : "disabled"}>${e.tramitar}</button>
          ${o}
        </div>`;
		this.shadowRoot.innerHTML = `
      <style>${S}</style>
      <div class="box${this.#l ? " bf" : ""}${this.#i === "compacta" ? " compacta" : ""}" lang="${this.#r}">
        <h2>${e.titulo}</h2>
        ${this.#l ? `<p class="campana"><b>${x(this.#l.etiqueta)}</b><span>${e.rebaja}</span></p>` : ""}
        <p class="meta">${n}</p>
        ${i}
        <ul class="lineas">${r}</ul>
        <p class="total"><b>${e.total} ${_(this.#x(), t)}</b></p>
        ${s}
        <p class="ok">${x(this.#n ? this.#n(e) : "")}</p>
        ${a}
      </div>`;
		let c = (e, t) => {
			let n = this.shadowRoot.querySelector(`[data-a="${e}"]`);
			n && (n.onclick = t);
		};
		c("pagar", () => this.#w()), c("ok", () => this.#T()), c("volver", () => {
			this.#c = !1, this.#E();
		}), c("vaciar", () => {
			this.#e = [], this.#n = (e) => e.vaciado, this.#C();
		}), this.shadowRoot.querySelector("ul.lineas").onclick = (e) => {
			let t = e.target.closest("button[data-i]");
			if (!t) return;
			let n = this.#e[Number(t.dataset.i)];
			n && (t.dataset.a === "mas" && (n.cantidad += 1), t.dataset.a === "menos" && (n.cantidad = Math.max(1, n.cantidad - 1)), t.dataset.a === "quitar" && (this.#e.splice(Number(t.dataset.i), 1), this.#n = (e) => e.eliminado(n.nombre)), this.#C());
		};
	}
};
customElements.get("ucjc-compra") || customElements.define("ucjc-compra", C);
var w = {
	nombre: "compra",
	version: "0.3.0"
};
export { w as default };
