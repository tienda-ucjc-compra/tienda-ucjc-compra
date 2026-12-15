// src/rebajas.js
var e = {
	"prod-101": {
		precioOriginal: 19.99,
		descuentos: [20]
	},
	"prod-102": {
		precioOriginal: 39.95,
		descuentos: [30]
	},
	"prod-103": {
		precioOriginal: 45,
		descuentos: [25]
	},
	"prod-104": {
		precioOriginal: 55,
		descuentos: [35, 25]
	},
	"prod-105": {
		precioOriginal: 29.9,
		descuentos: [20, 15]
	},
	"prod-106": {
		precioOriginal: 4.5,
		descuentos: [15]
	},
	"prod-107": {
		precioOriginal: 9.95,
		descuentos: [40]
	},
	"prod-108": {
		precioOriginal: 5,
		descuentos: [10]
	}
}, t = {
	"prod-101": 16.68,
	"prod-102": 33.34,
	"prod-103": 37.55,
	"prod-104": 45.9,
	"prod-105": 24.95,
	"prod-106": 3.76,
	"prod-107": 8.3,
	"prod-108": 4.17
}, n = (e, t) => Math.round(e * (100 - t)) / 100, r = (t, r) => {
	let i = e[t], a = i?.descuentos.find((e) => n(i.precioOriginal, e) === r);
	return a ? {
		precioOriginal: i.precioOriginal,
		descuento: a
	} : null;
}, i = "ucjc:descubrimiento:anadir-al-carrito@1", a = "ucjc:identidad:sesion-cambiada@1", o = "ucjc:compra:pedido-confirmado@1", s = "ucjc:compra:pedido-confirmado@2", c = "ucjc:descubrimiento:campana-cambiada@1", l = "ucjc:descubrimiento:moneda-cambiada@1", u = "ucjc:compra:carrito-cambiado@1", d = "ucjc:compra:checkout-iniciado@1", f = "ucjc:identidad:preferencias-cambiadas@1", p = "ucjc:descubrimiento:seleccion-cambiada@1", m = "ucjc:datos:lista-pedidos-cambiada@1", h = "ucjc:descubrimiento:anadir-al-carrito@2", g = "ucjc:compra:carrito-cambiado@2", _ = "ucjc:datos:lista-pedidos-cambiada@2", v = [
	"carga",
	"pedido",
	"logout",
	"login"
], y = {
	es: {
		titulo: "Compra",
		rebaja: "Los precios del carrito ya llevan la rebaja",
		sesion: "Sesión:",
		sinSesion: "Inicio de sesión necesario para realizar el pedido",
		vacio: "Tu carrito está vacío. Añade productos desde Descubrimiento.",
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
		vacio: "Your cart is empty. Add products from the catalogue.",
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
		vacio: "Krepšelis tuščias. Įdėkite prekių iš katalogo.",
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
}, b = {
	EUR: 1,
	USD: 1.1,
	GBP: .85
}, x = (e) => Math.round(e * 100) / 100, S = (i, a, o) => {
	let s = a === "GBP" ? t[o] : void 0;
	if (s !== void 0) {
		if (i === e[o].precioOriginal) return s;
		let t = r(o, i);
		if (t) return n(s, t.descuento);
	}
	return x(i * b[a]);
}, C = (t, r, i) => {
	if (r === "EUR") return t;
	let a = e[i];
	if (a) {
		let e = [a.precioOriginal, ...a.descuentos.map((e) => n(a.precioOriginal, e))].find((e) => S(e, r, i) === t);
		if (e !== void 0) return e;
	}
	return x(t / b[r]);
}, w = (e, t) => {
	let n = e.toFixed(2);
	return t === "USD" ? `$${n}` : t === "GBP" ? `£${n}` : `${n} €`;
}, T = () => window.ucjcCampus?.version === "1" ? window.ucjcCampus : null;
function E(e, t) {
	let n = T();
	n ? n.emitir(e, t) : window.dispatchEvent(new CustomEvent(e, { detail: t }));
}
function D(e, t) {
	let n = T();
	return n ? n.escuchar(e, t) : (window.addEventListener(e, t), () => window.removeEventListener(e, t));
}
var O = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), k = "\n  /* Contrato ucjc-presentacion-campus@1: color, tipografía, radios y espaciados salen de las variables\n     --ucjc-* del shell (llegan al Shadow DOM por herencia). Los valores tras la coma son la reserva,\n     los mismos que comun/campus.css, por si la pieza se abre fuera de la tienda. */\n  :host { display:block; font-family:var(--ucjc-font-sans, \"Segoe UI\", sans-serif); font-size:15px; line-height:1.45; color:var(--ucjc-ink, #1a242c); }\n  .box { background:var(--ucjc-panel, #fbfcfb); border:1px solid var(--ucjc-edge, #d9e1dd); border-radius:var(--ucjc-radius, 6px); padding:var(--ucjc-space, 0.75rem) var(--ucjc-space-lg, 1.25rem); }\n  h2 { margin:0 0 .35rem; font-family:var(--ucjc-font-display, Georgia, serif); font-size:1.1rem; color:var(--ucjc-brand, #0b3d4a); }\n  .meta { color:var(--ucjc-muted, #5a6a76); font-size:.85rem; margin-bottom:var(--ucjc-space, 0.75rem); }\n  ul { margin:.4rem 0 .8rem; padding-left:1.1rem; }\n  li { margin:.2rem 0; }\n  li.linea { list-style:none; display:grid; grid-template-columns:minmax(0,1fr) auto auto auto; gap:.2rem .9rem; align-items:start; margin:.55rem 0; }\n  /* en una pieza estrecha (móvil) el nombre ocupa su propia fila y debajo van precio, subtotal y botones */\n  .box { container-type:inline-size; }\n  @container (max-width: 28rem) {\n    li.linea { grid-template-columns:minmax(0,1fr) auto auto; }\n    li.linea .nombre { grid-column:1 / -1; }\n    li.linea .unit { text-align:left; }\n  }\n  ul.lineas { padding-left:0; }\n  .nombre { word-break:break-word; }\n  .unit { text-align:right; white-space:nowrap; }\n  .tachado { display:block; text-decoration:line-through; color:var(--ucjc-muted, #5a6a76); }\n  .desc { color:var(--ucjc-warn, #8a3a3a); font-weight:700; }\n  .dto { background:var(--ucjc-warn, #8a3a3a); color:var(--ucjc-panel, #fbfcfb); font-weight:700; font-size:.8rem; border-radius:var(--ucjc-radius, 6px); padding:0 .3rem; margin-left:.35rem; }\n  .ctrl { display:flex; gap:.25rem; align-items:center; }\n  .cant { min-width:1.6rem; text-align:center; font-weight:700; }\n  .ctrl button { padding:.1rem .5rem; min-width:1.8rem; background:var(--ucjc-mist, #e6ece8); color:var(--ucjc-ink, #1a242c); }\n  .ctrl button.quitar { background:transparent; color:var(--ucjc-warn, #8a3a3a); font-weight:700; }\n  .sub { text-align:right; font-weight:700; white-space:nowrap; }\n  .total { color:var(--ucjc-brand, #0b3d4a); }\n  .row { display:flex; flex-wrap:wrap; gap:.5rem; align-items:center; }\n  button { font:inherit; border:0; border-radius:var(--ucjc-radius, 6px); padding:.45rem .85rem; cursor:pointer; background:var(--ucjc-brand, #0b3d4a); color:var(--ucjc-panel, #fbfcfb); }\n  button:hover:not(:disabled) { background:var(--ucjc-brand-bright, #146b7a); }\n  button.sec { background:var(--ucjc-mist, #e6ece8); color:var(--ucjc-ink, #1a242c); }\n  button.sec:hover:not(:disabled) { background:var(--ucjc-edge, #d9e1dd); }\n  button:disabled { opacity:.45; cursor:not-allowed; }\n  .anuncio { position:absolute; width:1px; height:1px; margin:-1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; }\n  h2:focus:not(:focus-visible) { outline:none; }\n  .ok { color:var(--ucjc-leaf, #2f6f4e); font-size:.85rem; min-height:1.2em; }\n\n  /* modo Black Friday: se activa al recibir campana-cambiada@1 con activa=true.\n     Fondo de tinta y textos de panel; los acentos se mezclan desde las variables con color-mix. */\n  .box.bf { background:var(--ucjc-ink, #1a242c); border:2px solid var(--ucjc-panel, #fbfcfb); color:var(--ucjc-panel, #fbfcfb); }\n  .bf h2 { color:var(--ucjc-panel, #fbfcfb); text-transform:uppercase; letter-spacing:.04em; }\n  .bf .meta, .bf .tachado { color:color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 70%, transparent); }\n  .bf .desc { color:color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 45%, var(--ucjc-panel, #fbfcfb)); }\n  .bf .dto { background:color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 45%, var(--ucjc-panel, #fbfcfb)); color:var(--ucjc-ink, #1a242c); }\n  .bf .ctrl button { background:color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 15%, var(--ucjc-ink, #1a242c)); color:var(--ucjc-panel, #fbfcfb); }\n  .bf .ctrl button.quitar { background:transparent; color:color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 45%, var(--ucjc-panel, #fbfcfb)); }\n  .bf .ok { color:color-mix(in srgb, var(--ucjc-leaf, #2f6f4e) 45%, var(--ucjc-panel, #fbfcfb)); }\n  .bf .aviso-error { color:color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 45%, var(--ucjc-panel, #fbfcfb)); }\n  .bf .total { color:var(--ucjc-panel, #fbfcfb); font-size:1.1rem; }\n  .bf button { background:var(--ucjc-panel, #fbfcfb); color:var(--ucjc-ink, #1a242c); font-weight:700; }\n  .bf button.sec { background:color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 15%, var(--ucjc-ink, #1a242c)); color:var(--ucjc-panel, #fbfcfb); }\n  .campana { display:flex; justify-content:space-between; align-items:center; gap:.5rem; flex-wrap:wrap;\n    background:var(--ucjc-panel, #fbfcfb); color:var(--ucjc-ink, #1a242c); border-radius:var(--ucjc-radius, 6px); padding:.5rem var(--ucjc-space, 0.75rem); margin:0 0 var(--ucjc-space, 0.75rem); }\n  .campana b { font-family:var(--ucjc-font-display, Georgia, serif); font-size:1rem; text-transform:uppercase; }\n  .campana span { font-size:.85rem; }\n\n  .aviso-error {\n    color:var(--ucjc-warn, #8a3a3a);\n    font-weight:700;\n  }\n\n  /* seleccion-cambiada@1, lista-pedidos-cambiada@1 y checkout */\n  .seleccion, .pedidos, .checkout p { font-size:.85rem; margin:.4rem 0 var(--ucjc-space, 0.75rem); }\n  .seleccion { border-left:3px solid var(--ucjc-brand-bright, #146b7a); padding-left:.5rem; }\n  .pedidos { color:var(--ucjc-leaf, #2f6f4e); }\n  li.linea.viendo { background:var(--ucjc-mist, #e6ece8); border-radius:var(--ucjc-radius, 6px); padding:.25rem .4rem; }\n  .bf li.linea.viendo { background:color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 12%, transparent); }\n  .bf .pedidos { color:color-mix(in srgb, var(--ucjc-leaf, #2f6f4e) 45%, var(--ucjc-panel, #fbfcfb)); }\n\n  /* preferencias-cambiadas@1: densidad compacta */\n  .box.compacta { font-size:.85rem; line-height:1.25; padding:.35rem var(--ucjc-space, 0.75rem); }\n  .compacta h2, .compacta .meta { margin-bottom:.15rem; }\n  .compacta li.linea { margin:.2rem 0; }\n  .compacta button { padding:.2rem .55rem; }\n  .compacta .seleccion, .compacta .pedidos, .compacta .checkout p { margin:.2rem 0; }\n", A = class extends HTMLElement {
	#e = [];
	#t = 0;
	#n = null;
	#r = null;
	#i = "es";
	#a = "comoda";
	#o = null;
	#s = null;
	#c = null;
	#l = !1;
	#u = null;
	#d = "EUR";
	#f = [];
	#p = [];
	#m(e, t, n) {
		let r = this.#p.findIndex((r) => r.version !== e && r.productoId === t && r.cantidad === n);
		if (r >= 0) return { repetido: this.#p.splice(r, 1)[0] };
		let i = {
			version: e,
			productoId: t,
			cantidad: n,
			linea: null
		};
		return this.#p.push(i), queueMicrotask(() => {
			let e = this.#p.indexOf(i);
			e >= 0 && this.#p.splice(e, 1);
		}), { apunte: i };
	}
	#h = (e) => this.#_(e.detail || {}, 1);
	#g = (e) => {
		let t = e.detail || {};
		Object.hasOwn(b, t.moneda) && this.#_(t, 2);
	};
	#_(e, t) {
		let n = String(e.productoId ?? ""), i = String(e.nombre ?? "Producto"), a = Number(e.precio);
		if (!n && e.nombre == null || !Number.isFinite(a) || a < 0) return;
		let o = Math.max(1, Math.floor(Number(e.cantidad)) || 1), { repetido: s, apunte: c } = this.#m(t, n, o), l = t === 2 ? C(a, e.moneda, n) : a, u = this.#u ? r(n, l) : null;
		if (s) {
			let r = s.linea;
			t === 2 && this.#e.includes(r) && S(r.precio, e.moneda, n) !== x(a) && (this.#v(r, l, u), this.#N());
			return;
		}
		let d = this.#e.find((e) => (e.productoId || e.nombre) === (n || i));
		d ? (d.cantidad += o, this.#v(d, l, u)) : (d = {
			productoId: n,
			nombre: i,
			precio: l,
			cantidad: o,
			clave: ++this.#t,
			...u
		}, this.#e.push(d)), c.linea = d, this.#c = null;
		let f = e.nombre || e.productoId;
		this.#r = (e) => e.anadido(f), this.#N();
	}
	#v(e, t, n) {
		e.precio = t, delete e.precioOriginal, delete e.descuento, Object.assign(e, n);
	}
	#y = (e) => {
		let t = e.detail || {}, n = t.autenticado ? t.usuario?.id ?? null : null, r = this.#n;
		this.#n = n, r && r !== n ? (this.#e = [], this.#r = null, this.#c = null, this.#N()) : this.#z();
	};
	#b = (e) => {
		let t = e.detail || {};
		this.#u = t.activa ? {
			codigo: t.codigo,
			etiqueta: t.etiqueta || "Campaña activa"
		} : null, this.#z();
	};
	#x = (e) => {
		let { moneda: t } = e.detail || {};
		Object.hasOwn(b, t) && t !== this.#d && (this.#d = t, this.#N());
	};
	#S = (e) => {
		let { idioma: t, densidad: n } = e.detail || {};
		if (typeof t == "string" && t) {
			let e = t.toLowerCase().split("-")[0];
			this.#i = Object.hasOwn(y, e) ? e : "es";
		}
		(n === "comoda" || n === "compacta") && (this.#a = n), this.#z();
	};
	#C = (e) => {
		let t = e.detail || {};
		this.#o = t.productoId ? {
			productoId: String(t.productoId),
			nombre: String(t.nombre ?? t.productoId),
			precio: Number(t.precio) || 0
		} : null, this.#z();
	};
	#w = /* @__PURE__ */ new Map();
	#T = !1;
	#E(e) {
		this.#s = {
			usuarioId: e.usuarioId ?? null,
			total: Math.max(0, Number(e.totalPedidos) || 0),
			ultimo: e.ultimoPedidoId ?? null
		}, this.#z();
	}
	#D = (e) => {
		this.#T || this.#E(e.detail || {});
	};
	#O = (e) => {
		let t = e.detail || {};
		if (!Number.isInteger(t.revision) || t.revision < 1 || !v.includes(t.causa)) return;
		let n = t.usuarioId ?? "\0sin-usuario";
		t.revision <= (this.#w.get(n) ?? 0) || (this.#w.set(n, t.revision), this.#T = !0, this.#E(t));
	};
	connectedCallback() {
		this.shadowRoot || (this.attachShadow({ mode: "open" }), this.shadowRoot.innerHTML = `<style>${k}</style><div class="contenido"></div><p class="anuncio" role="status"></p>`), T() || console.info("[compra] sin ucjcCampus: se usan los valores de reserva y window.dispatchEvent"), this.#f.forEach((e) => e()), this.#f = [
			D(i, this.#h),
			D(h, this.#g),
			D(a, this.#y),
			D(c, this.#b),
			D(l, this.#x),
			D(f, this.#S),
			D(p, this.#C),
			D(m, this.#D),
			D(_, this.#O)
		], this.#N();
	}
	disconnectedCallback() {
		this.#f.forEach((e) => e()), this.#f = [];
	}
	#k() {
		return this.#e.reduce((e, t) => e + t.precio * t.cantidad, 0);
	}
	#A(e, t) {
		return S(e, this.#d, t);
	}
	#j() {
		return x(this.#e.reduce((e, t) => e + this.#A(t.precio, t.productoId) * t.cantidad, 0));
	}
	#M() {
		return this.#e.reduce((e, t) => e + t.cantidad, 0);
	}
	#N() {
		this.#z();
		let e = this.#e.map(({ productoId: e, nombre: t, precio: n, cantidad: r }) => ({
			productoId: e,
			nombre: t,
			precio: this.#A(n, e),
			cantidad: r
		})), t = (/* @__PURE__ */ new Date()).toISOString(), n = () => e.map((e) => ({ ...e }));
		E(g, {
			lineas: n(),
			totalLineas: this.#M(),
			moneda: this.#d,
			momento: t
		}), E(u, {
			lineas: n(),
			totalLineas: this.#M(),
			momento: t
		});
	}
	#P() {
		this.#e.length && (this.#l = !0, this.#r = null, this.#z(), E(d, {
			totalLineas: this.#M(),
			totalImporte: this.#j(),
			moneda: this.#d,
			momento: (/* @__PURE__ */ new Date()).toISOString()
		}));
	}
	#F() {
		if (!this.#l || !this.#n || !this.#e.length) return;
		let e = `PED-${Date.now()}`, t = this.#e.map(({ productoId: e, nombre: t, precio: n, cantidad: r }) => ({
			productoId: e,
			nombre: t,
			precio: n,
			cantidad: r
		})), n = {
			pedidoId: e,
			usuarioId: this.#n,
			creadoEn: (/* @__PURE__ */ new Date()).toISOString(),
			total: Number(this.#k().toFixed(2)),
			lineas: t
		}, r = this.#d;
		this.#c = e;
		let i = t.map((e) => ({
			...e,
			precio: this.#A(e.precio, e.productoId)
		}));
		E(s, {
			pedidoId: e,
			usuarioId: n.usuarioId,
			creadoEn: n.creadoEn,
			total: x(i.reduce((e, t) => e + t.precio * t.cantidad, 0)),
			lineas: i,
			moneda: r,
			...this.#u?.codigo ? { campaña: String(this.#u.codigo) } : {}
		}), E(o, n);
		let a = w(this.#j(), this.#d);
		this.#e = [], this.#r = (t) => t.confirmado(e, a), this.#N();
	}
	#I() {
		let e = this.shadowRoot.activeElement;
		if (!e) return null;
		let t = [...this.shadowRoot.querySelectorAll("li.linea")];
		return {
			accion: e.dataset.a,
			clave: e.dataset.k,
			posicion: t.indexOf(e.closest("li.linea"))
		};
	}
	#L(e) {
		if (!e) return;
		let t = (e) => this.shadowRoot.querySelector(`${e}:not([disabled])`), { accion: n, clave: r, posicion: i } = e, a = null;
		if (r) {
			let e = (e) => t(`[data-a="${e}"][data-k="${r}"]`);
			if (a = e(n) ?? e("mas"), !a) {
				let e = this.shadowRoot.querySelectorAll("li.linea");
				a = e[Math.min(i, e.length - 1)]?.querySelector(`[data-a="${n}"]:not([disabled])`);
			}
		} else n === "pagar" ? a = t("[data-a=\"ok\"]") ?? t("[data-a=\"volver\"]") : n === "volver" ? a = t("[data-a=\"pagar\"]") : n && (a = t(`[data-a="${n}"]`));
		(a ?? this.shadowRoot.querySelector("h2")).focus();
	}
	#R() {
		let e = this.shadowRoot.querySelector(".anuncio"), t = [...this.shadowRoot.querySelectorAll(".contenido .ok, .contenido .pedidos")].map((e) => e.textContent).filter(Boolean).join(". ");
		e.textContent !== t && (e.textContent = t);
	}
	#z() {
		let e = y[this.#i], t = this.#d;
		this.#e.length || (this.#l = !1);
		let n = this.#n ? `${e.sesion} <b>${O(this.#n)}</b>` : `<span class="aviso-error">${e.sinSesion}</span>`, r = this.#e.length ? this.#e.map((n, r) => {
			let i = this.#A(n.precio, n.productoId), a = n.descuento ? `<span class="tachado">${w(this.#A(n.precioOriginal, n.productoId), t)}</span>${n.cantidad} × <span class="desc">${w(i, t)}</span><span class="dto">-${n.descuento}%</span>` : `${n.cantidad} × ${w(i, t)}`, o = (e, t, i, a = "") => `<button type="button" data-a="${e}" data-i="${r}" data-k="${n.clave}" title="${t}" aria-label="${t}: ${O(n.nombre)}" ${a}>${i}</button>`, s = `${o("menos", e.quitarUna, "−", n.cantidad > 1 ? "" : "disabled")}<span class="cant">${n.cantidad}</span>${o("mas", e.anadirUna, "+")}`;
			return `<li class="linea${n.productoId === this.#o?.productoId ? " viendo" : ""}"><span class="nombre">${O(n.nombre)}</span><span class="unit">${a}</span><span class="sub">${w(x(i * n.cantidad), t)}</span><span class="ctrl">${s}${o("quitar", e.eliminar, "X", "class=\"quitar\"")}</span></li>`;
		}).join("") : `<li><i>${e.vacio}</i></li>`, i = "";
		if (this.#o) {
			let { productoId: n, nombre: r, precio: a } = this.#o, o = this.#e.filter((e) => e.productoId === n).reduce((e, t) => e + t.cantidad, 0);
			i = `<p class="seleccion">${e.viendo} <b>${O(r)}</b> · ${w(this.#A(a, n), t)}${o ? ` · ${e.yaTienes(o)}` : ""}</p>`;
		}
		let a = "";
		this.#n && this.#s?.usuarioId === this.#n && (a = `<p class="pedidos">${this.#c && this.#s.ultimo === this.#c ? `${O(e.registrado(this.#c))}. ` : ""}${e.pedidos(this.#s.total)}</p>`);
		let o = `<button type="button" data-a="vaciar" class="sec" ${this.#e.length ? "" : "disabled"}>${e.vaciar}</button>`, s = this.#l ? `<div class="checkout">
          <p>${e.resumen(this.#M())}</p>
          <div class="row">
            <button type="button" data-a="ok" ${this.#n ? "" : "disabled"}>${e.confirmar}</button>
            <button type="button" data-a="volver" class="sec">${e.volver}</button>
            ${o}
          </div>
        </div>` : `<div class="row">
          <button type="button" data-a="pagar" ${this.#e.length ? "" : "disabled"}>${e.tramitar}</button>
          ${o}
        </div>`, c = this.#I();
		this.shadowRoot.querySelector(".contenido").innerHTML = `
      <div class="box${this.#u ? " bf" : ""}${this.#a === "compacta" ? " compacta" : ""}" lang="${this.#i}">
        <h2 tabindex="-1">${e.titulo}</h2>
        ${this.#u ? `<p class="campana"><b>${O(this.#u.etiqueta)}</b>${this.#e.some((e) => e.descuento) ? `<span>${e.rebaja}</span>` : ""}</p>` : ""}
        <p class="meta">${n}</p>
        ${i}
        <ul class="lineas">${r}</ul>
        <p class="total"><b>${e.total} ${w(this.#j(), t)}</b></p>
        ${s}
        <p class="ok">${O(this.#r ? this.#r(e) : "")}</p>
        ${a}
      </div>`, this.#R(), this.#L(c);
		let l = (e, t) => {
			let n = this.shadowRoot.querySelector(`[data-a="${e}"]`);
			n && (n.onclick = t);
		};
		l("pagar", () => this.#P()), l("ok", () => this.#F()), l("volver", () => {
			this.#l = !1, this.#z();
		}), l("vaciar", () => {
			this.#e = [], this.#r = (e) => e.vaciado, this.#N();
		}), this.shadowRoot.querySelector("ul.lineas").onclick = (e) => {
			let t = e.target.closest("button[data-i]");
			if (!t) return;
			let n = this.#e[Number(t.dataset.i)];
			n && (t.dataset.a === "mas" && (n.cantidad += 1), t.dataset.a === "menos" && (n.cantidad = Math.max(1, n.cantidad - 1)), t.dataset.a === "quitar" && (this.#e.splice(Number(t.dataset.i), 1), this.#r = (e) => e.eliminado(n.nombre)), this.#N());
		};
	}
};
customElements.get("ucjc-compra") || customElements.define("ucjc-compra", A);
var j = {
	nombre: "compra",
	version: "0.3.2"
};
export { j as default };
