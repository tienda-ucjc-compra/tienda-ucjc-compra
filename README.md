
# tienda-ucjc-compra

|                               |                            |
| ----------------------------- | -------------------------- |
| **Pieza que posee el equipo** | Compra: carrito y checkout |
| **Custom element**            | `<ucjc-compra>`            |
| **Repositorio**               | `tienda-ucjc-compra`       |
| **Responsable de equipo**     | Adrián Pingarrón           |

### Integrantes

- Adrián Pingarrón
- Jaime Quezada
- Rodrigo Caminero
- Juan Paez
- Alessa Comparini

### Versión

`v0.3.2`: contratos `v0.2.17` (incluidos los tres `@2` firmados el 14/12).

Cambios sobre `v0.3.1`:

- Escucha `anadir-al-carrito@2` (con `moneda`), emite `carrito-cambiado@2` (con `moneda`) y escucha `lista-pedidos-cambiada@2` (con `causa` y `revision`).
- Carrito mono-moneda: **una línea por producto**. Añadir el mismo producto en otra moneda suma la cantidad (19,99 € → 21,99 $ → 19,99 € deja una línea con cantidad 3). Si el precio cambia, la línea se queda con el último.
- Si una pieza emite el `@1` y el `@2` por el mismo clic, se cuenta una sola vez.

### Eventos que consumimos

| **Evento** | **Origen** | **Datos** | **Qué se ve en Compra** |
| ---------- | ---------- | --------- | ----------------------- |
| `ucjc:descubrimiento:anadir-al-carrito@2` | Descubrimiento | `productoId`, `nombre`, `precio` (en `moneda`), `cantidad`, `moneda` | La línea en el carrito, una por producto |
| `ucjc:descubrimiento:anadir-al-carrito@1` | Descubrimiento | `productoId`, `nombre`, `precio` (en euros), `cantidad` | Lo mismo, para quien solo emite `@1` |
| `ucjc:identidad:sesion-cambiada@1` | Identidad | `autenticado`, `usuario` | El usuario; sin sesión no se confirma |
| `ucjc:descubrimiento:campana-cambiada@1` | Descubrimiento | `activa`, `codigo`, `etiqueta`, `momento` | Modo Black Friday |
| `ucjc:descubrimiento:moneda-cambiada@1` | Descubrimiento | `moneda`, `momento` | Importes en la moneda del catálogo |
| `ucjc:identidad:preferencias-cambiadas@1` | Identidad | `idioma`, `densidad`, `momento` | Textos en `es`, `en` o `lt`; vista compacta |
| `ucjc:descubrimiento:seleccion-cambiada@1` | Descubrimiento | `productoId`, `nombre`, `precio`, `momento` | «Estás viendo…» y línea resaltada |
| `ucjc:datos:lista-pedidos-cambiada@2` | Datos | Como `@1`, más `causa` (`carga`, `pedido`, `logout`, `login`) y `revision` | Número de pedidos y confirmación de que el último ya está. Una `revision` igual o menor que la última vista se ignora |
| `ucjc:datos:lista-pedidos-cambiada@1` | Datos | `usuarioId`, `totalPedidos`, `ultimoPedidoId`, `momento` | Lo mismo; deja de usarse cuando llega un `@2` |

### Eventos que emitimos

| **Evento** | **Destino** | **Datos** |
| ---------- | ----------- | --------- |
| `ucjc:compra:carrito-cambiado@2` | Descubrimiento, Datos, Identidad | `lineas`, `totalLineas`, `moneda`, `momento`. Al cargar, en cada cambio y al cambiar la moneda; todos los precios en `moneda` |
| `ucjc:compra:carrito-cambiado@1` | Descubrimiento, Datos, Identidad | `lineas`, `totalLineas`, `momento`. Lo mismo, sin `moneda`; se emite justo después del `@2` |
| `ucjc:compra:checkout-iniciado@1` | Identidad, Descubrimiento, Datos | `totalLineas`, `totalImporte`, `moneda`, `momento`. Al pulsar «Tramitar pedido» |
| `ucjc:compra:pedido-confirmado@2` | Datos | Como `@1`, más `moneda` y `campaña` (opcional) |
| `ucjc:compra:pedido-confirmado@1` | Datos | `pedidoId`, `usuarioId`, `creadoEn` (ISO 8601), `total`, `lineas` (lista de `productoId`, `nombre`, `precio`, `cantidad`) |

Compra genera el `pedidoId` al confirmar el pedido.

### Lo que falta

El carrito no distingue un precio rebajado de uno normal cuando una unidad ya estaba en el carrito: al añadir el mismo producto, toda la línea pasa al último precio.

Probado en el shell `v0.3.22` con Identidad A y B, Descubrimiento A, B y C, y Datos B. Compra B y C no se han tocado.

Los eventos no traen el precio original ni el cambio de la libra, así que Compra copia los de los catálogos (`src/rebajas.js`). Descubrimiento C usa otro cambio de libra y puede diferir en unos céntimos.

## Cómo se publica (contrato de carga del shell)

Requisito: **Node ≥ 20** (el workflow usa Node 22).

1. `npm ci && npm run build` → genera `dist/remote.js`.
2. Etiquetar y empujar: `git tag v0.2.0 && git push origin v0.2.0`.
3. El workflow `.github/workflows/release.yml` publica `dist/` en la rama `gh-pages` bajo `v0.2.0/`.
4. En el repo: *Settings → Pages* → Source: rama **`gh-pages`**, carpeta **`/`**.
5. URL esperada: `https://<usuario-o-org>.github.io/<repo>/v0.2.0/remote.js`.

Esta pieza exporta `{ nombre, version }` y registra su custom element al importar el módulo.

### Tests

```bash
npm test
```

Comprueban el custom element, el `export default`, el flujo de eventos `@1` y los tres contratos `@2` (`src/contratos-v2.test.js`), incluido el escenario de la camiseta.