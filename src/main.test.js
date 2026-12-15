import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import mod from './main.js';

// Contrato checkout-iniciado@1: antes de confirmar hay que entrar en el checkout.
// Con ?. porque sin líneas o sin sesión los botones no están o están desactivados.
const confirmarEn = (el) => {
  el.shadowRoot.querySelector('[data-a="pagar"]')?.click();
  el.shadowRoot.querySelector('[data-a="ok"]')?.click();
};

describe('ucjc-compra', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('exporta metadatos de carga', () => {
    // La versión la pone el workflow desde el tag; en los tests (sin tag) es 'dev'
    expect(mod).toEqual({ nombre: 'compra', version: expect.any(String) });
  });

  it('registra el custom element', () => {
    expect(customElements.get('ucjc-compra')).toBeTruthy();
  });

  it('confirma pedido con sesión y líneas (evento canónico)', async () => {
    const el = document.createElement('ucjc-compra');
    document.body.appendChild(el);
    const spy = vi.fn();
    window.addEventListener('ucjc:compra:pedido-confirmado@1', spy);

    window.dispatchEvent(
      new CustomEvent('ucjc:identidad:sesion-cambiada@1', {
        detail: {
          autenticado: true,
          usuario: { id: 'u-1', email: 'a@ucjc.edu', nombre: 'Ana' },
        },
      })
    );
    window.dispatchEvent(
      new CustomEvent('ucjc:descubrimiento:anadir-al-carrito@1', {
        detail: { productoId: 'p1', nombre: 'Camiseta', precio: 10, cantidad: 2 },
      })
    );
    await Promise.resolve();
    confirmarEn(el);

    expect(spy).toHaveBeenCalledTimes(1);
    const detail = spy.mock.calls[0][0].detail;
    expect(detail.usuarioId).toBe('u-1');
    expect(detail.total).toBe(20);
    expect(detail.lineas).toHaveLength(1);
    expect(detail.pedidoId).toMatch(/^PED-/);
  });

  const anadir = (detail) =>
    window.dispatchEvent(new CustomEvent('ucjc:descubrimiento:anadir-al-carrito@1', { detail }));

  it('agrupa el mismo artículo en una sola línea "nombre  3 × precio  total"', () => {
    const el = document.createElement('ucjc-compra');
    document.body.appendChild(el);
    anadir({ productoId: 'taza', nombre: 'Taza graduación', precio: 5.99, cantidad: 1 });
    anadir({ productoId: 'taza', nombre: 'Taza graduación', precio: 5.99, cantidad: 2 });

    const lineas = el.shadowRoot.querySelectorAll('li.linea');
    expect(lineas).toHaveLength(1);
    expect(lineas[0].querySelector('.nombre').textContent).toBe('Taza graduación');
    expect(lineas[0].querySelector('.unit').textContent).toBe('3 × 5.99 €');
    expect(lineas[0].querySelector('.sub').textContent).toBe('17.97 €');
  });

  const campana = (activa) =>
    window.dispatchEvent(
      new CustomEvent('ucjc:descubrimiento:campana-cambiada@1', {
        detail: { activa, codigo: 'black-friday-2026', etiqueta: 'Black Friday UCJC', momento: '2026-11-27T09:00:00+01:00' },
      })
    );

  it('en Black Friday muestra el original tachado, el rebajado en rojo y el %', () => {
    const el = document.createElement('ucjc-compra');
    document.body.appendChild(el);
    campana(true);
    // Descubrimiento manda la taza (9.95 €, -40%) ya rebajada
    anadir({ productoId: 'prod-107', nombre: 'Taza de graduación', precio: 5.97, cantidad: 3 });

    const li = el.shadowRoot.querySelector('li.linea');
    expect(li.querySelector('.tachado').textContent).toBe('9.95 €');
    expect(li.querySelector('.desc').textContent).toBe('5.97 €');
    expect(li.querySelector('.dto').textContent).toBe('-40%');
    expect(li.querySelector('.sub').textContent).toBe('17.91 €');
    expect(el.shadowRoot.querySelector('.total b').textContent).toBe('Total: 17.91 €');
  });

  it('sin campaña activa no se marca ninguna rebaja', () => {
    const el = document.createElement('ucjc-compra');
    document.body.appendChild(el);
    anadir({ productoId: 'prod-107', nombre: 'Taza de graduación', precio: 9.95, cantidad: 1 });
    expect(el.shadowRoot.querySelector('.tachado')).toBeNull();
  });

  it('X elimina la línea y − / + cambian la cantidad', () => {
    const el = document.createElement('ucjc-compra');
    document.body.appendChild(el);
    anadir({ productoId: 'a', nombre: 'A', precio: 2, cantidad: 1 });
    anadir({ productoId: 'b', nombre: 'B', precio: 3, cantidad: 3 });
    const root = el.shadowRoot;
    // con una unidad el − está desactivado y el + sube a 2
    expect(root.querySelectorAll('li.linea')[0].querySelector('[data-a="menos"]').disabled).toBe(true);
    expect(root.querySelectorAll('li.linea')[0].querySelector('.cant').textContent).toBe('1');
    root.querySelectorAll('li.linea')[0].querySelector('[data-a="mas"]').click();
    expect(root.querySelectorAll('li.linea')[0].querySelector('.cant').textContent).toBe('2');
    expect(root.querySelectorAll('li.linea')[0].querySelector('.unit').textContent).toBe('2 × 2.00 €');
    expect(root.querySelectorAll('li.linea')[0].querySelector('.sub').textContent).toBe('4.00 €');
    root.querySelectorAll('li.linea')[0].querySelector('[data-a="menos"]').click();
    expect(root.querySelectorAll('li.linea')[0].querySelector('.sub').textContent).toBe('2.00 €');

    root.querySelectorAll('li.linea')[1].querySelector('[data-a="mas"]').click();
    expect(root.querySelectorAll('li.linea')[1].querySelector('.sub').textContent).toBe('12.00 €');
    root.querySelectorAll('li.linea')[1].querySelector('[data-a="menos"]').click();
    root.querySelectorAll('li.linea')[1].querySelector('[data-a="menos"]').click();
    expect(root.querySelectorAll('li.linea')[1].querySelector('.sub').textContent).toBe('6.00 €');

    root.querySelectorAll('li.linea')[0].querySelector('[data-a="quitar"]').click();
    expect(root.querySelectorAll('li.linea')).toHaveLength(1);
    expect(root.querySelector('.nombre').textContent).toBe('B');
    expect(root.querySelector('.total b').textContent).toBe('Total: 6.00 €');
  });

  it('el pedido lleva exactamente los campos de pedido-confirmado@1', () => {
    const el = document.createElement('ucjc-compra');
    document.body.appendChild(el);
    const spy = vi.fn();
    window.addEventListener('ucjc:compra:pedido-confirmado@1', spy);
    window.dispatchEvent(
      new CustomEvent('ucjc:identidad:sesion-cambiada@1', {
        detail: { autenticado: true, usuario: { id: 'u-2', email: 'b@ucjc.edu' } },
      })
    );
    campana(true);
    anadir({ productoId: 'prod-107', nombre: 'Taza', precio: 5.97, cantidad: 1 });
    confirmarEn(el);
    window.removeEventListener('ucjc:compra:pedido-confirmado@1', spy);

    const detail = spy.mock.calls[0][0].detail;
    expect(Object.keys(detail).sort()).toEqual(['creadoEn', 'lineas', 'pedidoId', 'total', 'usuarioId']);
    expect(new Date(detail.creadoEn).toISOString()).toBe(detail.creadoEn);
    expect(detail.lineas[0]).toEqual({ productoId: 'prod-107', nombre: 'Taza', precio: 5.97, cantidad: 1 });
    expect(detail.total).toBe(5.97);
  });

  it('escucha campana-cambiada@1 y muestra u oculta el aviso', () => {
    const el = document.createElement('ucjc-compra');
    document.body.appendChild(el);
    campana(true);
    expect(el.shadowRoot.querySelector('.campana b').textContent).toBe('Black Friday UCJC');
    expect(el.shadowRoot.querySelector('.box').classList.contains('bf')).toBe(true);
    campana(false);
    expect(el.shadowRoot.querySelector('.campana')).toBeNull();
    expect(el.shadowRoot.querySelector('.box').classList.contains('bf')).toBe(false);
  });

  it('escapa el nombre del producto', () => {
    const el = document.createElement('ucjc-compra');
    document.body.appendChild(el);
    anadir({ productoId: 'x', nombre: '<img src=x onerror=alert(1)>', precio: 1, cantidad: 1 });
    expect(el.shadowRoot.querySelector('img')).toBeNull();
    expect(el.shadowRoot.querySelector('.nombre').textContent).toBe('<img src=x onerror=alert(1)>');
  });

  it('se puede quitar y volver a poner sin error', () => {
    const el = document.createElement('ucjc-compra');
    document.body.appendChild(el);
    el.remove();
    expect(() => document.body.appendChild(el)).not.toThrow();
    expect(el.shadowRoot.querySelector('h2').textContent).toBe('Compra');
  });

  it('pedido-confirmado@1: no hay botón de producto demo (todas las líneas vienen de Descubrimiento)', () => {
    const el = document.createElement('ucjc-compra');
    document.body.appendChild(el);
    expect(el.shadowRoot.querySelector('[data-a="demo"]')).toBeNull();
    expect(el.shadowRoot.textContent).not.toContain('producto demo');
  });

  describe('moneda-cambiada@1 (escucha)', () => {
    const moneda = (m) =>
      window.dispatchEvent(new CustomEvent('ucjc:descubrimiento:moneda-cambiada@1', {
        detail: { moneda: m, momento: '2026-11-30T10:00:00Z' },
      }));
    const montar = () => {
      const el = document.createElement('ucjc-compra');
      document.body.appendChild(el);
      return el;
    };
    const texto = (el, sel) => el.shadowRoot.querySelector(sel).textContent;

    it('sin aviso de moneda el carrito está en euros', () => {
      const el = montar();
      anadir({ productoId: 'p1', nombre: 'Camiseta', precio: 19.99, cantidad: 1 });
      expect(texto(el, '.unit')).toBe('1 × 19.99 €');
      expect(texto(el, '.total b')).toBe('Total: 19.99 €');
    });

    it('en USD convierte precios, subtotales y total al tipo del catálogo (1 € = 1,10 $)', () => {
      const el = montar();
      anadir({ productoId: 'p1', nombre: 'Camiseta', precio: 19.99, cantidad: 2 });
      moneda('USD');
      expect(texto(el, '.unit')).toBe('2 × $21.99');
      expect(texto(el, '.sub')).toBe('$43.98');
      expect(texto(el, '.total b')).toBe('Total: $43.98');
    });

    it('en GBP usa libras y al volver a EUR recupera los euros', () => {
      const el = montar();
      anadir({ productoId: 'p1', nombre: 'Camiseta', precio: 20, cantidad: 1 });
      moneda('GBP');
      expect(texto(el, '.total b')).toBe('Total: £17.00');
      moneda('EUR');
      expect(texto(el, '.total b')).toBe('Total: 20.00 €');
    });

    it('en Black Friday convierte también el precio original tachado', () => {
      const el = montar();
      window.dispatchEvent(new CustomEvent('ucjc:descubrimiento:campana-cambiada@1', {
        detail: { activa: true, codigo: 'black-friday-2026', etiqueta: 'Black Friday UCJC', momento: '2026-11-27T09:00:00Z' },
      }));
      anadir({ productoId: 'prod-107', nombre: 'Taza', precio: 5.97, cantidad: 1 });
      moneda('USD');
      expect(texto(el, '.tachado')).toBe('$10.95');
      expect(texto(el, '.desc')).toBe('$6.57');
    });

    it('ignora monedas que el contrato no recoge o un detail sin moneda', () => {
      const el = montar();
      anadir({ productoId: 'p1', nombre: 'Camiseta', precio: 10, cantidad: 1 });
      moneda('JPY');
      window.dispatchEvent(new CustomEvent('ucjc:descubrimiento:moneda-cambiada@1', { detail: {} }));
      expect(texto(el, '.total b')).toBe('Total: 10.00 €');
    });

    it('pedido-confirmado@1 sigue en euros aunque el carrito se vea en dólares', () => {
      const el = montar();
      const spy = vi.fn();
      window.addEventListener('ucjc:compra:pedido-confirmado@1', spy);
      window.dispatchEvent(new CustomEvent('ucjc:identidad:sesion-cambiada@1', {
        detail: { autenticado: true, usuario: { id: 'u-1', email: 'a@ucjc.edu' } },
      }));
      anadir({ productoId: 'p1', nombre: 'Camiseta', precio: 19.99, cantidad: 2 });
      moneda('USD');
      confirmarEn(el);
      window.removeEventListener('ucjc:compra:pedido-confirmado@1', spy);
      const d = spy.mock.calls[0][0].detail;
      expect(d.total).toBe(39.98);
      expect(d.lineas[0].precio).toBe(19.99);
      expect(d).not.toHaveProperty('moneda');
    });

    it('deja de escuchar al quitar la pieza', () => {
      const el = montar();
      anadir({ productoId: 'p1', nombre: 'Camiseta', precio: 10, cantidad: 1 });
      el.remove();
      moneda('USD');
      expect(texto(el, '.total b')).toBe('Total: 10.00 €');
    });
  });

  describe('pedido-confirmado@2 (emite)', () => {
    const PED1 = 'ucjc:compra:pedido-confirmado@1';
    const PED2 = 'ucjc:compra:pedido-confirmado@2';
    let el, p1, p2;
    const f1 = (e) => p1.push(e.detail);
    const f2 = (e) => p2.push(e.detail);
    const moneda = (m) =>
      window.dispatchEvent(new CustomEvent('ucjc:descubrimiento:moneda-cambiada@1', {
        detail: { moneda: m, momento: '2026-11-30T10:00:00Z' },
      }));
    const campana = (activa) =>
      window.dispatchEvent(new CustomEvent('ucjc:descubrimiento:campana-cambiada@1', {
        detail: { activa, codigo: 'black-friday-2026', etiqueta: 'Black Friday UCJC', momento: '2026-11-27T09:00:00Z' },
      }));
    const login = () =>
      window.dispatchEvent(new CustomEvent('ucjc:identidad:sesion-cambiada@1', {
        detail: { autenticado: true, usuario: { id: 'u-1', email: 'a@ucjc.edu' } },
      }));
    const confirmar = () => confirmarEn(el);
    const claves = (o) => Object.keys(o).sort();

    beforeEach(() => {
      p1 = [];
      p2 = [];
      window.addEventListener(PED1, f1);
      window.addEventListener(PED2, f2);
      el = document.createElement('ucjc-compra');
      document.body.appendChild(el);
    });
    afterEach(() => {
      window.removeEventListener(PED1, f1);
      window.removeEventListener(PED2, f2);
    });

    it('sin campaña: los 6 campos obligatorios, en euros por defecto', () => {
      login();
      anadir({ productoId: 'prod-101', nombre: 'Camiseta', precio: 19.99, cantidad: 2 });
      confirmar();
      expect(p2).toHaveLength(1);
      const d = p2[0];
      expect(claves(d)).toEqual(['creadoEn', 'lineas', 'moneda', 'pedidoId', 'total', 'usuarioId']);
      expect(d.moneda).toBe('EUR');
      expect(d.usuarioId).toBe('u-1');
      expect(d.creadoEn).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/);
      expect(d.total).toBe(39.98);
      expect(d.lineas).toEqual([{ productoId: 'prod-101', nombre: 'Camiseta', precio: 19.99, cantidad: 2 }]);
    });

    it('en la moneda actual del carrito: precios y total convertidos y cuadrando', () => {
      login();
      anadir({ productoId: 'prod-101', nombre: 'Camiseta', precio: 19.99, cantidad: 2 });
      anadir({ productoId: 'prod-105', nombre: 'Mochila', precio: 29.9, cantidad: 1 });
      moneda('GBP');
      moneda('USD');
      confirmar();
      const d = p2[0];
      expect(d.moneda).toBe('USD');
      expect(d.lineas.map((l) => l.precio)).toEqual([21.99, 32.89]);
      d.lineas.forEach((l) => expect(claves(l)).toEqual(['cantidad', 'nombre', 'precio', 'productoId']));
      expect(d.total).toBe(76.87);
      expect(d.total).toBeCloseTo(d.lineas.reduce((s, l) => s + l.precio * l.cantidad, 0), 2);
    });

    it('con campaña activa añade campaña con su código', () => {
      campana(true);
      login();
      anadir({ productoId: 'prod-107', nombre: 'Taza', precio: 5.97, cantidad: 1 });
      confirmar();
      expect(claves(p2[0])).toEqual(['campaña', 'creadoEn', 'lineas', 'moneda', 'pedidoId', 'total', 'usuarioId']);
      expect(p2[0]['campaña']).toBe('black-friday-2026');
    });

    it('con la campaña apagada no lleva campaña', () => {
      campana(true);
      campana(false);
      login();
      anadir({ productoId: 'p1', nombre: 'A', precio: 1, cantidad: 1 });
      confirmar();
      expect(p2[0]).not.toHaveProperty('campaña');
    });

    it('se sigue emitiendo @1 en euros con el mismo pedidoId y creadoEn', () => {
      login();
      anadir({ productoId: 'prod-101', nombre: 'Camiseta', precio: 19.99, cantidad: 1 });
      moneda('USD');
      confirmar();
      expect(p1).toHaveLength(1);
      expect(claves(p1[0])).toEqual(['creadoEn', 'lineas', 'pedidoId', 'total', 'usuarioId']);
      expect(p1[0].total).toBe(19.99);
      expect(p2[0].total).toBe(21.99);
      expect(p2[0].pedidoId).toBe(p1[0].pedidoId);
      expect(p2[0].creadoEn).toBe(p1[0].creadoEn);
    });

    it('primero el @1 y después el @2 (Datos B se queda con el último total, que tiene que ser el de la moneda)', () => {
      const orden = [];
      const o1 = () => orden.push('@1');
      const o2 = () => orden.push('@2');
      window.addEventListener(PED1, o1);
      window.addEventListener(PED2, o2);
      login();
      anadir({ productoId: 'p1', nombre: 'A', precio: 1, cantidad: 1 });
      confirmar();
      window.removeEventListener(PED1, o1);
      window.removeEventListener(PED2, o2);
      expect(orden).toEqual(['@1', '@2']);
    });

    it('sin sesión o sin líneas no se emite ninguno', () => {
      anadir({ productoId: 'p1', nombre: 'A', precio: 1, cantidad: 1 });
      confirmar();
      el.shadowRoot.querySelector('[data-a="vaciar"]').click();
      login();
      confirmar();
      expect(p1).toHaveLength(0);
      expect(p2).toHaveLength(0);
    });
  });

  describe('presentacion-campus@1 (reglas 6 y 7)', () => {
    // Imita window.ucjcCampus del shell (comun/campus.js) y apunta lo que se emite, escucha y quita
    const campusFalso = () => {
      const llamadas = { emitir: [], escuchar: [], quitados: [] };
      window.ucjcCampus = {
        version: '1',
        emitir: (nombre, detail) => {
          llamadas.emitir.push(nombre);
          window.dispatchEvent(new CustomEvent(nombre, { detail }));
        },
        escuchar: (nombre, fn) => {
          llamadas.escuchar.push(nombre);
          window.addEventListener(nombre, fn);
          return () => {
            llamadas.quitados.push(nombre);
            window.removeEventListener(nombre, fn);
          };
        },
      };
      return llamadas;
    };
    const ESCUCHADOS = [
      'ucjc:descubrimiento:anadir-al-carrito@1',
      'ucjc:descubrimiento:anadir-al-carrito@2',
      'ucjc:identidad:sesion-cambiada@1',
      'ucjc:descubrimiento:campana-cambiada@1',
      'ucjc:descubrimiento:moneda-cambiada@1',
      'ucjc:identidad:preferencias-cambiadas@1',
      'ucjc:descubrimiento:seleccion-cambiada@1',
      'ucjc:datos:lista-pedidos-cambiada@1',
      'ucjc:datos:lista-pedidos-cambiada@2',
    ];
    const confirmarPedido = (el) => {
      window.dispatchEvent(new CustomEvent('ucjc:identidad:sesion-cambiada@1', {
        detail: { autenticado: true, usuario: { id: 'u-1', email: 'a@ucjc.edu' } },
      }));
      anadir({ productoId: 'p1', nombre: 'Camiseta', precio: 10, cantidad: 1 });
      confirmarEn(el);
    };

    afterEach(() => {
      delete window.ucjcCampus;
      document.body.innerHTML = '';
    });

    it('dentro de la tienda escucha y emite con ucjcCampus', () => {
      const llamadas = campusFalso();
      const el = document.createElement('ucjc-compra');
      document.body.appendChild(el);
      expect(llamadas.escuchar).toEqual(ESCUCHADOS);
      const spy = vi.fn();
      window.addEventListener('ucjc:compra:pedido-confirmado@1', spy);
      confirmarPedido(el);
      window.removeEventListener('ucjc:compra:pedido-confirmado@1', spy);
      expect(llamadas.emitir).toEqual([
        'ucjc:compra:carrito-cambiado@2', // al cargar
        'ucjc:compra:carrito-cambiado@1',
        'ucjc:compra:carrito-cambiado@2', // al añadir
        'ucjc:compra:carrito-cambiado@1',
        'ucjc:compra:checkout-iniciado@1',
        'ucjc:compra:pedido-confirmado@1',
        'ucjc:compra:pedido-confirmado@2',
        'ucjc:compra:carrito-cambiado@2', // vacío tras confirmar
        'ucjc:compra:carrito-cambiado@1',
      ]);
      expect(Object.keys(spy.mock.calls[0][0].detail).sort()).toEqual(['creadoEn', 'lineas', 'pedidoId', 'total', 'usuarioId']);
    });

    it('con una versión de ucjcCampus distinta de 1 usa window', () => {
      const llamadas = campusFalso();
      window.ucjcCampus.version = '2';
      const el = document.createElement('ucjc-compra');
      document.body.appendChild(el);
      const spy = vi.fn();
      window.addEventListener('ucjc:compra:pedido-confirmado@1', spy);
      confirmarPedido(el);
      window.removeEventListener('ucjc:compra:pedido-confirmado@1', spy);
      expect(llamadas.escuchar).toEqual([]);
      expect(llamadas.emitir).toEqual([]);
      expect(spy).toHaveBeenCalledTimes(1);
    });

    it('al quitar la pieza deja de escuchar todos los eventos', () => {
      const llamadas = campusFalso();
      const el = document.createElement('ucjc-compra');
      document.body.appendChild(el);
      el.remove();
      expect(llamadas.quitados).toEqual(ESCUCHADOS);
    });

    it('si se vuelve a poner no duplica las escuchas', () => {
      const llamadas = campusFalso();
      const el = document.createElement('ucjc-compra');
      document.body.appendChild(el);
      el.remove();
      document.body.appendChild(el);
      anadir({ productoId: 'p1', nombre: 'Camiseta', precio: 10, cantidad: 1 });
      expect(el.shadowRoot.querySelectorAll('li.linea')).toHaveLength(1);
      expect(el.shadowRoot.querySelector('.cant').textContent).toBe('1');
      expect(llamadas.escuchar).toHaveLength(ESCUCHADOS.length * 2);
      expect(llamadas.quitados).toHaveLength(ESCUCHADOS.length);
    });
  });
});
