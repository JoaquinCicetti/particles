# Textos de la landing — versión corta del manual

Fuente única: [`manual-growcast.md`](./manual-growcast.md). Cada texto de la landing es un
recorte o una frase del manual, con la sección de donde sale. **Si una frase no se puede
señalar en el manual, no va en la landing.** El español vive en `src/i18n/messages.ts`;
`en.json` / `pt.json` son traducciones literales de ese español, sin agregar nada.

Registro: **usted** ("su teléfono", "su mano"), como el manual.

## Lo que NO decimos (textos inventados que se quitaron)

| Inventado | Por qué no |
|---|---|
| Alertas / avisos **por WhatsApp** | Growcast no envía WhatsApp. WhatsApp es solo el canal de contacto comercial. |
| "Cargamos la **curva** de cada producto; la cámara la **sigue sola**" / curvas de maduración configurables | No existe. El manual solo dice "comparar ciclos" y "cuando la instalación lo permite". |
| Riego/clima que "**se ajustan solos** según umbrales que definimos juntos" | No es lo que dice el manual. Siempre con "cuando la instalación lo permite". |
| "**Sin conocimientos técnicos**" | No está en el manual. |
| Sondas **multipunto** en la masa de grano, **humedad de grano**, **silobolsas** | El manual dice temperatura / humedad relativa **interior**. No menciona silobolsas. |
| **Merma de peso**, balanza, **días de cura**, **apertura de puertas** | No están en el manual. |
| Chips **Luz**, **Flujo de aire**, **Nivel**, **Energía** | No están en "Qué mide". |
| "Registros para **auditorías**", "menos mermas por hongos e insectos", "focos detectados antes de que se propaguen" | Promesas de resultado que el manual no hace. |
| "Inteligencia agrícola", "tu campo" | El manual habla de operaciones agroindustriales, no de campo. |

## El sitio: navegación y páginas

Desde 2026-09-15 la landing es la home de un sitio: `/` (historia 3D + ganchos), `/solutions`
(índice: una tarjeta por rubro) y `/solutions/silos` `/solutions/growing` `/solutions/ripening`
(desde 2026-09-16 cada rubro tiene su página, con los bloques de §5 completos),
`/hardware`, `/software`, `/designer…`, `/faq` (las preguntas de hardware y software juntas),
`/resources` (diseñadores, respuestas, blog, videos «próximamente»), `/blog` y `/blog/:slug`,
`/contact`, legales. Navegación: SOLUCIONES · PRODUCTO (Hardware · Software · Diseñador 3D) ·
RECURSOS · CONTACTO (`src/site/sitemap.ts`); el diseñador es un producto, no un grupo propio
(Joaquín 2026-09-16: «diseñador 3d must not be in the nav! is a product»), pero tiene su propia
sección en la home. El diseñador (`/designer…`) va bajo la cabecera del sitio, sobre la misma
grilla de puntos y con el mismo registro (kickers, botones lima), sin pie; cabecera, barra y
paneles comparten una misma superficie. En teléfono, los paneles del diseñador viven en un cajón
inferior (vaul) que asoma con sus dos pestañas y se abre al tocar o al elegir un elemento, para
que la vista 3D ocupe la pantalla. En la home,
en escritorio, el único menú es el índice lateral (INICIO · SOLUCIONES · PRODUCTO · DISEÑADOR 3D ·
RECURSOS · CONTACTO); el botón MENÚ aparece sólo en teléfono, donde el índice se oculta
(Joaquín, 2026-09-16: «on desktop we dont need modal menu! everything is visible»).

| Clave | Texto | Fuente |
|---|---|---|
| site.footer.tagline | Monitoreo, control y trazabilidad para operaciones agroindustriales. | §2 (tagline del sitio: trazabilidad, no automatización — pedido de Joaquín 2026-09-15) |
| site.footer.company | Empresa tecnológica argentina | §2; la ciudad va una sola vez en el pie, en la columna de contacto (contact.location) — pedido de Joaquín 2026-09-16 |
| home.product.title / body | Una plataforma propia. — Sensores, equipos electrónicos de control, conectividad, datos en la nube, automatizaciones, análisis de información e inteligencia artificial. | §2 «Desarrollamos una plataforma propia que combina…» |
| home.hw.title / body | Controladores, sensores y expansores. — Controladores que procesan la información y accionan equipos, sensores para distintas variables y expansores para escalar la instalación. Todo se conecta por RJ45 y sube a la nube por Wi‑Fi. | familias genéricas, sin nombres de producto ni cantidades (Joaquín 2026-09-16: «Controladores, sensores y expansores… procesamiento, diversos sensores y expansores para escalar… dont talk about specific products»); §2 «equipos electrónicos de control», §3.4 acciona equipos; RJ45 y Wi‑Fi = hw.step.2 / hw.step.5 |
| home.hw.chip.* | Controladores · Sensores · Expansores · Wi‑Fi | ídem |
| home.sw.title / body | Toda la operación, donde usted esté. — Monitoreo en tiempo real, gráficos históricos, alertas, automatizaciones y trazabilidad en una misma plataforma, desde su teléfono, tablet o PC. | §2 «Growcast conecta una operación física con su teléfono, tablet o PC», §3.3 (condiciones actuales, históricos, alertas), §6 «Todo desde su dispositivo». Funciones, no rubros: el texto de producto es agnóstico del rubro; no es sólo la sala ni un dispositivo (Joaquín 2026-09-16) |
| home.sw.chip.* | Monitoreo · Automatizaciones · Alarmas · Trazabilidad · Asistentes de IA | §4, wiki (beats de /software) |
| res.designers.body, res.tools.body | Arme su sala, silo o cámara en 3D… · Cada diseño es una zona, como una sala en la app… | herramienta propia (ver «Diseñadores 3D») |
| res.demos.body | Estamos preparando videos del equipo y de la plataforma. Mientras tanto, se la mostramos en una reunión. | estado real: no hay videos todavía |
| faq.* | Lo que nos preguntan. — Sobre el equipo Growcast +, sus módulos y la plataforma… | chrome; las respuestas son hw.faq.* (maqueta, avisada) y sw.faq.* (verificadas) |
| contact.how.1–5 | Relevar el proceso e identificar las variables críticas · Definir los puntos de medición y evaluar qué equipos pueden controlarse · Diseñar una solución modular · Implementar sensores, tableros y plataforma, y configurar alertas e históricos · Acompañar la lectura de datos y la mejora continua | §6 «Qué hace Growcast cuando aparece una oportunidad»: las ocho acciones, literales, plegadas en cinco etapas (Joaquín 2026-09-16: «collapse into 5 without losing content», en línea de tiempo) |
| blog (src/blog/posts.ts) | «Cinco etapas…» (§3 completo) · «Cinco frases que indican una oportunidad» (§1, §6) · «Aireación de silos con información» (§5.1) | cada párrafo es un recorte del manual; en/pt literales |

## Rubros en la landing

Solo tres (ver memoria del proyecto), en este orden: §5.1 → `silos`, §5.2 → `cultivo`, §5.5 → `maduracion`.

Navegación: INICIO · SILOS · CULTIVO/INDOOR · MADURACIÓN · CONTACTO. "CULTIVO/INDOOR" y el orden son pedido de Joaquín (2026-09-14).
§5.3 riego, §5.4 láctea y §5.6 laboratorios **no** van.

En la home (y en el índice `/solutions`), las tarjetas titulan cada rubro por su nombre directo
(`sol.*.name`: Acopios de granos y plantas · Cultivo bajo cubierta y salas · Quesos y chacinados),
con kicker «01 / SILOS» etc.; las frases «Cada silo, desde su propia mano»… quedan sólo como
título de la página del rubro (Joaquín, 2026-09-16: «use direct ones… marketing title is not a hook»).
En la home, cada rubro es una tarjeta con sólo el ambiente animado (el silo, la sala con sus
plantas, la cámara con su estantería): sin equipo, sin teléfono, sin cables (pedido de Joaquín
2026-09-16). El esquema de conexión completo vive en la página del rubro, fijo a la derecha mientras
el contenido corre a la izquierda (Joaquín: «i liked the sticky animation»). Las tarjetas de hardware
y software de la home conservan sus figuras animadas. Los «stats» con valores
ilustrativos (18.4 °C, 412 PPM…) se quitaron: no salían de ninguna fuente.

---

## Historia 3D (scroll)

| Clave | Texto | Fuente |
|---|---|---|
| hero.kicker | MONITOREO, CONTROL Y TRAZABILIDAD | §2 |
| hero.title | Su operación, en su mano. | §7 "disponible en su mano" |
| hero.body | Growcast conecta una operación física con su teléfono, tablet o PC. Mide, registra, analiza, alerta y puede actuar sobre la operación. | §2 (dos frases en negrita) |
| phase.1–6 | 01 / LA OPERACIÓN · 02 / MEDIMOS · 03 / CONECTAMOS · 04 / ANALIZAMOS · 05 / CONTROLAMOS Y REGISTRAMOS · 06 / GROWCAST | §3 (cinco etapas) |
| sensors.kicker | MEDIMOS | §3.1 |
| sensors.title | Sensores en los puntos críticos. | §2 "Instalamos sensores en puntos críticos" |
| sensors.body | Temperatura, humedad, CO₂, conductividad eléctrica, pH, presión, estado de equipos: cada rubro requiere medir variables distintas. | §3.1 |
| data.kicker | ANALIZAMOS | §3.3 |
| data.title | El dato se convierte en herramienta. | §3.3 última frase |
| data.body | Condiciones actuales, gráficos históricos, tendencias, indicadores, alertas y análisis de datos personalizado, desde un mismo lugar. | §3.3 lista, §3.2; "análisis de datos personalizado" es pedido de Joaquín (2026-09-14), apoyado en "análisis de información" de §2 |
| converge.kicker | CONTROLAMOS Y REGISTRAMOS | §3.4, §3.5 |
| converge.title | Todo converge en Growcast. | §3.2 "centralizar datos" — elegido por Joaquín, acompaña el morph del logo |
| converge.body | Cuando la instalación lo permite, Growcast acciona equipos de forma automática o remota. Todo queda registrado: mediciones, alertas, estados de equipos y eventos. | §3.4, §3.5 |
| finale.fine | GROWCAST © 2026 — MONITOREO, CONTROL Y TRAZABILIDAD | §2, §4.6 — elegido por Joaquín |

Chips flotantes: TEMPERATURA · HUMEDAD · CO₂ · CONDUCTIVIDAD · pH · PRESIÓN (§3.1). Valores ilustrativos.

## Soluciones — intro

| Clave | Texto | Fuente |
|---|---|---|
| solutions.title | Una misma base tecnológica, distintas operaciones. | §6 "adaptar una misma base tecnológica" |
| solutions.body | Las soluciones cambian según el rubro, pero la lógica es siempre la misma: medir una variable importante, registrar lo que ocurre, interpretar la información y, cuando es posible, controlar los equipos. | §4, §6 |
| Títulos de bloque | APLICACIONES · QUÉ MIDE · QUÉ CONTROLA · QUÉ PODEMOS RESOLVER · CÓMO ACTÚA GROWCAST | encabezados de §5 |
| Pasos | Medimos · Analizamos y alertamos · Controlamos y registramos | §3 |
| sol.contextTitle · sol.indicatorsTitle · sol.othersTitle | CONTEXTO · INDICADORES POSIBLES · OTRAS SOLUCIONES | encabezados de §5 |
| sol.*.name | Acopios de granos y plantas · Cultivo bajo cubierta y salas · Quesos y chacinados | títulos de §5.1, §5.2, §5.5 |
| sol.*.context.1–2 | los dos párrafos de «Contexto» de cada rubro, casi textuales | §5.1, §5.2, §5.5 |
| sol.*.solve.1–9 | «Situaciones que podemos resolver», la lista completa (silos 9, cultivo 9, maduración 8) | ídem |
| sol.*.app.* | «Aplicaciones», la lista completa; para silos, los rubros del título de §5.1 | ídem |
| sol.silos.ind.1–9 | «Indicadores posibles», la lista completa | §5.1 |
| var.liquidTemp · var.irrigation · var.perRoom | Temperatura de solución líquida · Variables asociadas al riego · Condiciones por sala o cámara | «Qué mide» de §5.2 y §5.5 |

### El informe de cada rubro (`sol.report.*`, `sol.*.report.*`)

Al final de cada página de rubro, antes de «Otras soluciones»: a la izquierda qué deja de
hacerse a mano (cualitativo, del manual); a la derecha el informe como lo muestra la app,
con las mismas piezas que el informe de lote de `/software` (`src/ui/report`): las cifras
grandes, la comparación contra el ciclo o campaña anterior y el historial. **Todos los
números del informe son valores ilustrativos** y la maqueta lo dice (`sol.report.mockNote`),
igual que en `/software` (`sw.mockNote`); nunca son una afirmación de ahorro de Growcast.
La comparación en sí es del manual: «comparar períodos» (§3.5, §4.4), «comparar silos»
(§5.1), «compara ambientes» (§5.2), «comparar ciclos de maduración o secado» (§5.5), y el
widget «Comparación de ciclos» del manual del producto (`/wiki/monitor/widgets`).
Pedido de Joaquín (2026-09-16): «mimic a 10% less this month in consumptions… explicitly».

| Clave | Texto | Fuente |
|---|---|---|
| sol.reportKicker | TRAZABILIDAD Y GESTIÓN | título de §4.6 |
| sol.report.savesTitle | QUÉ DEJA DE HACERSE A MANO | §4.3 "reducir la dependencia de intervenciones manuales" |
| sol.report.record · sol.report.compareTitle | Historial · Comparación | §4.4, §4.6; §3.5 "comparar períodos" |
| sol.report.statTasks · statAutos · statAlerts | TAREAS · AUTOMATIZACIONES · ALERTAS | §4.6 "tareas", §4.3, §4.2 (el manual dice *alertas*, no alarmas) |
| sol.report.now · prev · nowCampaign · prevCampaign | ESTE CICLO · CICLO ANTERIOR · ESTA CAMPAÑA · CAMPAÑA ANTERIOR | §5.5 "ciclos", §5.1 "campaña" |
| sol.report.vsPrev · vsPrevCampaign | −{n} % vs. ciclo / campaña anterior | comparación (ver arriba); el número es ilustrativo |
| sol.report.pdf · csv · note | Informe PDF · CSV · A NOMBRE DE QUIEN LO HIZO | `/wiki/traceability/informs`, `/wiki/monitor/activity` (como `sw.trace.*`) |
| sol.report.mockNote | MAQUETA · VALORES ILUSTRATIVOS | — |
| sol.*.report.frame.* · t.* · e.* · cmp.* | títulos, fechas, eventos y filas de comparación de la maqueta; sin nombres de personas (operario, turno de noche, administrador); tareas genéricas (revisión de aireadores, aplicación fitosanitaria, desinfección) | valores ilustrativos; vocabulario de §3.4, §4.2, §4.6 y de cada rubro |

## 02 — Producción bajo cubierta o salas (§5.2)

- **Kicker:** 02 / BAJO CUBIERTA Y SALAS
- **Título:** Cada sala, en una misma plataforma. — "desde una misma plataforma"
- **Lede:** Temperatura, humedad, CO₂, ventilación, riego, sustrato, agua y nutrición cambian permanentemente. Pequeños desvíos sostenidos en el tiempo pueden impactar en calidad, productividad, sanidad o eficiencia. — Contexto
- **Aplicaciones:** Frutas y verduras, hongos, hidroponía, flores ornamentales, viveros, fitomejoramiento, procesos biotecnológicos y salas con ambiente controlado.
- **Qué mide:** Temperatura · Humedad · CO₂ · VPD · Humedad de sustrato · Conductividad eléctrica · pH · Estado de equipos
- **Qué controla:** Ventilación y extracción · Calefacción y refrigeración · Riego, nutrición y nebulización · Inyección de CO₂ y otros periféricos eléctricos, según instalación
- **Qué podemos resolver:** Medición manual de condiciones ambientales · Falta de alertas cuando una variable sale de rango · Falta de registros históricos por ciclo, sala o lote · Dificultad para sostener criterios de manejo cuando cambia el equipo de trabajo
- **Cómo actúa:**
  1. Instalamos sensores en cada sala, invernadero o sector, en los puntos relevantes de su proceso. (§3.1)
  2. Visualice cada espacio desde una misma plataforma: detecte desvíos en tiempo real, reciba alertas y compare ambientes.
  3. Growcast confecciona registros históricos por ciclo, sala o lote y, cuando la instalación lo permite, automatiza tareas repetitivas.
- **Esquema:** Sensores por sala → tablero Growcast → riego y ventilación
- **Informe (sol.cultivo.report.\*):**
  - Título: Cada sala, con su historial. — "Falta de registros históricos por ciclo, sala o lote"
  - Lede: Growcast confecciona registros históricos por ciclo, sala o lote: mediciones, alertas, equipos accionados y tareas, a nombre de quien las hizo. — "Cómo actúa", §4.6
  - Qué deja de hacerse a mano: Encendido y apagado repetitivo de ventilación, extracción, riego y otros equipos (§5.2 "Tareas repetitivas de encendido y apagado", «Qué controla») · Activar la ventilación o la extracción cuando sube la temperatura de la sala (§3.4) · Iniciar el riego cuando las condiciones del suelo indican necesidad de agua (§3.4) · Recorridas innecesarias para saber qué ocurre en cada espacio (§5.2 "reducir recorridas innecesarias", "Poca visibilidad remota")
  - Cifras: TAREAS · AUTOMATIZACIONES · ALERTAS · RIEGOS (§5.2 «Qué controla»: Riego; no §5.3) — valores ilustrativos
  - Comparación: Horas de ventilación y extracción · Encendidos manuales · Alertas fuera de rango — §5.2 «Qué controla», "Tareas repetitivas de encendido y apagado", "Falta de alertas cuando una variable sale de rango"; `/wiki/traceability/analytics` (salidas como % de tiempo activas)

## 01 — Acopios de granos y plantas (§5.1)

- **Kicker:** 01 / ACOPIOS DE GRANOS
- **Título:** Cada silo, desde su propia mano. — Contexto
- **Lede:** La temperatura, la humedad, el CO₂, las condiciones exteriores y el uso de la aireación influyen directamente en la calidad del producto almacenado y en el consumo energético. — Contexto
- **Aplicaciones:** Acopios de granos, fábricas de alimentos balanceados, semilleros, molinos harineros, acondicionadoras y malterías. — título §5.1
- **Qué mide:** Temperatura interior · Humedad relativa interior · CO₂ · Temperatura exterior · Humedad relativa exterior · Estado de aireadores · Horas de funcionamiento
- **Qué controla:** Aireadores · Extractores · Accionamiento remoto o automático, según la estrategia operativa definida · Registro de cuándo, cuánto y bajo qué condiciones se usó la aireación
- **Qué podemos resolver:** Falta de monitoreo continuo dentro de los silos · Aireación operada manualmente o sin registros · Consumo energético innecesario por falta de información · Detección tardía de condiciones críticas o extremas
- **Cómo actúa:**
  1. Instalamos sensores en cada silo: temperatura, humedad relativa y CO₂ interiores, junto con las condiciones exteriores.
  2. Growcast centraliza la información de cada silo: condiciones actuales, históricos, alertas y comparación entre silos.
  3. Cuando el sistema se integra a la aireación, los aireadores pueden accionarse de forma remota o automática según la estrategia operativa definida, y queda registrado cuándo, cuánto y bajo qué condiciones se usaron.
- **Esquema:** Sensores en el silo → tablero Growcast → aireadores
- **Informe (sol.silos.report.\*):**
  - Título: Cada campaña, con su historial. — "Falta de historial por silo, lote o campaña"
  - Lede: Growcast registra cuándo, cuánto y bajo qué condiciones se usó la aireación, las alertas y las tareas de cada silo, y arma el historial por silo, lote o campaña. — "Cómo actúa", §4.6
  - Qué deja de hacerse a mano: Encender los aireadores a ojo: se encienden cuando las condiciones interiores y exteriores son adecuadas (§3.4) · Recorridas y controles manuales para saber qué pasa dentro de cada silo ("Dependencia de recorridas permanentes o controles manuales") · Anotar a mano cuándo se aireó y bajo qué condiciones ("Aireación operada manualmente o sin registros", "registrar cuándo, cuánto y bajo qué condiciones") · Encendidos en exceso o en momentos poco convenientes, con su consumo energético ("Encendido de aireadores en exceso…", "Consumo energético innecesario…")
  - Cifras: TAREAS · AUTOMATIZACIONES · ALERTAS · HORAS DE AIREACIÓN ("Horas efectivas de aireación") — valores ilustrativos
  - Comparación (vs. campaña anterior): Horas de aireación · Encendidos manuales · Alertas de temperatura — "Uso y eficiencia de aireación", "Aireación operada manualmente", "comparar silos", §4.2

## 03 — Quesos y chacinados (§5.5)

- **Kicker:** 03 / QUESOS Y CHACINADOS
- **Título:** Cada ciclo, registrado. — "registrar la evolución de las condiciones durante cada ciclo"
- **Lede:** En quesos, chacinados y otros alimentos madurados, las condiciones acumuladas durante el proceso pueden ser tan importantes como la receta o la materia prima. — Contexto
- **Aplicaciones:** Salas de maduración de quesos, secaderos de chacinados, cámaras de maduración y de conservación, y depósitos con condiciones ambientales críticas.
- **Qué mide:** Temperatura · Humedad · CO₂ (si aplica) · Estado de equipos · Horas de funcionamiento
- **Qué controla:** Ventilación y extracción · Calefacción y refrigeración · Humidificación y deshumidificación · Otros equipos de manejo ambiental, según instalación
- **Qué podemos resolver:** Control manual de salas · Falta de alertas ante desvíos · Variabilidad entre lotes · Falta de evidencia para analizar qué ocurrió durante un proceso
- **Cómo actúa:**
  1. Instalamos sensores en cada sala, cámara o secadero.
  2. Visualice las condiciones en tiempo real, reciba alertas ante desvíos y compare ciclos de maduración o secado.
  3. Registramos la evolución de las condiciones de cada lote y, cuando la instalación lo permite, nos integramos con los equipos de control ambiental.
- **Esquema:** Sensores por cámara → tablero Growcast → refrigeración y humidificación
- **Informe (sol.maduracion.report.\*):**
  - Título: Cada lote, con su evidencia. — "Falta de evidencia para analizar qué ocurrió durante un proceso", "documentar el proceso"
  - Lede: Growcast registra la evolución de las condiciones de cada lote, las alertas y los equipos que actuaron, para documentar el proceso y comparar ciclos de maduración o secado. — "Cómo actúa"
  - Qué deja de hacerse a mano: El control manual de la sala, turno a turno ("Control manual de salas") · Avisar y anotar el evento cuando la cámara se aleja del rango esperado (§3.4) · Accionar refrigeración, humidificación y deshumidificación, cuando la instalación lo permite («Qué controla», "cuando la instalación lo permite") · Depender de la experiencia de una sola persona para saber qué pasó ("Dependencia de la experiencia de una persona", "Falta de evidencia…")
  - Cifras: TAREAS · AUTOMATIZACIONES · ALERTAS · HORAS DE EQUIPOS ("Horas de funcionamiento") — valores ilustrativos
  - Comparación (vs. ciclo anterior): Horas de refrigeración · Horas de deshumidificación · Alertas de humedad — «Qué controla», "Horas de funcionamiento", "comparar ciclos de maduración o secado", "Problemas asociados a humedad…"

## Diseñadores 3D

Enlace en cada rubro a su diseñador. Es una herramienta propia de Growcast, no una
afirmación del manual; sus catálogos sí siguen el manual: silos §5.1 (aireadores y
extractores; T°/HR interior, CO₂, T°/HR exterior) y maduración §5.5 (frío, calefacción,
humidificación, deshumidificación, ventilación, extracción; T°/HR y CO₂). Cada diseño es
una zona, como una sala en la app: una sala de cultivo, un silo (o celda) o una cámara.

| Clave | Texto | Destino |
|---|---|---|
| sol.cultivo.designCta | Diseñe su sala | /designer |
| sol.silos.designCta | Diseñe su silo | /designer/silos |
| sol.maduracion.designCta | Diseñe su cámara | /designer/curing |
| sol.designNote | ÁRMELA EN 3D Y PIDA SU COTIZACIÓN · GRATIS, SIN REGISTRO | sala, cámara |
| sol.silos.designNote | ÁRMELO EN 3D Y PIDA SU COTIZACIÓN · GRATIS, SIN REGISTRO | silo |

## Contacto

| Clave | Texto | Fuente |
|---|---|---|
| contact.title | Hablemos de su operación. | — |
| contact.body | ¿Existe algún proceso importante que hoy se resuelve "a ojo", sin datos? Cada implementación comienza entendiendo la operación. | §6 |
| contact.location | ROSARIO, SANTA FE, ARGENTINA — seguido de WhatsApp (ícono + número, enlace wa.me) y ventas@growcast.io (mailto) | datos de contacto reales |
| dialog.sub | Le respondemos por WhatsApp. Déjenos su nombre y un mensaje y abrimos la conversación. | canal de contacto real (wa.me) |

## Hardware (`/hardware`)

La página del equipo Growcast +. Los nombres de producto salen de lo impreso en el equipo
(SALIDA 1–3, SENSORES, DISPOSITIVOS, ETHERNET) y de los archivos del cliente
(`SENSOR THC` = temperatura, humedad, CO₂). Todo lo demás es el manual. **No hay ficha
técnica ni FAQ**: el manual no da valores (relés, bus, IP, memoria, conectividad, OTA),
así que la ficha y el FAQ llevan el aviso «valores / respuestas de maqueta — a confirmar»
hasta que ingeniería los confirme. Lo que sí es del equipo real: entrada IEC 220 V, tres
tomacorrientes con «MÁX 10A», puertos SENSORES · DISPOSITIVOS · ETHERNET, antena, LEDs,
soportes de pared, «Industria Argentina».

| Clave | Texto | Fuente |
|---|---|---|
| hw.lede | Sensores, equipos electrónicos de control y conectividad: la parte física de la plataforma Growcast. Mide en el lugar, envía la información a la nube y, cuando la instalación lo permite, acciona equipos. | §2, §3.2, §3.4 |
| hw.chip.* | 3 salidas · Sensores · Dispositivos · Ethernet | etiquetas del equipo |
| hw.step.1 | Medimos — Sensores en los puntos relevantes de la operación: temperatura, humedad, CO₂, humedad del suelo, conductividad, pH, presión, estado de equipos. | §3.1 |
| hw.step.2 | Conectamos — Los sensores y equipos se conectan al sistema Growcast. La información se recopila y se envía continuamente a la plataforma. | §3.2 |
| hw.step.3 | Controlamos — Tres salidas para equipos eléctricos. Cuando la instalación lo permite, Growcast los acciona automáticamente o de forma remota desde su dispositivo. | §2 "controlar equipos eléctricos", §3.4, equipo (3 salidas) |
| hw.step.4 | Registramos — Todo lo que ocurre queda registrado: mediciones, alertas, estados de equipos y eventos históricos, para comparar períodos y construir trazabilidad operativa. | §3.5 |
| hw.cap.title | Lo que se repite en todas las aplicaciones. | §4 |
| hw.cap.1–6 | Monitoreo en tiempo real · Alertas tempranas · Automatización · Información histórica · Indicadores · Trazabilidad y gestión, cada uno con una frase de su apartado | §4.1–§4.6 |
| hw.sensor.title | Sensor de temperatura, humedad y CO₂ | §3.1 + archivo `SENSOR THC` |
| hw.sensor.1 | Temperatura, humedad y CO₂ en un solo sensor, instalado en los puntos relevantes de la operación. | §3.1 |
| hw.sensor.2 | La información se recopila y se envía continuamente a la plataforma Growcast, desde un mismo lugar y en un dispositivo. | §3.2 |
| hw.sensor.3 | El sistema alerta cuando una variable alcanza una condición definida o cuando se detecta un desvío relevante. | §4.2 |
| hw.sensor.chip.* | Condiciones actuales · Gráficos históricos · Tendencias · Alertas tempranas · Desvíos relevantes · Comparar sectores | §3.3, §4.2 |
| hw.eco.title | Un equipo, sus sensores y sus salidas. | §3.2 |
| hw.eco.1–3 | Growcast + · Tres salidas · Temperatura, humedad y CO₂ | §2, §3.4, §3.1 |
| (soluciones) | reutiliza solutions.title/body y los kicker/title/lede de silos, cultivo y maduración | ya mapeados |

## Software (`/software`)

La página de la plataforma. Además del manual del cliente, la fuente es el **manual de usuario del
producto** (la wiki de Growcast, leída por su MCP con `get_doc`): cada página se cita como
`/wiki/...`. Los números de las maquetas (24,6 °C, códigos de lote, fechas) son ilustrativos y la
página lo dice (`sw.mockNote`). **Sin nombres de personas**: operario, turno de noche, administrador.

Lo que la maqueta de diseño decía y **no** va, porque ninguna fuente lo sostiene: alertas por
WhatsApp, escalamiento «al siguiente responsable», «lecturas cada 30 s», «histórico sin recorte»,
«64 reglas», «histéresis por nodo», «prioridad entre equipos», «simulación sobre el histórico»,
«usuarios ilimitados», «registro inmutable», «14 herramientas expuestas», «copia local de 30 días».

| Clave | Texto | Fuente |
|---|---|---|
| sw.hero.title | La sala, en una pantalla. | §3.2 "desde un mismo lugar y en un dispositivo" |
| sw.hero.lede | Condiciones actuales, gráficos históricos, alertas, automatizaciones y la trazabilidad de cada lote, desde un mismo lugar y en un dispositivo. Una plataforma para salas, silos, tanques y establecimientos. | §3.2, §3.3, §4.6 |
| sw.beat.1 | Monitoreo — Cada variable, cada salida y cada sala en una misma vista: condiciones actuales, comparación entre sectores y gráficos históricos. | §3.3, `/wiki/monitor/dashboards` |
| sw.beat.2 | Automatizaciones — Condiciones combinadas, rangos horarios y acciones sobre las salidas, con plantillas o pieza por pieza. La lógica corre en el equipo. | §4.3, `/wiki/control/advanced-automations` ("la lógica corre en el dispositivo") |
| sw.beat.3 | Alarmas — Umbrales por variable y por sala. Cuando una alarma se dispara queda registrada y avisa por push, Telegram o mail, hasta que alguien la reconoce. | `/wiki/monitor/alarms`, `/wiki/notifications` |
| sw.beat.5 | Trazabilidad — Cada medición, alarma, automatización y tarea queda en el historial del lote, a nombre de quien la hizo. | §3.5 "Todo queda registrado", `/wiki/monitor/activity` |
| sw.beat.4 | Agentes — Por MCP, un asistente de IA lee sus salas, variables, lotes y eventos, responde con datos reales y registra el trabajo del día. | `/wiki/management/mcp` |
| sw.card.* | Tarjetas conceptuales de la escena, una sola noche contada seis veces: la ventana de la app con sus últimos eventos, la analítica (HR, temperatura y el deshumidificador que la regla enciende), la alarma (PUSH · TELEGRAM · MAIL), la regla como cadena de nodos (condición → retardo → Y con rango horario → salida), el historial del lote y la pregunta al asistente. Valores ilustrativos. | `/wiki/notifications` (canales), `/wiki/control/advanced-automations` (condición, retardo, grupo, rango horario; "la salida se apaga al instante"), `/wiki/traceability/analytics`, `/wiki/monitor/activity` |
| sw.mod.1 | Monitoreo en tiempo real — sin depender de recorridas. Chips: TEMP · HR · CO₂ · SUSTRATO · VPD | §4.1, §3.1 |
| sw.mod.2 | Automatizaciones — mediciones, horarios e intervalos, combinados entre sí. Plantillas o lógica avanzada por nodos. | §4.3, `/wiki/control/automations`, `/wiki/control/advanced-automations` |
| sw.mod.3 | Trazabilidad — cada lote con su ambiente, sus tareas y quién las hizo. Informe por sala, lote, ciclo o ejemplar. | §4.6, `/wiki/traceability/informs`, `/wiki/monitor/activity` |
| sw.mod.4 | Paneles a medida — varios paneles por organización, widgets por pregunta. | `/wiki/monitor/dashboards` |
| sw.mod.5 | Planificación — lotes activos con su día de producción, calendario de tareas por sala y tareas por estado. | `/wiki/management/lots`, `/wiki/monitor/widgets` |
| sw.mod.6 | Analítica — varias variables sobre un mismo eje de tiempo, capas de eventos y exportación a CSV. | `/wiki/traceability/analytics` |
| sw.mod.7 | Alarmas — umbral, estado esperado y reconocimiento. Aviso por push, Telegram o mail. | `/wiki/monitor/alarms`, `/wiki/notifications` |
| sw.mod.8 | MCP · asistentes de IA — consulta, registra y pide confirmación antes de tocar el hardware. Chips: CLAUDE · CHATGPT · GEMINI | `/wiki/management/mcp` |
| sw.panels.* | Cada pregunta, su panel — widgets de calendario, insumos, estado de hardware, dinámicas, comparación de ciclos y alarmas; se acomodan en la grilla, se guardan como panel, quedan para toda la organización. | `/wiki/monitor/dashboards`, `/wiki/monitor/widgets` |
| sw.w.* | Nombres de widgets tal como los lista el manual del producto (Calendario, Insumos, Activaciones, Hardware, Dinámicas, Comparación de ciclos, Gantt de ciclos, Alarmas); valores ilustrativos | `/wiki/monitor/widgets` |
| sw.plan.* | El equipo sabe qué toca hoy — lotes con día de producción, calendario, tareas; cada persona con su rol (Operario, Cultivador, Administrador) | `/wiki/management/lots`, `/wiki/traceability/lot-history`, `/wiki/management/team` |
| (etapas, salas, tareas) | Maduración · Curado · Secado · Almacenaje; Sala 2, Cámara 1; Limpieza, Aplicación fitosanitaria, Medición manual — genéricos a todos los rubros, nunca los de un cultivo | §5 (rubros) |
| sw.ana.* | Todas las series, un mismo eje de tiempo — capas de eventos (desconexiones, cambios manuales, cambios por automatización, alarmas, tareas); salidas como % de tiempo activas; mín / prom / máx; Exportar CSV | `/wiki/traceability/analytics` |
| sw.rules.* | Lógica, no casillas — condiciones, rangos horarios, retardos (5 s – 6 h), osciladores, grupos Y / O; Agente · Editor · Simulador; memoria del equipo | `/wiki/control/advanced-automations`, `/wiki/simulator` |
| sw.trace.* | Cada lote, con toda su historia — genealogía (clonar) y variedad, salas con sus variables, tareas con sus demoras, insumos (fitosanitario, desinfectante — nunca agua ni nutrientes, que suenan a cultivo), alarmas reconocidas; encabezado del informe (tareas / total, insumos, alarmas, duración); consumo por semana; informe PDF; CSV; "a nombre de quien lo hizo" | `/wiki/traceability/informs` (encabezado y línea de tiempo), `/wiki/traceability/genealogy`, `/wiki/management/lots`, `/wiki/traceability/analytics`, `/wiki/monitor/activity` |
| sw.gen.* | Tarjetas del árbol: variedad, cantidad, creado, rendimiento, calidad, archivado / activo; arista «Clonar» | `/wiki/traceability/genealogy`, `/wiki/management/lots` |
| sw.mcp.* | Sus datos, como herramientas — lee salas, variables, lotes, ciclos, tareas y paneles; Claude, ChatGPT, Gemini; rol de su cuenta; confirmación antes de actuar sobre el hardware. Conversación marcada como ilustrativa. | `/wiki/management/mcp` |
| sw.faq.1 | La plataforma trabaja con los equipos Growcast… | §2 |
| sw.faq.2 | Las automatizaciones corren en el propio equipo… estado de seguridad | `/wiki/control/advanced-automations` |
| sw.faq.3 | Roles: Operario, Cultivador, Administrador; invitación | `/wiki/management/team` |
| sw.faq.4 | Push, Telegram o mail; cada usuario elige; queda en Actividad | `/wiki/notifications`, `/wiki/monitor/alarms` |
| sw.faq.5 | Paneles propios, de la organización | `/wiki/monitor/dashboards` |
| sw.faq.6 | Qué es MCP | `/wiki/management/mcp` |
| sw.faq.7 | Qué puede hacer el asistente; confirmación; no elimina ni administra usuarios | `/wiki/management/mcp` |
| sw.faq.8 | CSV desde Analítica; informes PDF, enlace, correo | `/wiki/traceability/analytics`, `/wiki/traceability/informs` |
| sw.faq.9 | Suscripción; plan PRO; historial según plan | `/wiki/control/advanced-automations`, `/wiki/traceability/analytics` |
| sw.faq.10 | En la nube de Growcast | §2 "datos en la nube" |
| (contacto) | reutiliza contact.* y finale.fine | ya mapeados |
