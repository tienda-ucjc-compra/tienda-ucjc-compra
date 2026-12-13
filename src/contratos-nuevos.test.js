// Contratos firmados el 09/12: Compra emite carrito-cambiado@1 y checkout-iniciado@1,
// y escucha preferencias-cambiadas@1, seleccion-cambiada@1 y lista-pedidos-cambiada@1.
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import './main.js';

const CARRITO = 'ucjc:compra:carrito-cambiado@1';
const CHECKOUT = 'ucjc:compra:checkout-iniciado@1';
const PEDIDO = 'ucjc:compra:pedido-confirmado@2';

const emitir = (nombre, detail) => window.dispatchEvent(new CustomEvent(nombre, { detail }));
const anadir = (productoId, nombre, precio, cantidad = 1) =>
  emitir('ucjc:descubrimiento:anadir-al-carrito@1', { productoId, nombre, precio, cantidad });
const sesion = (id) =>
  emitir('ucjc:identidad:sesion-cambiada@1', id
    ? { autenticado: true, usuario: { id, email: `${id}@ucjc.edu` } }
    : { autenticado: false, usuario: null });
const moneda = (m) => emitir('ucjc:descubrimiento:moneda-cambiada@1', { moneda: m, momento: '2026-12-13T10:00:00Z' });
const preferencias = (idioma, densidad) =>
  emitir('ucjc:identidad:preferencias-cambiadas@1', { idioma, densidad, momento: '2026-12-13T10:00:00Z' });
const seleccion = (productoId, nombre, precio) =>
  emitir('ucjc:descubrimiento:seleccion-cambiada@1', { productoId, nombre, precio, momento: '2026-12-13T10:00:00Z' });
const pedidos = (usuarioId, totalPedidos, ultimoPedidoId) =>
  emitir('ucjc:datos:lista-pedidos-cambiada@1', { usuarioId, totalPedidos, ultimoPedidoId, momento: '2026-12-13T10:00:00Z' });

let el;
let recibidos;
const apuntar = (e) => recibidos.push([e.type, e.detail]);
const de = (tipo) => recibidos.filter(([t]) => t === tipo).map(([, d]) => d);
const ultimo = (tipo) => de(tipo).at(-1);
const $ = (sel) => el.shadowRoot.querySelector(sel);
const pulsar = (accion) => $(`[data-a="${accion}"]`)?.click();
const montar = () => {
  el = document.createElement('ucjc-compra');
  document.body.appendChild(el);
};

beforeEach(() => {
  document.body.innerHTML = '';
  recibidos = [];
  [CARRITO, CHECKOUT, PEDIDO].forEach((t) => window.addEventListener(t, apuntar));
});
afterEach(() => {
  [CARRITO, CHECKOUT, PEDIDO].forEach((t) => window.removeEventListener(t, apuntar));
  document.body.innerHTML = '';
});

describe('carrito-cambiado@1 (emite)', () => {
  it('al cargar anuncia el carrito vacío, con exactamente los campos del contrato', () => {
    montar();
    expect(de(CARRITO)).toHaveLength(1);
    const d = ultimo(CARRITO);
    expect(Object.keys(d).sort()).toEqual(['lineas', 'momento', 'totalLineas']);
    expect(d.lineas).toEqual([]);
    expect(d.totalLineas).toBe(0);
    expect(new Date(d.momento).toISOString()).toBe(d.momento);
  });

  it('al añadir manda las líneas y la suma de cantidades', () => {
    montar();
    anadir('prod-101', 'Camiseta', 19.99, 2);
    anadir('prod-106', 'Cuaderno', 4.5);
    const d = ultimo(CARRITO);
    expect(d.lineas).toEqual([
      { productoId: 'prod-101', nombre: 'Camiseta', precio: 19.99, cantidad: 2 },
      { productoId: 'prod-106', nombre: 'Cuaderno', precio: 4.5, cantidad: 1 },
    ]);
    expect(d.totalLineas).toBe(3);
  });

  it('se emite al subir, bajar, quitar y vaciar', () => {
    montar();
    anadir('a', 'A', 2);
    pulsar('mas');
    expect(ultimo(CARRITO).totalLineas).toBe(2);
    pulsar('menos');
    expect(ultimo(CARRITO).totalLineas).toBe(1);
    pulsar('quitar');
    expect(ultimo(CARRITO).lineas).toEqual([]);
    anadir('a', 'A', 2);
    pulsar('vaciar');
    expect(ultimo(CARRITO).totalLineas).toBe(0);
    expect(de(CARRITO)).toHaveLength(7);
  });

  it('tras confirmar el pedido anuncia el carrito vacío', () => {
    montar();
    sesion('u-1');
    anadir('a', 'A', 2);
    pulsar('pagar');
    pulsar('ok');
    expect(de(PEDIDO)).toHaveLength(1);
    expect(ultimo(CARRITO).lineas).toEqual([]);
  });

  it('al cambiar la moneda vuelve a anunciarse con los precios convertidos', () => {
    montar();
    anadir('prod-101', 'Camiseta', 19.99);
    moneda('USD');
    expect(ultimo(CARRITO).lineas[0].precio).toBe(21.99);
  });
});

describe('checkout-iniciado@1 (emite)', () => {
  it('al tramitar el pedido manda exactamente los 4 campos, aunque no haya sesión', () => {
    montar();
    anadir('prod-101', 'Camiseta', 19.99, 2);
    pulsar('pagar');
    expect(de(CHECKOUT)).toHaveLength(1);
    const d = ultimo(CHECKOUT);
    expect(Object.keys(d).sort()).toEqual(['momento', 'moneda', 'totalImporte', 'totalLineas']);
    expect(d).toMatchObject({ totalLineas: 2, totalImporte: 39.98, moneda: 'EUR' });
    expect(new Date(d.momento).toISOString()).toBe(d.momento);
    expect($('[data-a="ok"]').disabled).toBe(true);
  });

  it('usa la moneda del catálogo', () => {
    montar();
    anadir('prod-101', 'Camiseta', 19.99, 2);
    moneda('USD');
    pulsar('pagar');
    expect(ultimo(CHECKOUT)).toMatchObject({ totalImporte: 43.98, moneda: 'USD' });
  });

  it('no se puede iniciar con el carrito vacío ni confirmar sin pasar por él', () => {
    montar();
    sesion('u-1');
    expect($('[data-a="pagar"]').disabled).toBe(true);
    anadir('a', 'A', 1);
    expect($('[data-a="ok"]')).toBeNull();
    expect(de(CHECKOUT)).toHaveLength(0);
  });

  it('volver o quedarse sin líneas sale del checkout', () => {
    montar();
    anadir('a', 'A', 1);
    pulsar('pagar');
    pulsar('volver');
    expect($('.checkout')).toBeNull();
    pulsar('pagar');
    pulsar('quitar');
    expect($('.checkout')).toBeNull();
  });
});

describe('preferencias-cambiadas@1 (escucha)', () => {
  it('traduce el carrito y el checkout al idioma pedido', () => {
    montar();
    anadir('a', 'A', 1);
    preferencias('en', 'comoda');
    expect($('h2').textContent).toBe('Cart');
    expect($('[data-a="pagar"]').textContent.trim()).toBe('Checkout');
    pulsar('pagar');
    expect($('[data-a="ok"]').textContent.trim()).toBe('Place order');
    preferencias('lt', 'comoda');
    expect($('h2').textContent).toBe('Krepšelis');
    preferencias('es', 'comoda');
    expect($('h2').textContent).toBe('Compra');
  });

  it('un idioma sin traducción se ve en español', () => {
    montar();
    preferencias('fr', 'comoda');
    expect($('h2').textContent).toBe('Compra');
  });

  it('aplica la densidad compacta y la quita', () => {
    montar();
    preferencias('es', 'compacta');
    expect($('.box').classList.contains('compacta')).toBe(true);
    preferencias('es', 'comoda');
    expect($('.box').classList.contains('compacta')).toBe(false);
  });
});

describe('seleccion-cambiada@1 (escucha)', () => {
  it('muestra el producto que se está viendo y resalta su línea', () => {
    montar();
    anadir('prod-101', 'Camiseta', 19.99, 2);
    seleccion('prod-101', 'Camiseta', 19.99);
    expect($('.seleccion').textContent).toContain('Camiseta');
    expect($('.seleccion').textContent).toContain('19.99 €');
    expect($('.seleccion').textContent).toContain('Ya tienes 2 en el carrito');
    expect($('li.linea').classList.contains('viendo')).toBe(true);
  });

  it('desaparece al cerrar la ficha (productoId null)', () => {
    montar();
    seleccion('prod-101', 'Camiseta', 19.99);
    seleccion(null, null, null);
    expect($('.seleccion')).toBeNull();
  });

  it('escapa el nombre recibido', () => {
    montar();
    seleccion('x', '<img src=x onerror=alert(1)>', 1);
    expect($('img')).toBeNull();
  });
});

describe('lista-pedidos-cambiada@1 (escucha)', () => {
  it('muestra cuántos pedidos tiene el usuario de la sesión', () => {
    montar();
    sesion('u-1');
    pedidos('u-1', 3, 'PED-1');
    expect($('.pedidos').textContent).toContain('3');
  });

  it('confirma que el pedido recién hecho ya está en la lista', () => {
    montar();
    sesion('u-1');
    anadir('a', 'A', 1);
    // Datos puede contestar en el mismo instante en que recibe el pedido
    const datos = (e) => pedidos('u-1', 1, e.detail.pedidoId);
    window.addEventListener(PEDIDO, datos);
    pulsar('pagar');
    pulsar('ok');
    window.removeEventListener(PEDIDO, datos);
    const { pedidoId } = ultimo(PEDIDO);
    expect($('.pedidos').textContent).toContain(`${pedidoId} ya está en Mis pedidos`);
  });

  it('al cerrar sesión no deja a la vista los pedidos de nadie', () => {
    montar();
    sesion('u-1');
    pedidos('u-1', 3, 'PED-1');
    sesion(null);
    pedidos(null, 0, null);
    expect($('.pedidos')).toBeNull();
  });
});

describe('al quitar la pieza', () => {
  it('deja de escuchar los tres eventos nuevos', () => {
    montar();
    anadir('a', 'A', 1);
    el.remove();
    preferencias('en', 'compacta');
    seleccion('a', 'A', 1);
    pedidos(null, 0, null);
    expect($('h2').textContent).toBe('Compra');
    expect($('.seleccion')).toBeNull();
  });
});
