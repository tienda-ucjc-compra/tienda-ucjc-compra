// Correcciones de la v0.3.1, encontradas probando la v0.3.0 en el shell con las otras piezas.
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import './main.js';

const emitir = (nombre, detail) => window.dispatchEvent(new CustomEvent(nombre, { detail }));
const anadir = (productoId, nombre, precio, cantidad = 1) =>
  emitir('ucjc:descubrimiento:anadir-al-carrito@1', { productoId, nombre, precio, cantidad });
const sesion = (id) =>
  emitir('ucjc:identidad:sesion-cambiada@1', id
    ? { autenticado: true, usuario: { id, email: `${id}@ucjc.edu` } }
    : { autenticado: false, usuario: null });
const moneda = (m) => emitir('ucjc:descubrimiento:moneda-cambiada@1', { moneda: m, momento: '2026-12-13T10:00:00Z' });
const campana = (activa) =>
  emitir('ucjc:descubrimiento:campana-cambiada@1', { activa, codigo: 'black-friday-2026', etiqueta: 'Black Friday UCJC' });
const pedidos = (usuarioId, totalPedidos, ultimoPedidoId) =>
  emitir('ucjc:datos:lista-pedidos-cambiada@1', { usuarioId, totalPedidos, ultimoPedidoId, momento: '2026-12-13T10:00:00Z' });

let el;
const $ = (sel) => el.shadowRoot.querySelector(sel);
const $$ = (sel) => [...el.shadowRoot.querySelectorAll(sel)];
const texto = (sel) => $(sel)?.textContent ?? '';
const pulsar = (accion) => $(`[data-a="${accion}"]`)?.click();
// como con el teclado: el botón tiene el foco cuando se activa
const activar = (sel) => {
  $(sel).focus();
  $(sel).click();
};
const enfocado = () => el.shadowRoot.activeElement;
const comprar = () => {
  pulsar('pagar');
  pulsar('ok');
};
// lo mismo que contesta Datos cuando recibe el pedido
let responderDatos;

beforeEach(() => {
  document.body.innerHTML = '';
  responderDatos = (e) => pedidos(e.detail.usuarioId, 1, e.detail.pedidoId);
  el = document.createElement('ucjc-compra');
  document.body.appendChild(el);
});
afterEach(() => {
  window.removeEventListener('ucjc:compra:pedido-confirmado@2', responderDatos);
  document.body.innerHTML = '';
});

describe('1. rebaja de Black Friday con el catálogo por defecto (Descubrimiento A)', () => {
  // precios rebajados que emite cada catálogo
  it.each([
    ['prod-103', 33.75, '45.00 €', '-25%'],
    ['prod-104', 35.75, '55.00 €', '-35%'],
    ['prod-105', 23.92, '29.90 €', '-20%'],
    ['prod-106', 3.83, '4.50 €', '-15%'],
    ['prod-108', 4.5, '5.00 €', '-10%'],
    // los de Descubrimiento B se siguen reconociendo
    ['prod-104', 41.25, '55.00 €', '-25%'],
    ['prod-105', 25.42, '29.90 €', '-15%'],
  ])('%s a %s € enseña el original y el porcentaje', (id, precio, original, dto) => {
    campana(true);
    anadir(id, 'Producto', precio);
    expect(texto('.tachado')).toBe(original);
    expect(texto('.dto')).toBe(dto);
  });
});

describe('2. libras como en el catálogo por defecto', () => {
  it.each([
    ['prod-101', 19.99, '£16.68'],
    ['prod-102', 39.95, '£33.34'],
    ['prod-103', 45, '£37.55'],
    ['prod-104', 55, '£45.90'],
    ['prod-105', 29.9, '£24.95'],
    ['prod-106', 4.5, '£3.76'],
    ['prod-107', 9.95, '£8.30'],
    ['prod-108', 5, '£4.17'],
  ])('%s', (id, euros, libras) => {
    moneda('GBP');
    anadir(id, 'Producto', euros);
    expect(texto('.sub')).toBe(libras);
  });

  it('en Black Friday rebaja sobre el precio en libras del catálogo', () => {
    campana(true);
    moneda('GBP');
    anadir('prod-102', 'Sudadera', 27.97);
    expect(texto('.tachado')).toBe('£33.34');
    expect(texto('.desc')).toBe('£23.34');
    expect(texto('.total b')).toBe('Total: £23.34');
  });

  it('un producto que no está en ese catálogo usa el tipo de cambio de siempre', () => {
    moneda('GBP');
    anadir('prod-114', 'Otro', 20);
    expect(texto('.sub')).toBe('£17.00');
  });
});

describe('3 y 4. cambio de usuario', () => {
  it('al cerrar sesión se borra el aviso del pedido del usuario anterior', () => {
    sesion('u-ana');
    anadir('a', 'A', 10);
    comprar();
    expect(texto('.ok')).toContain('confirmado');
    sesion(null);
    expect(texto('.ok')).not.toContain('PED-');
  });

  it('el carrito no pasa de un usuario a otro', () => {
    const anunciados = [];
    const apuntar = (e) => anunciados.push(e.detail);
    window.addEventListener('ucjc:compra:carrito-cambiado@1', apuntar);
    sesion('u-ana');
    anadir('a', 'A', 10);
    sesion(null);
    expect($$('li.linea')).toHaveLength(0);
    expect(anunciados.at(-1).lineas).toEqual([]);
    sesion('u-luis');
    expect($$('li.linea')).toHaveLength(0);
    window.removeEventListener('ucjc:compra:carrito-cambiado@1', apuntar);
  });

  it('tampoco si se cambia de usuario sin pasar por el cierre de sesión', () => {
    sesion('u-ana');
    anadir('a', 'A', 10);
    sesion('u-luis');
    expect($$('li.linea')).toHaveLength(0);
  });

  it('lo añadido sin sesión se conserva al iniciarla, y repetir la misma sesión no vacía nada', () => {
    anadir('a', 'A', 10);
    sesion(null);
    sesion('u-ana');
    sesion('u-ana');
    expect($$('li.linea')).toHaveLength(1);
  });
});

describe('5. avisos', () => {
  it('«ya está en Mis pedidos» se quita al empezar otro carrito, pero el contador sigue', () => {
    sesion('u-ana');
    window.addEventListener('ucjc:compra:pedido-confirmado@2', responderDatos);
    anadir('a', 'A', 10);
    comprar();
    expect(texto('.pedidos')).toContain('ya está en Mis pedidos');
    anadir('b', 'B', 5);
    expect(texto('.pedidos')).not.toContain('ya está en Mis pedidos');
    expect(texto('.pedidos')).toContain('1');
  });

  it('el carrito vacío no se presenta como un error', () => {
    expect(texto('ul.lineas')).toBe('Tu carrito está vacío. Añade productos desde Descubrimiento.');
  });
});

describe('6. teclado y lector de pantalla', () => {
  it('el foco sigue en el mismo botón después de repintar', () => {
    anadir('a', 'A', 10);
    activar('[data-a="mas"]');
    expect(enfocado()).toBe($('[data-a="mas"]'));
  });

  it('si − queda desactivado, el foco pasa al + de esa línea', () => {
    anadir('a', 'A', 10, 2);
    activar('[data-a="menos"]');
    expect(enfocado()).toBe($('[data-a="mas"]'));
  });

  it('al quitar una línea el foco va a la X de la siguiente, y si no quedan, al título', () => {
    anadir('a', 'A', 10);
    anadir('b', 'B', 5);
    activar('[data-a="quitar"]');
    expect(enfocado()).toBe($('[data-a="quitar"]'));
    activar('[data-a="quitar"]');
    expect(enfocado()).toBe($('h2'));
  });

  it('al tramitar el foco va a confirmar (o a volver si no hay sesión) y al volver, a tramitar', () => {
    anadir('a', 'A', 10);
    activar('[data-a="pagar"]');
    expect(enfocado()).toBe($('[data-a="volver"]'));
    activar('[data-a="volver"]');
    expect(enfocado()).toBe($('[data-a="pagar"]'));
    sesion('u-ana');
    activar('[data-a="pagar"]');
    expect(enfocado()).toBe($('[data-a="ok"]'));
    activar('[data-a="ok"]');
    expect(enfocado()).toBe($('h2'));
  });

  it('un evento de otra pieza no le quita el foco a nadie', () => {
    const fuera = document.createElement('button');
    document.body.appendChild(fuera);
    fuera.focus();
    anadir('a', 'A', 10);
    expect(document.activeElement).toBe(fuera);
  });

  it('los avisos se anuncian en una región que no se vuelve a crear', () => {
    const region = $('[role="status"]');
    expect(region).not.toBeNull();
    anadir('a', 'Taza', 10);
    expect($('[role="status"]')).toBe(region);
    expect(region.textContent).toContain('Añadido: Taza');
  });

  it('los botones de cada línea dicen qué hacen y sobre qué producto, en el idioma elegido', () => {
    anadir('a', 'Taza', 10);
    const etiquetas = () => ['menos', 'mas', 'quitar'].map((a) => $(`[data-a="${a}"]`).getAttribute('aria-label'));
    expect(etiquetas()).toEqual(['Quitar una: Taza', 'Añadir una: Taza', 'Eliminar del carrito: Taza']);
    emitir('ucjc:identidad:preferencias-cambiadas@1', { idioma: 'en', densidad: 'comoda' });
    expect(etiquetas()).toEqual(['Remove one: Taza', 'Add one: Taza', 'Remove from cart: Taza']);
  });
});

describe('7. cartel de campaña', () => {
  const frase = 'Los precios del carrito ya llevan la rebaja';

  it('solo dice que hay rebaja si alguna línea la lleva', () => {
    campana(true);
    expect(texto('.campana')).not.toContain(frase);
    anadir('prod-101', 'Camiseta', 19.99); // Descubrimiento C activa la campaña sin rebajar
    expect(texto('.campana')).not.toContain(frase);
    anadir('prod-107', 'Taza', 5.97);
    expect(texto('.campana')).toContain(frase);
    expect(texto('.campana b')).toBe('Black Friday UCJC');
  });
});
