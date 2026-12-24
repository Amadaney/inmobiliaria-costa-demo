# Diseño de Costa Viva
*Rediseño del 23 dic 2026, rama `rediseno`. Antes y después en `docs/antes` y `docs/despues`.*

## Qué le faltaba a la versión anterior
- **Idea central:** azul cobalto sobre arena, elegante, pero podía ser un hotel o un estudio de yoga.
- **Fotos:** buenas y pequeñas. El mar casi no se veía en una web que vende cercanía al mar.
- **Jerarquía:** "Destacadas" y "Todas" repetían las mismas casas en dos secciones seguidas.
- **Movimiento:** solo cambios al pasar el mouse.
- **Voz:** correcta y general. Testimonios inventados, que restan confianza cuando se vende tierra.

## La idea
**¿A cuántos pasos del mar?** Es lo primero que pregunta quien busca en la playa. La portada es la orilla vista desde arriba, con el mar a la izquierda porque en Manabí el mar queda al oeste. Arrastras el botón tierra adentro, dejas huellas y aparece la propiedad que está a esa distancia. Metros y pasos vuelven en cada tarjeta, en los filtros y en la ficha.

## Decisiones
| Qué | Valor | Por qué |
|---|---|---|
| Mar | `#0b5f66`, `#07444a`, `#45b3ae` | El Pacífico de Manabí es verde azulado, no celeste de postal |
| Arena y espuma | `#f2dcae`, `#eef4f1` | Los dos fondos claros salen de la foto |
| Flamboyán | `#ff7033` | El árbol naranja de la costa. Solo acciones, puntos del croquis y el bloque de la escritura. Texto oscuro encima, pasa AA |
| Títulos | Young Serif | Gruesa y con carácter, como el nombre pintado en un bote |
| Texto | Instrument Sans | Limpia y clara para precios y medidas |
| Esquinas | Rectas | Son lotes y papeles, no una app |

## Secciones
- **Croquis de la costa:** se dibuja con las coordenadas reales de los pueblos y sirve de filtro.
- **La escritura:** el proceso de compra es un documento con cláusulas y sello, porque el miedo del comprador son los papeles.
- **Un año en la costa:** feriados, ballenas y meses secos en una línea de enero a diciembre.

## Movimiento
- La marea se retira y deja ver la arena, una vez.
- Las huellas siguen al botón. El sello cae al llegar a él. El año se dibuja de enero a diciembre.
- Nada se mueve sin parar. Con movimiento reducido o sin JavaScript todo está visible y quieto; sin JavaScript el control se oculta y queda la propiedad más cercana.

## Lo que se quitó y por qué
- **Testimonios de ejemplo:** con un cliente real van los suyos.
- **"Destacadas":** la portada ya las recorre todas.
- **Mapa incrustado y Google Fonts:** eran dos sitios externos. Ahora la CSP solo abre YouTube sin cookies, para los videos.

## Honestidad de las fotos
Son de referencia: algunas muestran otras playas y ninguna es una propiedad en venta. Se dice arriba, en el pie y en `/creditos/`. La de la portada está volteada.
