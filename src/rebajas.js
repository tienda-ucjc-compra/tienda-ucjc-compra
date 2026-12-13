// Copia de los datos de los catálogos de Descubrimiento. Los eventos solo traen el precio
// en euros (ya rebajado en Black Friday), así que Compra necesita esta tabla para enseñar el
// precio original, el porcentaje y las libras. Quitar cuando los contratos traigan esos datos.
//
// Descuentos: Descubrimiento A (v0.2.21, el de por defecto) y B (v0.1.7); cuando difieren
// van los dos y se elige el que cuadra con el precio recibido.
export const REBAJAS = {
  'prod-101': { precioOriginal: 19.99, descuentos: [20] },
  'prod-102': { precioOriginal: 39.95, descuentos: [30] },
  'prod-103': { precioOriginal: 45.0, descuentos: [25] },
  'prod-104': { precioOriginal: 55.0, descuentos: [35, 25] },
  'prod-105': { precioOriginal: 29.9, descuentos: [20, 15] },
  'prod-106': { precioOriginal: 4.5, descuentos: [15] },
  'prod-107': { precioOriginal: 9.95, descuentos: [40] },
  'prod-108': { precioOriginal: 5.0, descuentos: [10] },
};

// Precios en libras de Descubrimiento A, que no salen de un tipo de cambio único
export const PRECIOS_GBP = {
  'prod-101': 16.68,
  'prod-102': 33.34,
  'prod-103': 37.55,
  'prod-104': 45.9,
  'prod-105': 24.95,
  'prod-106': 3.76,
  'prod-107': 8.3,
  'prod-108': 4.17,
};

// mismo redondeo que usa Descubrimiento
export const precioRebajado = (original, descuento) =>
  Math.round(original * (100 - descuento)) / 100;

// rebaja del catálogo que explica ese precio, o null si el precio no está rebajado
export const rebajaDe = (productoId, precio) => {
  const r = REBAJAS[productoId];
  const descuento = r?.descuentos.find((d) => precioRebajado(r.precioOriginal, d) === precio);
  return descuento ? { precioOriginal: r.precioOriginal, descuento } : null;
};
