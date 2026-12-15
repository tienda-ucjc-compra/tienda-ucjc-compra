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
}, x = (e) => Math.round(e * 100) / 100, S = (i, a, o, s = !1) => {
	let c = a === "GBP" && !s ? t[o] : void 0;
	if (c !== void 0) {
		if (i === e[o].precioOriginal) return c;
		let t = r(o, i);
		if (t) return n(c, t.descuento);
	}
	return x(i * b[a]);
}, C = (t, r, i, a) => {
	let o = e[i];
	if (o) return [o.precioOriginal, ...o.descuentos.map((e) => n(o.precioOriginal, e))].find((e) => S(e, r, i, a) === t);
}, w = (e, t, n, r) => t === "EUR" ? e : C(e, t, n, r) ?? x(e / b[t]), T = (e, t) => {
	let n = e.toFixed(2);
	return t === "USD" ? `$${n}` : t === "GBP" ? `£${n}` : `${n} €`;
}, E = () => window.ucjcCampus?.version === "1" ? window.ucjcCampus : null;
function D(e, t) {
	let n = E();
	n ? n.emitir(e, t) : window.dispatchEvent(new CustomEvent(e, { detail: t }));
}
function O(e, t) {
	let n = E();
	return n ? n.escuchar(e, t) : (window.addEventListener(e, t), () => window.removeEventListener(e, t));
}
var k = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), A = "\n  /* Contrato ucjc-presentacion-campus@1: color, tipografía, radios y espaciados salen de las variables\n     --ucjc-* del shell (llegan al Shadow DOM por herencia). Los valores tras la coma son la reserva,\n     los mismos que comun/campus.css, por si la pieza se abre fuera de la tienda. */\n  :host { display:block; font-family:var(--ucjc-font-sans, \"Segoe UI\", sans-serif); font-size:15px; line-height:1.45; color:var(--ucjc-ink, #1a242c); }\n  .box { background:var(--ucjc-panel, #fbfcfb); border:1px solid var(--ucjc-edge, #d9e1dd); border-radius:var(--ucjc-radius, 6px); padding:var(--ucjc-space, 0.75rem) var(--ucjc-space-lg, 1.25rem); }\n  h2 { margin:0 0 .35rem; font-family:var(--ucjc-font-display, Georgia, serif); font-size:1.1rem; color:var(--ucjc-brand, #0b3d4a); }\n  .meta { color:var(--ucjc-muted, #5a6a76); font-size:.85rem; margin-bottom:var(--ucjc-space, 0.75rem); }\n  ul { margin:.4rem 0 .8rem; padding-left:1.1rem; }\n  li { margin:.2rem 0; }\n  li.linea { list-style:none; display:grid; grid-template-columns:minmax(0,1fr) auto auto auto; gap:.2rem .9rem; align-items:start; margin:.55rem 0; }\n  /* en una pieza estrecha (móvil) el nombre ocupa su propia fila y debajo van precio, subtotal y botones */\n  .box { container-type:inline-size; }\n  @container (max-width: 28rem) {\n    li.linea { grid-template-columns:minmax(0,1fr) auto auto; }\n    li.linea .nombre { grid-column:1 / -1; }\n    li.linea .unit { text-align:left; }\n  }\n  ul.lineas { padding-left:0; }\n  .nombre { word-break:break-word; }\n  .unit { text-align:right; white-space:nowrap; }\n  .tachado { display:block; text-decoration:line-through; color:var(--ucjc-muted, #5a6a76); }\n  .desc { color:var(--ucjc-warn, #8a3a3a); font-weight:700; }\n  .dto { background:var(--ucjc-warn, #8a3a3a); color:var(--ucjc-panel, #fbfcfb); font-weight:700; font-size:.8rem; border-radius:var(--ucjc-radius, 6px); padding:0 .3rem; margin-left:.35rem; }\n  .ctrl { display:flex; gap:.25rem; align-items:center; }\n  .cant { min-width:1.6rem; text-align:center; font-weight:700; }\n  .ctrl button { padding:.1rem .5rem; min-width:1.8rem; background:var(--ucjc-mist, #e6ece8); color:var(--ucjc-ink, #1a242c); }\n  .ctrl button.quitar { background:transparent; color:var(--ucjc-warn, #8a3a3a); font-weight:700; }\n  .sub { text-align:right; font-weight:700; white-space:nowrap; }\n  .total { color:var(--ucjc-brand, #0b3d4a); }\n  .row { display:flex; flex-wrap:wrap; gap:.5rem; align-items:center; }\n  button { font:inherit; border:0; border-radius:var(--ucjc-radius, 6px); padding:.45rem .85rem; cursor:pointer; background:var(--ucjc-brand, #0b3d4a); color:var(--ucjc-panel, #fbfcfb); }\n  button:hover:not(:disabled) { background:var(--ucjc-brand-bright, #146b7a); }\n  button.sec { background:var(--ucjc-mist, #e6ece8); color:var(--ucjc-ink, #1a242c); }\n  button.sec:hover:not(:disabled) { background:var(--ucjc-edge, #d9e1dd); }\n  button:disabled { opacity:.45; cursor:not-allowed; }\n  .anuncio { position:absolute; width:1px; height:1px; margin:-1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; }\n  h2:focus:not(:focus-visible) { outline:none; }\n  .ok { color:var(--ucjc-leaf, #2f6f4e); font-size:.85rem; min-height:1.2em; }\n\n  /* modo Black Friday: se activa al recibir campana-cambiada@1 con activa=true.\n     Fondo de tinta y textos de panel; los acentos se mezclan desde las variables con color-mix. */\n  .box.bf { background:var(--ucjc-ink, #1a242c); border:2px solid var(--ucjc-panel, #fbfcfb); color:var(--ucjc-panel, #fbfcfb); }\n  .bf h2 { color:var(--ucjc-panel, #fbfcfb); text-transform:uppercase; letter-spacing:.04em; }\n  .bf .meta, .bf .tachado { color:color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 70%, transparent); }\n  .bf .desc { color:color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 45%, var(--ucjc-panel, #fbfcfb)); }\n  .bf .dto { background:color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 45%, var(--ucjc-panel, #fbfcfb)); color:var(--ucjc-ink, #1a242c); }\n  .bf .ctrl button { background:color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 15%, var(--ucjc-ink, #1a242c)); color:var(--ucjc-panel, #fbfcfb); }\n  .bf .ctrl button.quitar { background:transparent; color:color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 45%, var(--ucjc-panel, #fbfcfb)); }\n  .bf .ok { color:color-mix(in srgb, var(--ucjc-leaf, #2f6f4e) 45%, var(--ucjc-panel, #fbfcfb)); }\n  .bf .aviso-error { color:color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 45%, var(--ucjc-panel, #fbfcfb)); }\n  .bf .total { color:var(--ucjc-panel, #fbfcfb); font-size:1.1rem; }\n  .bf button { background:var(--ucjc-panel, #fbfcfb); color:var(--ucjc-ink, #1a242c); font-weight:700; }\n  .bf button.sec { background:color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 15%, var(--ucjc-ink, #1a242c)); color:var(--ucjc-panel, #fbfcfb); }\n  .campana { display:flex; justify-content:space-between; align-items:center; gap:.5rem; flex-wrap:wrap;\n    background:var(--ucjc-panel, #fbfcfb); color:var(--ucjc-ink, #1a242c); border-radius:var(--ucjc-radius, 6px); padding:.5rem var(--ucjc-space, 0.75rem); margin:0 0 var(--ucjc-space, 0.75rem); }\n  .campana b { font-family:var(--ucjc-font-display, Georgia, serif); font-size:1rem; text-transform:uppercase; }\n  .campana span { font-size:.85rem; }\n\n  .aviso-error {\n    color:var(--ucjc-warn, #8a3a3a);\n    font-weight:700;\n  }\n\n  /* seleccion-cambiada@1, lista-pedidos-cambiada@1 y checkout */\n  .seleccion, .pedidos, .checkout p { font-size:.85rem; margin:.4rem 0 var(--ucjc-space, 0.75rem); }\n  .seleccion { border-left:3px solid var(--ucjc-brand-bright, #146b7a); padding-left:.5rem; }\n  .pedidos { color:var(--ucjc-leaf, #2f6f4e); }\n  li.linea.viendo { background:var(--ucjc-mist, #e6ece8); border-radius:var(--ucjc-radius, 6px); padding:.25rem .4rem; }\n  .bf li.linea.viendo { background:color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 12%, transparent); }\n  .bf .pedidos { color:color-mix(in srgb, var(--ucjc-leaf, #2f6f4e) 45%, var(--ucjc-panel, #fbfcfb)); }\n\n  /* preferencias-cambiadas@1: densidad compacta */\n  .box.compacta { font-size:.85rem; line-height:1.25; padding:.35rem var(--ucjc-space, 0.75rem); }\n  .compacta h2, .compacta .meta { margin-bottom:.15rem; }\n  .compacta li.linea { margin:.2rem 0; }\n  .compacta button { padding:.2rem .55rem; }\n  .compacta .seleccion, .compacta .pedidos, .compacta .checkout p { margin:.2rem 0; }\n", j = class extends HTMLElement {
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
	#f = !1;
	#p = [];
	#m = [];
	#h(e, t, n) {
		let r = this.#m.findIndex((r) => r.version !== e && r.productoId === t && r.cantidad === n);
		if (r >= 0) return { repetido: this.#m.splice(r, 1)[0] };
		let i = {
			version: e,
			productoId: t,
			cantidad: n,
			linea: null
		};
		return this.#m.push(i), queueMicrotask(() => {
			let e = this.#m.indexOf(i);
			e >= 0 && this.#m.splice(e, 1);
		}), { apunte: i };
	}
	#g = (e) => this.#v(e.detail || {}, 1);
	#_ = (e) => {
		let t = e.detail || {};
		Object.hasOwn(b, t.moneda) && this.#v(t, 2);
	};
	#v(e, t) {
		let n = String(e.productoId ?? ""), i = String(e.nombre ?? "Producto"), a = Number(e.precio);
		if (!n && e.nombre == null || !Number.isFinite(a) || a < 0) return;
		let o = Math.max(1, Math.floor(Number(e.cantidad)) || 1), { repetido: s, apunte: c } = this.#h(t, n, o), l = t === 2 ? {
			moneda: e.moneda,
			precio: x(a)
		} : null, u = this.#b();
		l?.moneda === "GBP" && this.#y(n, l.precio);
		let d = t === 2 ? w(a, e.moneda, n, this.#f) : a, f = this.#u ? r(n, d) : null;
		if (s) {
			t === 2 && this.#e.includes(s.linea) && (this.#x(s.linea, d, f, l), this.#b() !== u && this.#R());
			return;
		}
		let p = this.#e.find((e) => (e.productoId || e.nombre) === (n || i));
		p ? (p.cantidad += o, this.#x(p, d, f, l)) : (p = {
			productoId: n,
			nombre: i,
			precio: d,
			recibido: l,
			cantidad: o,
			clave: ++this.#t,
			...f
		}, this.#e.push(p)), c.linea = p, this.#c = null;
		let m = e.nombre || e.productoId;
		this.#r = (e) => e.anadido(m), this.#R();
	}
	#y(e, t) {
		C(t, "GBP", e, !1) === void 0 ? C(t, "GBP", e, !0) !== void 0 && (this.#f = !0) : this.#f = !1;
	}
	#b() {
		return this.#e.map((e) => this.#P(e)).join();
	}
	#x(e, t, n, r) {
		e.precio = t, e.recibido = r, delete e.precioOriginal, delete e.descuento, Object.assign(e, n);
	}
	#S = (e) => {
		let t = e.detail || {}, n = t.autenticado ? t.usuario?.id ?? null : null, r = this.#n;
		this.#n = n, r && r !== n ? (this.#e = [], this.#r = null, this.#c = null, this.#R()) : this.#W();
	};
	#C = (e) => {
		let t = e.detail || {};
		this.#u = t.activa ? {
			codigo: t.codigo,
			etiqueta: t.etiqueta || "Campaña activa"
		} : null, this.#W();
	};
	#w = (e) => {
		let { moneda: t } = e.detail || {};
		Object.hasOwn(b, t) && t !== this.#d && (this.#d = t, this.#R());
	};
	#T = (e) => {
		let { idioma: t, densidad: n } = e.detail || {};
		if (typeof t == "string" && t) {
			let e = t.toLowerCase().split("-")[0];
			this.#i = Object.hasOwn(y, e) ? e : "es";
		}
		(n === "comoda" || n === "compacta") && (this.#a = n), this.#W();
	};
	#E = (e) => {
		let t = e.detail || {};
		this.#o = t.productoId ? {
			productoId: String(t.productoId),
			nombre: String(t.nombre ?? t.productoId),
			precio: Number(t.precio) || 0
		} : null, this.#W();
	};
	#D = /* @__PURE__ */ new Map();
	#O = !1;
	#k(e) {
		this.#s = {
			usuarioId: e.usuarioId ?? null,
			total: Math.max(0, Number(e.totalPedidos) || 0),
			ultimo: e.ultimoPedidoId ?? null
		}, this.#W();
	}
	#A = (e) => {
		this.#O || this.#k(e.detail || {});
	};
	#j = (e) => {
		let t = e.detail || {};
		if (!Number.isInteger(t.revision) || t.revision < 1 || !v.includes(t.causa)) return;
		let n = t.usuarioId ?? "\0sin-usuario";
		t.revision <= (this.#D.get(n) ?? 0) || (this.#D.set(n, t.revision), this.#O = !0, this.#k(t));
	};
	connectedCallback() {
		this.shadowRoot || (this.attachShadow({ mode: "open" }), this.shadowRoot.innerHTML = `<style>${A}</style><div class="contenido"></div><p class="anuncio" role="status"></p>`), E() || console.info("[compra] sin ucjcCampus: se usan los valores de reserva y window.dispatchEvent"), this.#p.forEach((e) => e()), this.#p = [
			O(i, this.#g),
			O(h, this.#_),
			O(a, this.#S),
			O(c, this.#C),
			O(l, this.#w),
			O(f, this.#T),
			O(p, this.#E),
			O(m, this.#A),
			O(_, this.#j)
		], this.#R();
	}
	disconnectedCallback() {
		this.#p.forEach((e) => e()), this.#p = [];
	}
	#M() {
		return this.#e.reduce((e, t) => e + t.precio * t.cantidad, 0);
	}
	#N(e, t) {
		return S(e, this.#d, t, this.#f);
	}
	#P({ precio: e, recibido: t, productoId: n }) {
		return t?.moneda === this.#d ? t.precio : this.#N(e, n);
	}
	#F() {
		return this.#e.map((e) => ({
			productoId: e.productoId,
			nombre: e.nombre,
			precio: this.#P(e),
			cantidad: e.cantidad
		}));
	}
	#I() {
		return x(this.#e.reduce((e, t) => e + this.#P(t) * t.cantidad, 0));
	}
	#L() {
		return this.#e.reduce((e, t) => e + t.cantidad, 0);
	}
	#R() {
		this.#W();
		let e = this.#F(), t = (/* @__PURE__ */ new Date()).toISOString(), n = () => e.map((e) => ({ ...e }));
		D(g, {
			lineas: n(),
			totalLineas: this.#L(),
			moneda: this.#d,
			momento: t
		}), D(u, {
			lineas: n(),
			totalLineas: this.#L(),
			momento: t
		});
	}
	#z() {
		this.#e.length && (this.#l = !0, this.#r = null, this.#W(), D(d, {
			totalLineas: this.#L(),
			totalImporte: this.#I(),
			moneda: this.#d,
			momento: (/* @__PURE__ */ new Date()).toISOString()
		}));
	}
	#B() {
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
			total: Number(this.#M().toFixed(2)),
			lineas: t
		}, r = this.#d;
		this.#c = e;
		let i = this.#F();
		D(o, n), D(s, {
			pedidoId: e,
			usuarioId: n.usuarioId,
			creadoEn: n.creadoEn,
			total: x(i.reduce((e, t) => e + t.precio * t.cantidad, 0)),
			lineas: i,
			moneda: r,
			...this.#u?.codigo ? { campaña: String(this.#u.codigo) } : {}
		});
		let a = T(this.#I(), this.#d);
		this.#e = [], this.#r = (t) => t.confirmado(e, a), this.#R();
	}
	#V() {
		let e = this.shadowRoot.activeElement;
		if (!e) return null;
		let t = [...this.shadowRoot.querySelectorAll("li.linea")];
		return {
			accion: e.dataset.a,
			clave: e.dataset.k,
			posicion: t.indexOf(e.closest("li.linea"))
		};
	}
	#H(e) {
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
	#U() {
		let e = this.shadowRoot.querySelector(".anuncio"), t = [...this.shadowRoot.querySelectorAll(".contenido .ok, .contenido .pedidos")].map((e) => e.textContent).filter(Boolean).join(". ");
		e.textContent !== t && (e.textContent = t);
	}
	#W() {
		let e = y[this.#i], t = this.#d;
		this.#e.length || (this.#l = !1);
		let n = this.#n ? `${e.sesion} <b>${k(this.#n)}</b>` : `<span class="aviso-error">${e.sinSesion}</span>`, r = this.#e.length ? this.#e.map((n, r) => {
			let i = this.#P(n), a = n.descuento ? `<span class="tachado">${T(this.#N(n.precioOriginal, n.productoId), t)}</span>${n.cantidad} × <span class="desc">${T(i, t)}</span><span class="dto">-${n.descuento}%</span>` : `${n.cantidad} × ${T(i, t)}`, o = (e, t, i, a = "") => `<button type="button" data-a="${e}" data-i="${r}" data-k="${n.clave}" title="${t}" aria-label="${t}: ${k(n.nombre)}" ${a}>${i}</button>`, s = `${o("menos", e.quitarUna, "−", n.cantidad > 1 ? "" : "disabled")}<span class="cant">${n.cantidad}</span>${o("mas", e.anadirUna, "+")}`;
			return `<li class="linea${n.productoId === this.#o?.productoId ? " viendo" : ""}"><span class="nombre">${k(n.nombre)}</span><span class="unit">${a}</span><span class="sub">${T(x(i * n.cantidad), t)}</span><span class="ctrl">${s}${o("quitar", e.eliminar, "X", "class=\"quitar\"")}</span></li>`;
		}).join("") : `<li><i>${e.vacio}</i></li>`, i = "";
		if (this.#o) {
			let { productoId: n, nombre: r, precio: a } = this.#o, o = this.#e.filter((e) => e.productoId === n).reduce((e, t) => e + t.cantidad, 0);
			i = `<p class="seleccion">${e.viendo} <b>${k(r)}</b> · ${T(this.#N(a, n), t)}${o ? ` · ${e.yaTienes(o)}` : ""}</p>`;
		}
		let a = "";
		this.#n && this.#s?.usuarioId === this.#n && (a = `<p class="pedidos">${this.#c && this.#s.ultimo === this.#c ? `${k(e.registrado(this.#c))}. ` : ""}${e.pedidos(this.#s.total)}</p>`);
		let o = `<button type="button" data-a="vaciar" class="sec" ${this.#e.length ? "" : "disabled"}>${e.vaciar}</button>`, s = this.#l ? `<div class="checkout">
          <p>${e.resumen(this.#L())}</p>
          <div class="row">
            <button type="button" data-a="ok" ${this.#n ? "" : "disabled"}>${e.confirmar}</button>
            <button type="button" data-a="volver" class="sec">${e.volver}</button>
            ${o}
          </div>
        </div>` : `<div class="row">
          <button type="button" data-a="pagar" ${this.#e.length ? "" : "disabled"}>${e.tramitar}</button>
          ${o}
        </div>`, c = this.#V();
		this.shadowRoot.querySelector(".contenido").innerHTML = `
      <div class="box${this.#u ? " bf" : ""}${this.#a === "compacta" ? " compacta" : ""}" lang="${this.#i}">
        <h2 tabindex="-1">${e.titulo}</h2>
        ${this.#u ? `<p class="campana"><b>${k(this.#u.etiqueta)}</b>${this.#e.some((e) => e.descuento) ? `<span>${e.rebaja}</span>` : ""}</p>` : ""}
        <p class="meta">${n}</p>
        ${i}
        <ul class="lineas">${r}</ul>
        <p class="total"><b>${e.total} ${T(this.#I(), t)}</b></p>
        ${s}
        <p class="ok">${k(this.#r ? this.#r(e) : "")}</p>
        ${a}
      </div>`, this.#U(), this.#H(c);
		let l = (e, t) => {
			let n = this.shadowRoot.querySelector(`[data-a="${e}"]`);
			n && (n.onclick = t);
		};
		l("pagar", () => this.#z()), l("ok", () => this.#B()), l("volver", () => {
			this.#l = !1, this.#W();
		}), l("vaciar", () => {
			this.#e = [], this.#r = (e) => e.vaciado, this.#R();
		}), this.shadowRoot.querySelector("ul.lineas").onclick = (e) => {
			let t = e.target.closest("button[data-i]");
			if (!t) return;
			let n = this.#e[Number(t.dataset.i)];
			n && (t.dataset.a === "mas" && (n.cantidad += 1), t.dataset.a === "menos" && (n.cantidad = Math.max(1, n.cantidad - 1)), t.dataset.a === "quitar" && (this.#e.splice(Number(t.dataset.i), 1), this.#r = (e) => e.eliminado(n.nombre)), this.#R());
		};
	}
};
customElements.get("ucjc-compra") || customElements.define("ucjc-compra", j);
var M = {
	nombre: "compra",
	version: "0.3.3"
};
export { M as default };
