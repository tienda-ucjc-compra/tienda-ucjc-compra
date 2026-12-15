import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import './main.js';

const ADD1 = 'ucjc:descubrimiento:anadir-al-carrito@1';
const ADD2 = 'ucjc:descubrimiento:anadir-al-carrito@2';
const emitir = (n, detail) => window.dispatchEvent(new CustomEvent(n, { detail }));
const moneda = (m) => emitir('ucjc:descubrimiento:moneda-cambiada@1', { moneda: m, momento: 'x' });
const uno = { productoId: 'prod-101', nombre: 'Camiseta', cantidad: 1 };
let el, carritos;
const oye = (e) => carritos.push(e.detail);
const ultimo = () => carritos.at(-1);
const instante = () => new Promise((r) => setTimeout(r, 0));

describe('el carrito enseña el precio que anuncia el catálogo', () => {
  beforeEach(() => {
    carritos = [];
    el = document.createElement('ucjc-compra');
    document.body.append(el);
    window.addEventListener('ucjc:compra:carrito-cambiado@2', oye);
  });
  afterEach(() => {
    window.removeEventListener('ucjc:compra:carrito-cambiado@2', oye);
    el.remove();
  });

  it.each([
    ['GBP', 16.99],
    ['GBP', 16.68],
    ['GBP', 12.34],
    ['USD', 21.99],
    ['USD', 10.06],
    ['EUR', 19.99],
  ])('@2 en %s a %s: mismo precio en la línea', (m, precio) => {
    moneda(m);
    emitir(ADD2, { ...uno, precio, moneda: m });
    expect(ultimo().lineas[0].precio).toBe(precio);
  });

  it('la pareja @1 (euros) y @2 (libras) se queda con las libras del @2', () => {
    moneda('GBP');
    emitir(ADD1, { ...uno, precio: 19.99 });
    emitir(ADD2, { ...uno, precio: 16.99, moneda: 'GBP' });
    expect(ultimo().lineas).toHaveLength(1);
    expect(ultimo().lineas[0]).toMatchObject({ precio: 16.99, cantidad: 1 });
  });

  it('al volver a euros recupera el precio en euros', () => {
    moneda('GBP');
    emitir(ADD2, { ...uno, precio: 16.99, moneda: 'GBP' });
    moneda('EUR');
    expect(ultimo().lineas[0].precio).toBe(19.99);
  });

  it('si el catálogo usa tipo de cambio, los demás productos también', async () => {
    emitir(ADD2, { productoId: 'prod-102', nombre: 'Sudadera', cantidad: 1, precio: 39.95, moneda: 'EUR' });
    await instante();
    moneda('GBP');
    emitir(ADD2, { ...uno, precio: 16.99, moneda: 'GBP' });
    expect(ultimo().lineas.map((l) => l.precio)).toEqual([33.96, 16.99]);
  });

  it('el pedido lleva el mismo precio en libras que el carrito', () => {
    const pedidos = [];
    const guardar = (e) => pedidos.push(e.detail);
    window.addEventListener('ucjc:compra:pedido-confirmado@2', guardar);
    emitir('ucjc:identidad:sesion-cambiada@1', { autenticado: true, usuario: { id: 'u-1', email: 'a@b.es' } });
    moneda('GBP');
    emitir(ADD2, { ...uno, cantidad: 2, precio: 16.99, moneda: 'GBP' });
    el.shadowRoot.querySelector('[data-a="pagar"]').click();
    el.shadowRoot.querySelector('[data-a="ok"]').click();
    window.removeEventListener('ucjc:compra:pedido-confirmado@2', guardar);
    expect(pedidos).toHaveLength(1);
    expect(pedidos[0]).toMatchObject({ moneda: 'GBP', total: 33.98 });
    expect(pedidos[0].lineas[0].precio).toBe(16.99);
  });
});
