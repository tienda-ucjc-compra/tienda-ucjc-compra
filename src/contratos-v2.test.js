// Contratos firmados el 14/12 (contratos v0.2.17, obligatorios en Pages el 16/12):
// anadir-al-carrito@2, carrito-cambiado@2 y lista-pedidos-cambiada@2.
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import './main.js';

const emitir = (nombre, detail) => window.dispatchEvent(new CustomEvent(nombre, { detail }));
const momento = '2026-12-14T16:00:00+01:00';
const add1 = (productoId, nombre, precio, cantidad = 1) =>
  emitir('ucjc:descubrimiento:anadir-al-carrito@1', { productoId, nombre, precio, cantidad });
const add2 = (productoId, nombre, precio, moneda, cantidad = 1) =>
  emitir('ucjc:descubrimiento:anadir-al-carrito@2', { productoId, nombre, precio, cantidad, moneda });
const camiseta = (precio, moneda) => add2('prod-101', 'Camiseta', precio, moneda);
const moneda = (m) => emitir('ucjc:descubrimiento:moneda-cambiada@1', { moneda: m, momento });
const sesion = (id) =>
  emitir('ucjc:identidad:sesion-cambiada@1', id
    ? { autenticado: true, usuario: { id } }
    : { autenticado: false, usuario: null });
const lista1 = (usuarioId, totalPedidos) =>
  emitir('ucjc:datos:lista-pedidos-cambiada@1', { usuarioId, totalPedidos, ultimoPedidoId: null, momento });
const lista2 = (usuarioId, totalPedidos, revision, causa = 'pedido') =>
  emitir('ucjc:datos:lista-pedidos-cambiada@2', { usuarioId, totalPedidos, ultimoPedidoId: null, momento, causa, revision });

let el;
let carritos2;
let carritos1;
const apuntar2 = (e) => carritos2.push(e.detail);
const apuntar1 = (e) => carritos1.push(e.detail);
const $ = (sel) => el.shadowRoot.querySelector(sel);
const $$ = (sel) => [...el.shadowRoot.querySelectorAll(sel)];
const texto = (sel) => $(sel)?.textContent ?? '';

beforeEach(() => {
  document.body.innerHTML = '';
  carritos2 = [];
  carritos1 = [];
  window.addEventListener('ucjc:compra:carrito-cambiado@2', apuntar2);
  window.addEventListener('ucjc:compra:carrito-cambiado@1', apuntar1);
  el = document.createElement('ucjc-compra');
  document.body.appendChild(el);
});
afterEach(() => {
  window.removeEventListener('ucjc:compra:carrito-cambiado@2', apuntar2);
  window.removeEventListener('ucjc:compra:carrito-cambiado@1', apuntar1);
  document.body.innerHTML = '';
  // la moneda es de la pieza: cada test crea una nueva y arranca en euros
});

describe('anadir-al-carrito@2', () => {
  it('escenario de la camiseta: 19,99 € -> 21,99 $ -> 19,99 € deja una línea con cantidad 3', () => {
    camiseta(19.99, 'EUR');
    moneda('USD');
    camiseta(21.99, 'USD');
    expect($$('li.linea')).toHaveLength(1);
    expect(texto('.cant')).toBe('2');
    expect(texto('.total')).toContain('$43.98');
    moneda('EUR');
    camiseta(19.99, 'EUR');
    expect($$('li.linea')).toHaveLength(1);
    expect(texto('.cant')).toBe('3');
    expect(texto('.total')).toContain('59.97 €');
  });

  it('un precio en libras del catálogo se reconoce y no se convierte dos veces', () => {
    moneda('GBP');
    camiseta(16.68, 'GBP');
    expect(texto('.total')).toContain('£16.68');
    moneda('EUR');
    expect(texto('.total')).toContain('19.99 €');
  });

  it('el mismo producto a otro precio sigue en una línea, con el último precio', () => {
    add1('prod-106', 'Cuaderno', 4.5);
    add1('prod-106', 'Cuaderno', 3.83);
    expect($$('li.linea')).toHaveLength(1);
    expect(texto('.cant')).toBe('2');
    expect(texto('.total')).toContain('7.66 €');
  });

  it('un precio rebajado en dólares conserva la rebaja', () => {
    emitir('ucjc:descubrimiento:campana-cambiada@1', { activa: true, codigo: 'bf', etiqueta: 'Black Friday' });
    moneda('USD');
    // 15.99 € (prod-101 con -20 %) * 1,1
    camiseta(17.59, 'USD');
    expect(texto('.dto')).toBe('-20%');
  });

  it.each([
    ['@2 y luego @1', 'dos'],
    ['@1 y luego @2', 'uno'],
  ])('quien emite las dos versiones del mismo clic cuenta una vez (%s)', (_nombre, primero) => {
    if (primero === 'dos') {
      camiseta(19.99, 'EUR');
      add1('prod-101', 'Camiseta', 19.99);
    } else {
      add1('prod-101', 'Camiseta', 19.99);
      camiseta(19.99, 'EUR');
    }
    expect(texto('.cant')).toBe('1');
  });

  it('si el @1 y el @2 del mismo clic no coinciden en el precio, manda el @2 (como en la batería del profesor)', () => {
    moneda('USD');
    // el @1 llega con el precio en dólares, que no es lo que dice su contrato: el @2 trae la moneda
    add1('prod-101', 'Camiseta', 21.99);
    camiseta(21.99, 'USD');
    expect(texto('.cant')).toBe('1');
    expect(texto('.total')).toContain('$21.99');
    expect(carritos2.at(-1).lineas[0].precio).toBe(21.99);
    expect(carritos2.at(-1).moneda).toBe('USD');
  });

  it('un clic con @1 y @2 coherentes emite el carrito una sola vez', () => {
    moneda('USD');
    const antes = carritos2.length;
    add1('prod-110', 'Botella', 22);
    add2('prod-110', 'Botella', 24.2, 'USD');
    expect(carritos2.length).toBe(antes + 1);
    expect(texto('.cant')).toBe('1');
    expect(texto('.total')).toContain('$24.20');
  });

  it('dos clics seguidos cuentan dos, con una o con las dos versiones', async () => {
    camiseta(19.99, 'EUR');
    add1('prod-101', 'Camiseta', 19.99);
    await Promise.resolve();
    camiseta(19.99, 'EUR');
    add1('prod-101', 'Camiseta', 19.99);
    expect(texto('.cant')).toBe('2');
    await Promise.resolve();
    add1('prod-101', 'Camiseta', 19.99);
    add1('prod-101', 'Camiseta', 19.99);
    expect(texto('.cant')).toBe('4');
  });

  it.each([
    ['moneda fuera del contrato', { productoId: 'p', nombre: 'X', precio: 5, cantidad: 1, moneda: 'JPY' }],
    ['moneda en minúsculas', { productoId: 'p', nombre: 'X', precio: 5, cantidad: 1, moneda: 'usd' }],
    ['moneda heredada del prototipo', { productoId: 'p', nombre: 'X', precio: 5, cantidad: 1, moneda: 'toString' }],
    ['sin moneda', { productoId: 'p', nombre: 'X', precio: 5, cantidad: 1 }],
    ['precio NaN', { productoId: 'p', nombre: 'X', precio: NaN, cantidad: 1, moneda: 'EUR' }],
    ['precio negativo', { productoId: 'p', nombre: 'X', precio: -5, cantidad: 1, moneda: 'EUR' }],
    ['sin precio', { productoId: 'p', nombre: 'X', cantidad: 1, moneda: 'EUR' }],
    ['sin producto', { precio: 5, cantidad: 1, moneda: 'EUR' }],
    ['detalle vacío', undefined],
    ['detalle que no es objeto', 'hola'],
  ])('se ignora: %s', (_nombre, detail) => {
    emitir('ucjc:descubrimiento:anadir-al-carrito@2', detail);
    expect($$('li.linea')).toHaveLength(0);
  });

  it('una cantidad con decimales o menor que 1 se queda en unidades enteras de al menos 1', () => {
    add2('prod-101', 'Camiseta', 19.99, 'EUR', 2.7);
    expect(texto('.cant')).toBe('2');
    add2('prod-102', 'Sudadera', 39.95, 'EUR', 0);
    expect($$('.cant').map((c) => c.textContent)).toEqual(['2', '1']);
  });

  it('el nombre del producto no se interpreta como HTML', () => {
    add2('prod-9', '<img src=x onerror=alert(1)>', 5, 'EUR');
    expect($('img')).toBeNull();
    expect(texto('.nombre')).toContain('<img');
  });
});

describe('carrito-cambiado@2', () => {
  it('lleva líneas, total de unidades, moneda y momento', () => {
    camiseta(19.99, 'EUR');
    const d = carritos2.at(-1);
    expect(Object.keys(d).sort()).toEqual(['lineas', 'momento', 'moneda', 'totalLineas']);
    expect(d.lineas).toEqual([{ productoId: 'prod-101', nombre: 'Camiseta', precio: 19.99, cantidad: 1 }]);
    expect(d.moneda).toBe('EUR');
    expect(d.totalLineas).toBe(1);
    expect(Number.isNaN(Date.parse(d.momento))).toBe(false);
  });

  it('al cambiar la moneda se vuelve a emitir con los precios reexpresados', () => {
    camiseta(19.99, 'EUR');
    const antes = carritos2.length;
    moneda('USD');
    expect(carritos2.length).toBe(antes + 1);
    expect(carritos2.at(-1).moneda).toBe('USD');
    expect(carritos2.at(-1).lineas[0].precio).toBe(21.99);
  });

  it('carrito vacío: lineas [] y totalLineas 0', () => {
    expect(carritos2.at(-1)).toMatchObject({ lineas: [], totalLineas: 0, moneda: 'EUR' });
  });

  it('cada evento lleva su propia copia de las líneas', () => {
    camiseta(19.99, 'EUR');
    expect(carritos1.at(-1).lineas).not.toBe(carritos2.at(-1).lineas);
    expect(carritos1.at(-1).lineas[0]).not.toBe(carritos2.at(-1).lineas[0]);
  });

  it('se emite junto al @1, con los mismos datos', () => {
    camiseta(19.99, 'EUR');
    moneda('USD');
    expect(carritos1.at(-1).lineas).toEqual(carritos2.at(-1).lineas);
    expect(carritos1.length).toBe(carritos2.length);
  });
});

describe('lista-pedidos-cambiada@2', () => {
  beforeEach(() => sesion('u-1'));
  afterEach(() => sesion(null));

  it('enseña el número de pedidos', () => {
    lista2('u-1', 2, 1, 'login');
    expect(texto('.pedidos')).toContain('2');
  });

  it('ignora una revisión igual o anterior a la última vista', () => {
    lista2('u-1', 3, 5);
    lista2('u-1', 1, 4);
    lista2('u-1', 1, 5);
    expect(texto('.pedidos')).toContain('3');
    lista2('u-1', 4, 6);
    expect(texto('.pedidos')).toContain('4');
  });

  it('después de un @2 no hace caso del @1, que puede llegar atrasado', () => {
    lista2('u-1', 3, 1);
    lista1('u-1', 1);
    expect(texto('.pedidos')).toContain('3');
  });

  it('el @1 sigue valiendo si nadie emite @2', () => {
    lista1('u-1', 2);
    expect(texto('.pedidos')).toContain('2');
  });

  it('ignora un @2 sin revision o con una causa desconocida', () => {
    lista2('u-1', 3, undefined);
    lista2('u-1', 3, 1, 'porque-si');
    expect($('.pedidos')).toBeNull();
  });

  it('logout con revisión baja no borra la lista del usuario que vuelve', () => {
    lista2('u-1', 3, 7);
    sesion(null);
    lista2(null, 0, 1, 'logout');
    sesion('u-1');
    lista2('u-1', 3, 8, 'login');
    expect(texto('.pedidos')).toContain('3');
  });
});
