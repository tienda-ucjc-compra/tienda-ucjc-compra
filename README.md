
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

`v0.3.1`: contratos `v0.2.16` (incluidos los cinco firmados el 09/12).

Cambios sobre `v0.3.0`, encontrados probando en el shell:

- Black Friday enseña el precio original y el porcentaje también con el catálogo por defecto (Descubrimiento A).
- Las libras coinciden con ese catálogo.
- Al cerrar sesión o cambiar de usuario se vacían el carrito y los avisos.
- Avisos más claros: carrito vacío sin tono de error y «ya está en Mis pedidos» solo hasta el siguiente carrito.
- El foco de teclado se conserva, los avisos se anuncian al lector de pantalla y los botones de cada línea tienen nombre.
- El cartel de campaña solo dice que hay rebaja si alguna línea la lleva.

### Eventos que consumimos

| **Evento** | **Origen** | **Datos** | **Qué se ve en Compra** |
| ---------- | ---------- | --------- | ----------------------- |
| `ucjc:descubrimiento:anadir-al-carrito@1` | Descubrimiento | `productoId`, `nombre`, `precio`, `cantidad` | La línea en el carrito |
| `ucjc:identidad:sesion-cambiada@1` | Identidad | `autenticado`, `usuario` | El usuario; sin sesión no se confirma |
| `ucjc:descubrimiento:campana-cambiada@1` | Descubrimiento | `activa`, `codigo`, `etiqueta`, `momento` | Modo Black Friday |
| `ucjc:descubrimiento:moneda-cambiada@1` | Descubrimiento | `moneda`, `momento` | Importes en la moneda del catálogo |
| `ucjc:identidad:preferencias-cambiadas@1` | Identidad | `idioma`, `densidad`, `momento` | Textos en `es`, `en` o `lt`; vista compacta |
| `ucjc:descubrimiento:seleccion-cambiada@1` | Descubrimiento | `productoId`, `nombre`, `precio`, `momento` | «Estás viendo…» y línea resaltada |
| `ucjc:datos:lista-pedidos-cambiada@1` | Datos | `usuarioId`, `totalPedidos`, `ultimoPedidoId`, `momento` | Número de pedidos y confirmación de que el último ya está |

### Eventos que emitimos

| **Evento** | **Destino** | **Datos** |
| ---------- | ----------- | --------- |
| `ucjc:compra:carrito-cambiado@1` | Descubrimiento, Datos, Identidad | `lineas`, `totalLineas`, `momento`. Al cargar y en cada cambio; precios en la moneda actual |
| `ucjc:compra:checkout-iniciado@1` | Identidad, Descubrimiento, Datos | `totalLineas`, `totalImporte`, `moneda`, `momento`. Al pulsar «Tramitar pedido» |
| `ucjc:compra:pedido-confirmado@2` | Datos | Como `@1`, más `moneda` y `campaña` (opcional) |
| `ucjc:compra:pedido-confirmado@1` | Datos | `pedidoId`, `usuarioId`, `creadoEn` (ISO 8601), `total`, `lineas` (lista de `productoId`, `nombre`, `precio`, `cantidad`) |

Compra genera el `pedidoId` al confirmar el pedido.

### Lo que falta

Probar los cinco eventos nuevos con las otras piezas en el shell: al escribir esto ninguna publica todavía las suyas.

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

Comprueban el custom element, el `export default` y el flujo mínimo de eventos `@1`.