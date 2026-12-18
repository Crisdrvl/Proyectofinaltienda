# Plan de trabajo — TechStore

- Fecha de creación: 2026-09-05
- Estado general: Pendiente de inicio
- Alcance: sitio web estático responsive para una tienda de tecnología, con las páginas Inicio, Productos y Contacto.
- Tecnologías previstas: HTML5, CSS3, JavaScript modular y Vitest para pruebas unitarias.

## Dirección de diseño inicial

**Audiencia y objetivo.** Personas que quieren identificar y consultar productos tecnológicos sin recorrer una interfaz recargada. El sitio debe llevar con claridad desde el descubrimiento de la tienda hasta la consulta de un producto o el envío de un mensaje.

**Sistema visual propuesto.**

| Token | Valor | Uso |
| --- | --- | --- |
| Azul circuito | `#075AA8` | Navegación, acciones principales y enlaces |
| Azul profundo | `#073B6F` | Encabezado, pie de página y estados activos |
| Azul claro | `#EAF4FF` | Fondos de apoyo y avisos |
| Blanco técnico | `#FFFFFF` | Fondo principal y superficies |
| Grafito | `#1F2933` | Texto principal |
| Gris señal | `#5B6670` | Texto secundario y bordes |

- Tipografía: `Inter` como fuente principal por su claridad en fichas técnicas; alternativa del sistema `Arial, sans-serif` si no está disponible.
- Composición: contenido alineado a la izquierda dentro de un contenedor central. El inicio tendrá un bloque editorial de presentación junto a una imagen de producto; Productos utilizará una cuadrícula; Contacto, un formulario de una sola columna con la información de soporte a un lado en pantallas amplias.
- Rasgo distintivo: la interfaz usará líneas y bloques azules inspirados en conexiones de circuitos, aplicados con moderación en el hero y los separadores, sin gradientes decorativos ni tarjetas idénticas innecesarias.
- Accesibilidad: contraste AA como mínimo, foco visible, texto alternativo, controles con etiquetas y respeto por `prefers-reduced-motion`.

### Wireframes de referencia

```text
INICIO (escritorio)
┌──────────────────────────────────────────────────────────┐
│ TechStore              Inicio  Productos  Contacto        │
├───────────────────────────────┬──────────────────────────┤
│ Tecnología que eliges fácil   │ Imagen destacada          │
│ Texto breve + Ver productos   │                          │
├───────────────────────────────┴──────────────────────────┤
│ Categorías / productos destacados                          │
├──────────────────────────────────────────────────────────┤
│ Pie de página                                          │
└──────────────────────────────────────────────────────────┘

PRODUCTOS (móvil)
┌──────────────────────┐
│ Marca + menú          │
├──────────────────────┤
│ Nuestros productos    │
│ ┌──────────────────┐ │
│ │ Imagen            │ │
│ │ Nombre, precio    │ │
│ │ Consultar         │ │
│ └──────────────────┘ │
└──────────────────────┘
```

## Fases y seguimiento

| Paso | Actividades y entregable | Fecha objetivo | Estado |
| --- | --- | --- | --- |
| 1. Preparación | Validar requisitos, definir contenido inicial, dirección visual y arquitectura. Entregable: este plan aprobado. | 2026-09-05 | Completado |
| 2. Base del proyecto | Crear estructura acordada, `README.md`, reset/tokens CSS y carga de componentes compartidos. | 2026-09-06 | Completado |
| 3. Inicio | Construir `index.html`: encabezado, hero, productos destacados y pie de página. | 2026-09-07 | Completado |
| 4. Catálogo | Construir `productos.html`, datos de productos, tarjetas reutilizables y filtrado básico si se aprueba. | 2026-09-08 | Completado |
| 5. Contacto | Construir `contacto.html`, validación en cliente, mensajes de éxito/error e información de contacto. | 2026-09-09 | Completado |
| 6. Pruebas unitarias | Configurar Vitest y cubrir funciones de navegación, renderizado/filtrado de productos y validación de formulario. | 2026-09-10 | Listo para ejecutar (requiere Node.js) |
| 7. Calidad y entrega | Revisar responsive, teclado, contraste, enlaces, estados de error y ejecutar todas las pruebas. Actualizar README. | 2026-09-11 | Pendiente |

## Arquitectura prevista

```text
App/Front-end/
├── index.html
├── productos.html
├── contacto.html
├── assets/
│   ├── images/
│   ├── styles/       # base, layout, components y responsive
│   └── scripts/      # main, productos y contacto
├── components/       # header, footer y product-card
└── tests/            # pruebas unitarias de JavaScript
```

- `main.js`: carga segura de elementos compartidos, menú responsive y utilidades generales.
- `productos.js`: datos, creación de tarjetas y filtros, manteniendo las funciones exportables para prueba.
- `contacto.js`: reglas de validación puras y gestión del envío simulado; no se enviarán datos a un servicio externo sin una decisión posterior.
- Los componentes HTML se cargarán desde un servidor local para evitar restricciones del navegador al usar `fetch` sobre archivos abiertos directamente.

## Plan de pruebas unitarias

| Área | Casos mínimos |
| --- | --- |
| Menú | Abre/cierra en móvil, actualiza `aria-expanded`, se cierra al elegir un enlace. |
| Productos | Renderiza la cantidad esperada, conserva nombre/precio/imagen accesible y filtra sin mutar los datos originales. |
| Contacto | Rechaza nombre, correo o mensaje vacíos; rechaza correos inválidos; acepta datos válidos y muestra el estado correcto. |
| Utilidades | Formatea valores y controla estados vacíos sin errores. |

**Criterios de salida:** pruebas de Vitest en verde; navegación funcional a teclado; diseño en una columna en móvil, dos en tableta y tres o más cuando el ancho de escritorio lo permita; no se usarán imágenes sin `alt` ni controles sin nombre accesible.

## Revisión del diseño contra el brief

La propuesta conserva el azul, la sencillez y las tarjetas solicitadas. Se evita el patrón genérico de paneles con sombras y gradientes: el azul circuito solo orienta la navegación y enfatiza el hero; el resto de la composición queda limpia para priorizar lectura, fotos de productos y acciones visibles. Esta decisión se revisará visualmente al finalizar la fase 3 antes de extender el estilo a las demás páginas.

## Registro de cambios

| Fecha | Cambio | Estado |
| --- | --- | --- |
| 2026-09-05 | Creación del plan inicial y definición de estrategia de pruebas. | En progreso |
| 2026-09-05 | Plan aprobado y fase 2 completada: estructura base, estilos globales, componentes compartidos y configuración inicial de Vitest. | Completado |
| 2026-09-05 | Fase 3 completada: página de inicio, imagen vectorial propia, bloques destacados y llamada a contacto. | Completado |
| 2026-09-05 | Fase 4 completada: catálogo con seis productos, filtros por categoría e imágenes vectoriales propias. | Completado |
| 2026-09-05 | Fase 5 completada: formulario de contacto con validación, mensajes accesibles y consulta de producto precargada. | Completado |
| 2026-09-05 | Fase 6 preparada: configuración de Vitest y pruebas de menú, catálogo y contacto. Pendiente de ejecución por falta de Node.js. | Listo para ejecutar |
| 2026-09-05 | Corrección: catálogo disponible como HTML base para funcionar también al abrir el archivo directamente, sin servidor local. | Completado |
| 2026-09-05 | Corrección de arquitectura: productos definidos exclusivamente en `productos.js`; el catálogo se renderiza desde ese origen tanto con apertura directa como con servidor local. | Completado |
