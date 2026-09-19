import type { Locale } from '../i18n/I18nProvider'
import { blogPostPath, SOFTWARE_PATH } from '../lib/route'
import type { WidgetId } from '../software/mocks/widgets'
import type { TreeNode } from '../ui/automation/tree'

/**
 * The blog: notes on how the platform is built and used, written from
 * the product wiki and the app itself — the hardware and its three layers,
 * the advanced automation builder with crop steering read as a tree, the
 * panels a team builds from three perspectives, and alarms, events and who
 * gets notified of what. The copy is agnostic to
 * the rubro (ambientes, sectores, lotes, ciclos); crop steering is the one
 * named industry case. Spanish is the source; en and pt are literal.
 * Figures are data here: trees (the automation editor's canvas, from
 * ui/automation), charts, tables and steps are drawn by figures.tsx, boards by Board.tsx from the software page's widgets.
 */

/** A panel: its name, its range, the Editar button's label and the widgets it carries, in grid order. */
export type Board = { name: string; range: string; edit: string; widgets: { id: WidgetId; span?: 2 | 3 }[] }

/** The Temporizador cíclico template form, its labels in the note's language and the example it shows. */
export type CycleTemplate = {
  labels: {
    title: string
    back: string
    on: string
    off: string
    units: { h: string; m: string; s: string }
    repetition: string
    start: string
    count: string
    allDay: string
    days: string
    dayLetters: string[]
    dayNames: string[]
    condition: string
    conditional: string
    conditionalHelp: string
    variable: string
    operator: string
    above: string
    below: string
    reference: string
  }
  values: {
    on: { h: string; m: string; s: string }
    off: { h: string; m: string; s: string }
    start: string
    count: string
    allDay: boolean
    days: boolean[]
    conditional: boolean
    variable: string[]
    op: 'above' | 'below'
    reference: string
  }
}

export type ChartKind = 'hysteresis' | 'cropsteer' | 'night' | 'overrange' | 'blink'

export type FigureNames = { illustrative: string }

export type Block =
  | { h: string }
  | { p: string }
  | { ul: string[] }
  | { quote: string }
  | { cta: { to: string; label: string } }
  | { tree: TreeNode; caption: string }
  | { template: CycleTemplate; caption: string }
  | { board: Board; caption: string }
  | { chart: ChartKind; labels: string[]; caption: string }
  | { table: { head: string[]; rows: string[][] } }
  | { steps: { k: string; title?: string; text: string }[] }

/** How much a note asks of its reader: básico needs nothing, avanzado assumes the automation pieces. */
export type Level = 'basic' | 'intermediate' | 'advanced'
export const LEVELS: Level[] = ['basic', 'intermediate', 'advanced']

export type Post = {
  slug: string
  level: Level
  /** the note to read first, shown at the top of an advanced one */
  before?: string
  /** ISO date */
  date: string
  minutes: number
  title: string
  lede: string
  body: Block[]
}

const SLUG = {
  hardware: 'own-hardware-data-and-action',
  automations: 'advanced-automations-crop-steering',
  panels: 'panels-three-perspectives',
  alarms: 'alarms-ranges-thresholds-notifications',
} as const

const FIRMWARE = ['2.4.1', '2.4.2', '2.5.1', '2.5.2', '2.5.4']

/** The three boards of the panels note, the same widgets in every language. */
const BOARD_NOW: Board['widgets'] = [
  { id: 'hardware' },
  { id: 'analogTemp' },
  { id: 'analogHum' },
  { id: 'alarmsQuiet' },
  { id: 'dynamics', span: 2 },
  { id: 'digitalVent' },
  { id: 'digitalPump' },
]
const BOARD_HOWMUCH: Board['widgets'] = [
  { id: 'digitalClim' },
  { id: 'digitalVent' },
  { id: 'digitalPump' },
  { id: 'digitalDehum' },
  { id: 'suppliesTable', span: 2 },
  { id: 'dynamics', span: 2 },
]
const BOARD_CYCLES: Board['widgets'] = [
  { id: 'gantt', span: 2 },
  { id: 'cycles' },
  { id: 'cycleMonitor1' },
  { id: 'tasks' },
  { id: 'cycleMonitor2' },
  { id: 'calendar', span: 2 },
]

/** The board of the alarms note: whatever the panel asks, the alarms and the hardware sit on top. */
const BOARD_WATCH: Board['widgets'] = [
  { id: 'alarms' },
  { id: 'hardware' },
  { id: 'analogHum' },
  { id: 'analogTemp' },
  { id: 'dynamics', span: 2 },
  { id: 'digitalVent' },
  { id: 'digitalDehum' },
]

// ── the Temporizador cíclico example, from the template catalogue: air injection 30 min on and 10 off, from 08:00, 15 times a day ──
const CYCLE_VALUES: CycleTemplate['values'] = {
  on: { h: '0', m: '30', s: '0' },
  off: { h: '0', m: '10', s: '0' },
  start: '08:00',
  count: '15',
  allDay: false,
  days: [true, true, true, true, true, true, true],
  conditional: true,
  variable: ['Growcast +', 'Sensor THC', 'CO2'],
  op: 'above',
  reference: '1000',
}

const CYCLE_ES: CycleTemplate = {
  labels: {
    title: 'Temporizador cíclico',
    back: 'Volver',
    on: 'Duración encendido',
    off: 'Duración apagado',
    units: { h: 'Horas', m: 'Minutos', s: 'Segundos' },
    repetition: 'Repetición',
    start: 'Hora de inicio',
    count: 'Cantidad de repeticiones',
    allDay: 'Todo el día',
    days: 'Días de la semana',
    dayLetters: ['D', 'L', 'M', 'X', 'J', 'V', 'S'],
    dayNames: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
    condition: 'Condición',
    conditional: 'Condicionar por variable',
    conditionalHelp: 'La automatización solo se ejecutará si se cumple la condición especificada',
    variable: 'Variable',
    operator: 'Operador',
    above: 'Mayor a',
    below: 'Menor a',
    reference: 'Referencia',
  },
  values: CYCLE_VALUES,
}

const CYCLE_EN: CycleTemplate = {
  labels: {
    title: 'Cyclic timer',
    back: 'Back',
    on: 'On duration',
    off: 'Off duration',
    units: { h: 'Hours', m: 'Minutes', s: 'Seconds' },
    repetition: 'Repetition',
    start: 'Start time',
    count: 'Number of repetitions',
    allDay: 'All day',
    days: 'Days of the week',
    dayLetters: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
    dayNames: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    condition: 'Condition',
    conditional: 'Condition on a variable',
    conditionalHelp: 'The automation will only run if the specified condition is met',
    variable: 'Variable',
    operator: 'Operator',
    above: 'Greater than',
    below: 'Less than',
    reference: 'Reference',
  },
  values: CYCLE_VALUES,
}

const CYCLE_PT: CycleTemplate = {
  labels: {
    title: 'Temporizador cíclico',
    back: 'Voltar',
    on: 'Duração ligado',
    off: 'Duração desligado',
    units: { h: 'Horas', m: 'Minutos', s: 'Segundos' },
    repetition: 'Repetição',
    start: 'Hora de início',
    count: 'Quantidade de repetições',
    allDay: 'O dia todo',
    days: 'Dias da semana',
    dayLetters: ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'],
    dayNames: ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'],
    condition: 'Condição',
    conditional: 'Condicionar por variável',
    conditionalHelp: 'A automação só será executada se a condição especificada for cumprida',
    variable: 'Variável',
    operator: 'Operador',
    above: 'Maior que',
    below: 'Menor que',
    reference: 'Referência',
  },
  values: CYCLE_VALUES,
}

// ── the memory that remembers the substrate reached its target today; used twice in the crop steering tree ──
const reachedToday = (label: string, set: string, reset: string, resetState: string): TreeNode => ({
  kind: 'mem',
  label,
  children: [
    { kind: 'cond', label: set },
    { kind: 'cond', label: reset, op: resetState },
  ],
})

// ═══════════════════════════════════════════════════════════════ ES ═══

const NAMES_ES: FigureNames = {
  illustrative: 'Valores ilustrativos.',
}

const ES: Post[] = [
  {
    slug: SLUG.hardware,
    level: 'basic',
    date: '2026-09-14',
    minutes: 7,
    title: 'Medir con hardware propio, actuar con piezas simples, conversar con el resto',
    lede: 'Por qué el control confiable de un proceso empieza en el sensor, pasa por reglas que corren en el equipo y termina en una capa a la que se le habla.',
    body: [
      {
        p: 'Una operación produce datos todo el día: temperatura, humedad, CO₂, humedad del producto o del sustrato, el estado de cada equipo. La pregunta no es si esos datos existen, sino si se puede confiar en ellos lo suficiente como para dejar que una regla actúe sola a las tres de la mañana. Una planilla y un enchufe inteligente no llegan a eso. Un termómetro que redondea, tampoco.',
      },
      {
        p: 'Growcast se construyó sobre tres capas, y cada una vale lo que vale la de abajo. Hardware propio que mide bien. Reglas simples que actúan sobre lo medido, dentro del mismo equipo. Y una capa de abstracción arriba, que se programa o se le habla, y que es confiable justamente porque las dos de abajo son aburridas y deterministas.',
      },
      {
        steps: [
          { k: '01', title: 'El dato', text: 'Sensores propios y sondas de referencia de cada industria, leídos por un dispositivo que registra solo. Sin suavizar, sin carga manual.' },
          { k: '02', title: 'La acción', text: 'Reglas y alarmas que corren en el equipo, cada una con su estado de seguridad. Siguen funcionando sin internet.' },
          { k: '03', title: 'La abstracción', text: 'Plantillas, editor, agente en lenguaje natural, simulador y un servidor MCP para el asistente que se prefiera.' },
        ],
      },
      { h: 'Capa 1: medir bien, o nada de lo demás sirve' },
      {
        p: 'Cada lectura es el último valor real, sin suavizar. La temperatura es 28, no «alrededor de 28». Ese es el punto de partida, y sólo se sostiene si el hardware es propio y se sabe exactamente qué mide, con qué sensor y con qué error.',
      },
      {
        p: 'Un dispositivo Growcast —Growcast, Growcast + o Growcast Industria— lee módulos sensores y comanda módulos de control. Un módulo sensor suele reportar varias variables a la vez —temperatura, humedad, CO₂, presión, humedad de sustrato, pH y conductividad eléctrica, según el módulo—; los de control exponen salidas: ventilación, bombas, extracción, climatización, lo que se conecte. Cada módulo se diseña y se fabrica con el elemento sensor elegido por su precisión y su estabilidad en el tiempo, no por su costo. Un sensor que deriva medio grado por temporada convierte cada umbral en una adivinanza.',
      },
      {
        p: 'Y donde una industria ya tiene un sensor de referencia, no lo reinventamos: lo integramos. El caso más claro es el cultivo de precisión, donde el riego se decide por lo que pasa en el sustrato. Para eso Growcast lee la sonda TEROS 12 de METER Group, que mide contenido volumétrico de agua, conductividad eléctrica y temperatura en el mismo cuerpo: la sonda que los laboratorios y esa industria ya probaron, y contra la que se compara todo lo demás. Cuando una regla decide regar porque el sustrato bajó del 45 %, ese 45 % viene de un instrumento en el que la industria ya confía. La misma lógica vale para cualquier rubro: si existe el instrumento de referencia, la plataforma lo lee como una variable más.',
      },
      {
        ul: [
          'Precisión y estabilidad del elemento sensor antes que costo: la regla que corre a las tres de la mañana vale lo que vale la lectura.',
          'Sondas de referencia donde existen, integradas como cualquier otra variable.',
          'Un módulo reporta cada una de sus variables con su unidad, su rango y su tipo. Un módulo nuevo se ve, se grafica, se alarma y se automatiza el mismo día que se conecta.',
        ],
      },
      {
        p: 'Todo lo que entra o sale del equipo se representa igual: como una variable con unidad, rango y tipo, analógica o digital. Esa abstracción única es lo que permite que una sonda y una bomba se traten con las mismas herramientas, sin una pantalla a medida.',
      },
      {
        p: 'El registro es automático. Las últimas 24 horas quedan con un dato por minuto; el historial más viejo se guarda como promedios de 15 minutos. No hay carga manual y no hay un «me parece que ayer estaba en 65».',
      },
      {
        p: 'Dos detalles de infraestructura. Cada dispositivo tiene su propio certificado y una política que limita a qué canales puede publicar: el equipo de una organización no puede ver ni escribir el de otra, y eso se aplica en la capa de transporte, no sólo en la aplicación. Y cada salida digital puede llevar una característica operativa —potencia nominal, caudal, dosis— con la que el sistema aproxima consumo sin medidor: el tiempo encendido por la característica da kWh o litros.',
      },
      { h: 'Capa 2: reglas que corren en el equipo' },
      {
        p: 'Actuar es comunicarse, no apretar un botón. Cuando se da una orden desde la app no se está tocando la salida: se le está hablando al dispositivo. La orden viaja, el dispositivo la ejecuta y recién ahí la confirma. En Actividad se ve cada acción con su estado, y se sabe si realmente llegó.',
      },
      {
        p: 'Las reglas siguen la misma lógica, con una diferencia: viven en el hardware. Una automatización se arma en la nube, se compila a un formato compacto y se envía al dispositivo, que la evalúa en su propio ciclo de control. Si se cae internet, la regla sigue corriendo. Cuando vuelve la conexión, se sincronizan los estados y los eventos. La nube sirve para enviar reglas nuevas y mostrar lo que pasa, no para decidir en cada segundo.',
      },
      {
        p: 'Las alarmas funcionan igual: se evalúan en el equipo, disparan un evento cuando una variable sale de su umbral o de su rango, y ese evento llega por push, Telegram o correo. Suena una vez, con claridad, y queda pendiente hasta que alguien la reconoce. El estado normal es silencio.',
      },
      { p: 'Para armar una regla no hace falta empezar de cero. Los casos conocidos ya están resueltos como plantillas: se elige la salida, se completa un formulario y se guarda. El catálogo trae nueve:' },
      {
        ul: [
          'Por variable: enciende una salida según el valor de otra variable, mayor o menor a una referencia.',
          'Encendido programado: enciende y apaga dentro de un rango horario.',
          'Intervalos múltiples: hasta 8 horarios en el día, cada uno con su duración, en los días que se elijan.',
          'Temporizador cíclico: tanto tiempo encendido y tanto apagado, repetido a lo largo del día.',
          'Multi-rango: la misma variable con otra referencia según el horario, hasta 6 rangos.',
          'Por pulsos: encendidos y apagados cortos, repetidos.',
          'Super ciclo: ciclos de encendido y apagado que duran más de 24 horas.',
          'Riego: pulsos en dos fases, desde un horario o junto con la luz.',
          'Riego con sensor: pulsos guiados por la humedad del sustrato.',
        ],
      },
      { p: 'Así se ve una, el temporizador cíclico: cuánto tiempo encendido y cuánto apagado, desde qué hora y cuántas veces por día, en qué días, y si además tiene que cumplirse una condición sobre una variable.' },
      {
        template: CYCLE_ES,
        caption: 'El temporizador cíclico del catálogo: 30 minutos encendido y 10 apagado desde las 08:00, 15 veces por día, sólo si el CO₂ supera la referencia. Valores ilustrativos.',
      },
      {
        p: 'Las reglas que dependen de un sensor declaran además un estado seguro: en qué queda la salida si ese sensor deja de reportar. Es la decisión más importante de una regla, porque es la que corre justo cuando algo falló.',
      },
      {
        p: 'El control manual convive con las reglas: si se comanda una salida a mano, la automatización vuelve a tomar el control la próxima vez que se cumpla su condición. Para bloquearla, se pausa desde su ficha.',
      },
      { h: 'Capa 3: la capa que se programa o se le habla' },
      { p: 'Sobre esas dos capas se apoya todo lo demás, y por eso todo lo demás puede permitirse ser flexible.' },
      {
        p: 'Las plantillas no son cajas cerradas: lo que arma cada una se puede abrir después en el editor avanzado. Y cuando el caso no entra en ninguna, ahí se escribe una regla a medida, a mano o describiéndola en palabras al Agente, que la arma. Antes de mandarla al equipo, el Simulador la prueba contra curvas inventadas. La nota de automatizaciones avanzadas lo cuenta en detalle.',
      },
      {
        p: 'Y hay una capa más afuera. Growcast expone un servidor MCP, el estándar con el que una aplicación le abre sus datos y sus acciones a una IA. Se le conecta Claude, ChatGPT o Gemini y se trabaja hablándole: lee ambientes, variables con su valor actual y su historial, lotes, ciclos, tareas y el manual de usuario; escribe tareas, lotes, alarmas y automatizaciones. Trabaja con su propia cuenta y su propio rol, así que en Actividad se distingue qué hizo el asistente y qué hizo cada persona. Las acciones sobre hardware van marcadas para que pida confirmación, y requieren un dispositivo conectado.',
      },
      { p: 'Con tiempo suficiente, esa capa permite operar el proceso desde una conversación. Sin tiempo, permite pedir «una bomba 10 minutos a las 8» y revisar la regla que armó.' },
      { h: 'Qué significa para el control de un proceso' },
      {
        p: 'Un ejemplo corto. A las 03:10 la humedad de un ambiente cae por debajo de la banda definida. La automatización del humidificador lo ve en el equipo y actúa en segundos, sin esperar a la nube. La alarma dispara un único evento y llega al celular de quien está de guardia. A la mañana, el panel muestra la dinámica de la noche con el momento exacto en que se salió y en que volvió. Y si se le pregunta al asistente qué pasó, lee el mismo historial y lo cuenta.',
      },
      {
        chart: 'night',
        labels: ['HR (%)', 'banda 55 – 65 % HR', 'alarma 03:10', 'Humidificador', 'volvió 03:40'],
        caption: 'La noche vista desde el panel a la mañana: la salida de banda, la respuesta del equipo y el regreso. Serie ilustrativa.',
      },
      {
        p: 'Nada en esa cadena depende de que alguien haya estado despierto. Depende de que el dato fuera real, de que la regla corriera donde está el sensor, y de que la capa de arriba tuviera algo confiable que leer.',
      },
      {
        p: 'Las dos notas siguientes entran en detalle en las herramientas que más se usan sobre estas capas: el constructor de automatizaciones avanzadas, con el crop steering como ejemplo completo, y los paneles, con tres perspectivas distintas sobre la misma operación.',
      },
      { cta: { to: blogPostPath(SLUG.automations), label: 'Seguir con las automatizaciones' } },
    ],
  },
  {
    slug: SLUG.automations,
    level: 'advanced',
    before: SLUG.hardware,
    date: '2026-09-15',
    minutes: 10,
    title: 'Lógica a medida: automatizaciones avanzadas y el caso del crop steering',
    lede: 'Cómo el constructor de automatizaciones de Growcast expresa cualquier lógica de control con ocho piezas, qué protecciones lo rodean y cómo se lee el crop steering como árbol.',
    body: [
      {
        p: 'La mayoría de los controladores ofrecen dos herramientas: un temporizador y un activador por umbral. Con eso se resuelven una luz y un extractor. No se resuelve «ventilar sólo cuando afuera hace más frío que adentro, nunca con humedad alta, y esperar diez minutos antes de arrancar», ni «regar hasta llegar a un nivel y después mantenerlo con pulsos cortos cada vez que baje un 10 %». Ese tipo de regla no es exótica: es el día a día de un proceso bien llevado.',
      },
      {
        p: 'El constructor de automatizaciones de Growcast parte de otra idea. Una automatización es un árbol de piezas que responden verdadero o falso, y el valor de la raíz es el estado de una salida. Si se puede describir cómo debería comportarse el proceso, el árbol lo puede expresar. El temporizador y el activador son dos árboles chicos, no el techo.',
      },
      { h: 'Un árbol, una salida' },
      { p: 'Las piezas vienen en dos familias, las mismas en las que el editor separa el menú de agregar nodo. Las condiciones preguntan algo y responden verdadero o falso:' },
      {
        ul: [
          'Condición ambiental: compara una variable contra un valor y es verdadera mientras la comparación se cumpla. El valor puede ser fijo o puede ser otra variable, con una diferencia opcional.',
          'Rango horario: verdadera dentro de la franja definida, con los días de la semana que se elijan.',
          'Promedio: promedia entre 2 y 5 variables analógicas del mismo dispositivo y compara ese promedio contra una referencia.',
          'Grupo: junta condiciones con Y (tienen que cumplirse todas) o con O (alcanza con una). De 2 a 8 por grupo.',
        ],
      },
      { p: 'Los modificadores no preguntan nada: toman el resultado que les llega y lo transforman antes de que alcance la salida:' },
      {
        ul: [
          'Oscilador: mientras su condición esté activa, pulsa: tantos segundos encendido y tantos apagado. Mínimo 5 segundos por fase.',
          'Retardo: demora el encendido, y sólo el encendido. Al dejar de cumplirse la condición, la salida se apaga al instante. Entre 5 segundos y 6 horas.',
          'Memoria: se queda activa aunque su condición deje de cumplirse, hasta que la señal de reset la apague. Si ambas llegan juntas, gana el reset.',
          'Inversor: devuelve lo contrario de su condición.',
        ],
      },
      {
        p: 'El árbol se arma en la nube, se compila a un formato compacto y se envía al dispositivo, que lo evalúa en su propio ciclo de control. Por eso cada pieza pide una versión mínima de firmware. Si el equipo está más atrás, la plataforma rechaza la regla al guardar y dice qué pieza no puede correr.',
      },
      {
        table: {
          head: ['Pieza', 'Firmware mínimo'],
          rows: ['Oscilador', 'Retardo', 'Inversor', 'Memoria', 'Promedio y referencia dinámica'].map((r, i) => [r, FIRMWARE[i]]),
        },
      },
      { h: 'Ejemplo 1: un extractor con histéresis' },
      {
        p: 'Se quiere que el extractor arranque cuando la temperatura pase de 28 °C y que no se apague hasta que baje de 25 °C. Un activador por umbral no sabe hacer eso: con un solo valor, la salida vibra alrededor de 28.',
      },
      { p: 'No hay un nodo «histéresis». Hay una memoria, y la histéresis es lo que una memoria hace cuando su set y su reset son dos comparaciones distintas sobre la misma variable:' },
      {
        tree: {
          kind: 'out',
          label: 'Extractor · Ambiente 1',
          children: [
            {
              kind: 'mem',
              label: 'Conserva lo último que decidió',
              children: [
                { kind: 'cond', label: 'Temperatura ≥ 28,0 °C' },
                { kind: 'cond', label: 'Temperatura ≤ 25,0 °C' },
              ],
            },
          ],
        },
        caption: 'Dos comparaciones sobre la misma variable y una memoria entre ellas: eso es una histéresis.',
      },
      {
        chart: 'hysteresis',
        labels: ['°C', 'set ≥ 28', 'reset ≤ 25', 'Sólo umbral 28 °C', 'Memoria'],
        caption: 'La misma temperatura, dos salidas: el umbral solo conmuta con cada oscilación de la lectura; la memoria enciende una vez y apaga una vez. Serie ilustrativa.',
      },
      {
        p: 'Entre 25 y 28 la memoria conserva lo último que decidió. Si venía encendida, sigue encendida; si venía apagada, sigue apagada. Y si por alguna razón las dos señales coinciden, gana el reset: ante la duda, el extractor se apaga. Esa prioridad no es un detalle de implementación, es lo que hace que la pieza sea honesta. Se sabe exactamente qué pasa en el caso raro, porque está escrito.',
      },
      { h: 'Ejemplo 2: deshumidificar de noche, y sólo si la bomba no está funcionando' },
      {
        p: 'Ahora una regla con tres condiciones que se cruzan. Deshumidificar sólo entre las 22:00 y las 06:00, sólo si la humedad relativa está por encima del 65 %, y nunca mientras la bomba esté encendida, porque el pico de humedad que deja un lavado o un riego es esperado y no vale la pena perseguirlo.',
      },
      {
        tree: {
          kind: 'out',
          label: 'Deshumidificador · Ambiente 1',
          children: [
            {
              kind: 'delay',
              label: 'Esperar 120 s',
              sub: 'demora sólo el encendido',
              children: [
                {
                  kind: 'and',
                  label: 'Todas las condiciones',
                  children: [
                    { kind: 'time', label: '22:00 – 06:00', sub: 'todos los días' },
                    { kind: 'cond', label: 'Humedad ≥ 65,0 % HR' },
                    {
                      kind: 'inv',
                      label: 'Lo contrario de su condición',
                      children: [{ kind: 'cond', label: 'Bomba', op: 'Encendida', sub: 'estado de otra salida' }],
                    },
                  ],
                },
              ],
            },
          ],
        },
        caption: 'Un rango horario, un umbral y el estado de otra salida dado vuelta, con un retardo en la cima.',
      },
      {
        p: 'Tres cosas para leer ahí. Primero, la condición sobre la bomba es una comparación contra otra salida, no contra un sensor: una salida digital también es una variable, y su estado se puede usar como entrada de otra regla. Segundo, el inversor convierte «bomba encendida» en «bomba apagada» sin necesitar un nodo especial. Tercero, el retardo de 120 segundos hace que abrir una puerta un momento no dispare el equipo: la humedad tiene que sostenerse dos minutos por encima del umbral. Y como el retardo demora sólo el encendido, apenas la humedad baja el deshumidificador se apaga sin esperar.',
      },
      {
        p: 'Un detalle que la plataforma resuelve sola: un rango que cruza la medianoche no se arma igual que uno que no la cruza. De 06:00 a 14:00 hay que cumplir las dos puntas a la vez; de 22:00 a 06:00 alcanza con una. Se escribe el desde y el hasta, y el árbol correcto se genera solo.',
      },
      { h: 'Ejemplo 3: comparar contra otra variable' },
      {
        p: 'Una condición ambiental puede compararse contra un valor fijo o contra otra variable, con una diferencia opcional. «Que la temperatura exterior esté por lo menos dos grados por debajo de la interior» es una sola condición, y se mantiene sola aunque cambie el clima. Si el interior lo miden tres sondas, el promedio las junta y compara la media contra la referencia. Reglas relativas como esta son las que separan un controlador de un sistema que entiende que el ambiente está dentro de un clima que también cambia.',
      },
      {
        tree: {
          kind: 'out',
          label: 'Ventilación · Depósito 3',
          children: [
            {
              kind: 'and',
              label: 'Todas las condiciones',
              children: [
                { kind: 'cond', label: 'Temperatura exterior < temperatura interior − 2 °C', sub: 'referencia dinámica: otra variable más una diferencia' },
                { kind: 'avg', label: 'Promedio de 3 sondas interiores > 18 °C', sub: 'del mismo dispositivo' },
                { kind: 'cond', label: 'Humedad exterior < 70 % HR' },
                { kind: 'time', label: '22:00 – 08:00', sub: 'todos los días' },
              ],
            },
          ],
        },
        caption: 'Una regla relativa: el depósito se ventila cuando afuera hace más frío que adentro y el producto todavía está tibio, no a una hora fija.',
      },
      { h: 'Protecciones' },
      { p: 'Un árbol que puede expresar cualquier cosa también puede expresar un error. Las protecciones rodean al árbol en cuatro capas, todas reales.' },
      {
        ul: [
          'Estado de seguridad. Cada condición ambiental define qué devuelve cuando la variable no está disponible, por ejemplo si el sensor dejó de reportar. Es la decisión más importante del árbol, porque es la que corre justo cuando algo salió mal. Una bomba que depende de un sensor de nivel debería fallar apagada. Un extractor de emergencia, probablemente encendido.',
          'Protección de salida. Al margen de la lógica, cada automatización puede llevar una protección de entre 5 y 3599 segundos que evita que la salida cambie de estado más seguido que eso. Es el seguro para un relé o un compresor que no debería conmutar cada diez segundos aunque el árbol lo pida.',
          'Los límites del equipo. La lógica corre en el dispositivo, así que tiene que entrar en su memoria. Un grupo admite entre 2 y 8 condiciones, el árbol llega hasta 16 niveles de anidamiento, y el peso total del árbol se calcula contra la capacidad real del firmware antes de enviarlo. Si se pasa, la plataforma lo dice al guardar y hay que simplificar. Un árbol que no entra nunca llega al equipo a medias.',
          'Análisis y simulación. Antes de desplegar, la plataforma analiza el árbol en busca de estructuras que técnicamente son válidas pero casi siempre son un error: dos ramas de un grupo O que se solapan y compiten por la misma salida, una rama que nunca puede ser verdadera, un modificador cuyo efecto queda tapado por un hermano. Y el Simulador corre el árbol contra curvas dibujadas a mano, con estados inventados para el resto de las variables, y muestra la salida segundo a segundo. El evaluador del Simulador es el mismo que razona sobre el árbol en la nube, así que responde la misma pregunta que va a responder el hardware.',
        ],
      },
      {
        p: 'Y tres hábitos que el manual recomienda al armar el árbol: poner las anulaciones críticas en el nivel superior, para que prevalezcan sobre los ciclos temporizados; hacer que las franjas de cada oscilador sean excluyentes, para evitar solapamientos que generen pulsos erráticos; y, cuando se combinan comportamientos diferentes, aislar cada rama con condiciones mutuamente excluyentes.',
      },
      { h: 'Crop steering, leído como árbol' },
      {
        p: 'La plantilla de riego con sensor —el crop steering, un caso común en el cultivo de precisión— es el mejor ejemplo de que las piezas componen, y de que la plataforma integra lo que cada industria ya usa: aquí, una sonda de sustrato de referencia comandando una bomba. Es una plantilla, así que se configura con un formulario. Pero lo que genera es un árbol común, y se puede abrir en el editor avanzado para verlo entero. El crop steering se describe en cuatro fases:',
      },
      {
        steps: [
          { k: 'F0', title: 'Fase 0', text: 'Período con luces encendidas donde el sustrato se seca naturalmente; las plantas están despiertas y transpirando.' },
          { k: 'F1', title: 'Fase 1', text: 'Riego incremental con pequeños shots que elevan gradualmente la humedad hasta alcanzar el objetivo.' },
          { k: 'F2', title: 'Fase 2', text: 'Comienza cuando la humedad cruza el umbral deseado; el sistema riega con pequeños intervalos para mantener la humedad objetivo.' },
          { k: 'F3', title: 'Fase 3', text: 'Se deja secar el sustrato antes de la noche para promover el crecimiento de raíces.' },
        ],
      },
      {
        p: 'El formulario pide: la variable de humedad de sustrato (por ejemplo el contenido volumétrico de agua de una TEROS 12), la humedad objetivo, cómo se activa (con la luz, con un retardo opcional para la fase 0, o por horario), la duración de encendido y apagado de los pulsos de fase 1, y para la fase 2 los pulsos más un porcentaje de dryback. Un ejemplo concreto: objetivo 50 %, fase 1 con pulsos de 2 minutos cada 10, fase 2 con pulsos de 30 segundos cada 30 minutos y un dryback del 10 %.',
      },
      {
        chart: 'cropsteer',
        labels: ['Sustrato (% VWC)', 'objetivo 50 %', 'piso 45 %', 'F0', 'F1', 'F2', 'F3', 'Luz', 'Bomba de riego'],
        caption: 'Un día con esos valores: la fase 1 sube el sustrato a pulsos, la fase 2 lo mantiene entre el piso y el objetivo, la fase 3 lo deja secar. Serie ilustrativa.',
      },
      { p: 'Esto es lo que la plantilla genera con esos valores, activada por la luz:' },
      {
        tree: {
          kind: 'out',
          label: 'Bomba de riego · Sector 1',
          children: [
            {
              kind: 'or',
              label: 'Alcanza con una rama',
              children: [
                {
                  kind: 'osc',
                  label: 'Fase 1 · 120 s encendido / 480 s apagado',
                  children: [
                    {
                      kind: 'and',
                      label: 'Todas las condiciones',
                      children: [
                        {
                          kind: 'and',
                          label: 'Activación',
                          children: [
                            { kind: 'cond', label: 'Luz', op: 'Encendida', sub: 'con fase 0, detrás de un retardo' },
                            { kind: 'cond', label: 'Sustrato ≤ 50,0 %', sub: 'todavía no llegó al objetivo' },
                          ],
                        },
                        {
                          kind: 'inv',
                          label: 'Mientras todavía no llegó hoy',
                          children: [reachedToday('«Ya llegó hoy»', 'Sustrato ≥ 50,0 %', 'Luz', 'Apagada')],
                        },
                      ],
                    },
                  ],
                },
                {
                  kind: 'osc',
                  label: 'Fase 2 · 30 s encendido / 1770 s apagado',
                  children: [
                    {
                      kind: 'and',
                      label: 'Todas las condiciones',
                      children: [
                        {
                          kind: 'and',
                          label: 'Activación',
                          children: [
                            { kind: 'cond', label: 'Luz', op: 'Encendida' },
                            {
                              kind: 'mem',
                              label: '«Hubo dryback»',
                              children: [
                                { kind: 'cond', label: 'Sustrato ≤ 45,0 %', sub: 'objetivo menos el 10 %' },
                                { kind: 'cond', label: 'Sustrato ≥ 50,0 %' },
                              ],
                            },
                          ],
                        },
                        reachedToday('«Ya llegó hoy»', 'Sustrato ≥ 50,0 %', 'Luz', 'Apagada'),
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        caption: 'El árbol completo de la plantilla: dos osciladores, tres memorias, un inversor, grupos y comparaciones. Conviene leerlo de abajo hacia arriba.',
      },
      {
        p: 'La memoria «ya llegó hoy» se enciende la primera vez que el sustrato cruza el objetivo y no se apaga hasta que se apagan las luces. Es el reloj del día: recuerda si la fase 1 ya cumplió su trabajo.',
      },
      {
        p: 'La rama de fase 1 pulsa mientras la luz esté encendida, el sustrato esté por debajo del objetivo y esa memoria esté apagada, es decir, mientras todavía no se llegó hoy. En cuanto el sustrato toca el 50 %, la memoria se enciende, el inversor la niega, y la fase 1 queda inhibida por el resto del día. Al apagarse las luces la memoria se resetea y la fase 1 se rearma para mañana. Una fase que corre una sola vez por día, sin un contador ni una fecha: sólo una memoria con el reset correcto.',
      },
      {
        p: 'La rama de fase 2 usa dos memorias. La primera es la misma «ya llegó hoy», esta vez sin invertir: la fase 2 no puede arrancar antes de que la fase 1 haya terminado. La segunda, «hubo dryback», es una banda de histéresis idéntica a la del extractor del primer ejemplo: se arma cuando el sustrato baja del piso (objetivo menos el 10 % de dryback, 45 %) y se desarma cuando vuelve a superar el objetivo. Entre 45 y 50 conserva lo último que decidió. Así la fase 2 sólo riega después de un secado real, y deja de regar apenas recupera el objetivo.',
      },
      { p: 'Y la fase 3 no es un nodo. Es lo que pasa cuando las luces se apagan: ninguna rama tiene activación, la bomba no vuelve a arrancar, y el sustrato se seca durante la noche.' },
      { h: 'Cierre' },
      {
        p: 'Nada en ese árbol es especial. Son dos osciladores, tres memorias, un inversor, unos grupos y unas comparaciones, las mismas piezas que se pueden arrastrar en el editor. La plantilla las ordena para el caso conocido de una industria; cuando el caso es otro —una ventilación, una dosificación, una climatización—, se ordenan a mano con las mismas piezas, o se le describen al Agente y se revisa lo que dibujó.',
      },
      {
        p: 'Lo que corre en el dispositivo es exactamente lo que se ve en el lienzo, lo que probó el Simulador y lo que el asistente lee la próxima vez que se le pide un cambio. Una sola lógica, en cuatro lugares. Ese es el punto.',
      },
      { cta: { to: blogPostPath(SLUG.panels), label: 'Seguir con los paneles' } },
    ],
  },
  {
    slug: SLUG.panels,
    level: 'intermediate',
    date: '2026-09-16',
    minutes: 9,
    title: 'Un equipo, varios paneles: tres perspectivas sobre la misma operación',
    lede: 'Cómo un equipo arma paneles distintos con los mismos datos: uno para el ahora, uno para los consumos y uno para el avance de cada ciclo.',
    body: [
      {
        p: 'Un panel es una vista armada de widgets que leen datos de las variables. No hay uno obligatorio: se pueden tener varios paneles simultáneos, cada uno con una perspectiva distinta sobre la misma operación. Esa frase abre la página de paneles del manual, y resume una decisión de diseño.',
      },
      {
        p: 'La forma más común de armar un panel es por tipo de variable: acá las temperaturas, acá las humedades, acá las salidas. La forma útil es por pregunta. Si la pregunta es «ahora», un indicador; si es «qué pasó», una dinámica; si es «cuánto», un acumulador; si es «qué atender», alarmas o tareas. Un equipo no tiene una pregunta: quien está en planta, quien paga las cuentas y quien responde por cada lote preguntan cosas distintas, en momentos distintos, desde pantallas distintas.',
      },
      {
        p: 'Los paneles son de la organización. Lo que crea un miembro queda disponible para todos los demás. Así que la pregunta correcta no es «cuál es el panel», sino «cuáles son los tres o cuatro paneles que este equipo necesita».',
      },
      { h: 'Las piezas' },
      { p: 'Growcast trae quince tipos de widget. El manual los agrupa por la pregunta que responden.' },
      {
        ul: [
          'Estado actual: indicador analógico (valor actual con rango y zonas de color, con las líneas de alarma opcionales), salida en tiempo real (si una salida está activa ahora, cuánto lleva encendida, su porcentaje de tiempo encendido y su consumo en el período) y estado del hardware (árbol de dispositivos y módulos con su conexión y sus alarmas, como ilustración o como lista).',
          'Temporales: dinámica (una o varias variables graficadas en el tiempo) y últimas activaciones (lista cronológica de los cambios de estado de una salida).',
          'Consumo: acumulador (total acumulado de una variable en el período; para salidas con característica operativa, kWh, litros o dosis) y consumo de insumos (barras o tabla por insumo según las tareas ejecutadas).',
          'Trazabilidad: Gantt de ciclos, comparación de ciclos (tarjetas o radar, alineadas por día de producción) y monitor de ciclo (ficha del ciclo activo de un ambiente).',
          'Operación: alarmas activas con botón de reconocer, tareas en kanban y mini calendario.',
          'Predicción: un pronóstico a una hora de una variable, hoy en modo demo.',
        ],
      },
      {
        p: 'Los widgets que miran hacia atrás tienen su propio período: 1, 12 o 24 horas. Los de trazabilidad y consumo de insumos no miran un período sino un ciclo: agregan lo que pasó desde que el lote entró en el ambiente. La grilla tiene doce columnas en escritorio, ocho en tableta y dos en celular, y el tamaño de cada widget se guarda por separado para las tres, así que conviene revisar el panel en el ancho en el que se lo va a mirar.',
      },
      { p: 'Con eso, tres paneles.' },
      { h: 'Panel 1: «Ahora», para quien está en planta' },
      {
        p: 'Quien lo usa está de pie, con el celular en la mano. Lo abre veinte veces por día y cada vez tiene una sola pregunta: ¿hay algo mal? Tiene que poder leer la respuesta en dos segundos y volver a lo que estaba haciendo.',
      },
      {
        board: { name: 'Ahora · Ambiente 3', range: 'En vivo', edit: 'Editar', widgets: BOARD_NOW },
        caption: 'Siete widgets y una sola pregunta: el hardware, dos indicadores analógicos, las alarmas, la dinámica con las activaciones y dos indicadores digitales.',
      },
      { p: 'Los widgets, en orden de lectura:' },
      {
        ul: [
          'Estado del hardware, arriba de todo. Un vistazo dice si el dispositivo y cada módulo están en línea. Si un módulo está caído, ninguno de los números de al lado vale, así que esta es la primera lectura.',
          'Dos o tres indicadores analógicos: temperatura, humedad, CO₂ o humedad del sustrato. Cada uno muestra el valor actual, el mínimo, el promedio y el máximo del período, y su curva con la línea de alarma dibujada donde dispara.',
          'Una dinámica con variables analógicas y digitales: temperatura, humedad, CO₂ y el estado de una salida sobre el mismo eje. Es donde se ven las activaciones en contexto: cuándo actuó el equipo y qué hizo la variable después.',
          'Alarmas activas, filtradas a este ambiente, con el botón de reconocer. Suena una vez, con claridad, y queda pendiente hasta que alguien la reconoce. El estado normal es una tarjeta vacía.',
          'Indicadores digitales para la ventilación y la bomba. Encendido o apagado ahora, desde cuándo, y cuánto estuvieron encendidos hoy. Es el widget que confirma que la automatización hizo lo que tenía que hacer.',
        ],
      },
      {
        p: 'Lo que este panel no tiene es tan importante como lo que tiene. No hay dinámicas de 24 horas, no hay consumos, no hay comparación de ciclos. Todo eso responde «qué pasó», y en planta la pregunta es «qué pasa». El manual lo dice en una línea: apuntar a 6 u 8 widgets por panel y crear varios paneles antes que uno gigante.',
      },
      {
        p: 'En celular la grilla tiene dos columnas: el estado del hardware y las salidas ocupan el ancho completo y los indicadores van de a dos. Conviene acomodar ese orden desde el mismo celular, porque el tamaño para pantalla chica se guarda aparte.',
      },
      { h: 'Panel 2: «Cuánto», para quien paga las cuentas' },
      {
        p: 'Este lo mira el dueño, o quien lleva los costos, desde un escritorio, una vez por día o cuando cierra un ciclo. No le interesa si el extractor está encendido ahora. Le interesa cuántas horas estuvo encendido, cuánta agua salió por la bomba y cuánto insumo se aplicó, y si eso coincide con lo que se compró.',
      },
      {
        board: { name: 'Cuánto · Ambiente 3', range: 'Últimas 24 h', edit: 'Editar', widgets: BOARD_HOWMUCH },
        caption: 'Dos fuentes de consumo a propósito juntas: lo que el hardware derivó y lo que el equipo registró en tareas.',
      },
      { p: 'Los widgets:' },
      {
        ul: [
          'Indicadores digitales a 24 horas sobre la climatización, la ventilación, la bomba y el deshumidificador, con la característica operativa cargada en cada salida. Cada uno muestra cuánto estuvo encendido en el día y el consumo que eso implica: el tiempo encendido por la potencia nominal da kWh; por el caudal, litros. Sin un medidor en el tablero.',
          'Leídos por el porcentaje de tiempo encendido y no por el estado actual. Un deshumidificador encendido el 80 % del día es una pregunta sobre la envolvente del ambiente, no sobre el deshumidificador.',
          'Consumo de insumos en vista tabla, producto y cantidad, filtrado por tipo de tarea y por ambiente. Agrega las tareas completadas del ciclo activo: el agua registrada en cada lavado o riego, y los insumos aplicados en tratamientos, desinfección y limpieza, calculados desde la dosis y el volumen de cada tarea.',
          'Dinámica a 24 horas de la variable que más cuesta sostener, por ejemplo la humedad. Ver el perfil diario al lado de las horas del deshumidificador muestra si el problema es el equipo o una puerta que queda abierta.',
        ],
      },
      {
        p: 'Hay dos fuentes de consumo en este panel, y vale la pena tenerlas juntas a propósito. El indicador digital deriva el consumo del hardware: tiempo encendido por característica. El consumo de insumos lo toma de lo que el equipo registró en tareas. Cuando los litros que la bomba entregó según el indicador no se corresponden con los litros registrados en las tareas, hay una de dos cosas: una tarea que no se registró, o un caudal cargado que ya no es el real. Las dos vale la pena descubrirlas, y este panel las descubre solo.',
      },
      {
        p: 'Para el total de la semana o del mes, el lugar no es el panel sino los informes de lote y ciclo, que condensan las mismas estadísticas de sensores, tareas y consumos en un período cerrado. El panel responde «cuánto hoy»; el informe responde «cuánto en total».',
      },
      { h: 'Panel 3: «Cómo va cada ciclo», para el responsable de producción' },
      {
        p: 'Quien lo usa responde por lotes, no por ambientes. Lo mira todos los días, pero no en planta: en la oficina, con tiempo para comparar. Su pregunta es si este ciclo va como el mejor que tuvieron, y si el trabajo planificado se está haciendo.',
      },
      {
        board: { name: 'Ciclos', range: 'Ciclo activo', edit: 'Editar', widgets: BOARD_CYCLES },
        caption: 'Los mismos sensores, las mismas salidas y las mismas tareas, leídos por lote y no por ambiente.',
      },
      { p: 'Los widgets:' },
      {
        ul: [
          'Gantt de ciclos por ambiente, arriba. Cada barra es un lote en un ambiente, con su etapa, su día de producción y su duración estimada. Es el mapa de la temporada en una fila.',
          'Comparación de ciclos en vista radar. El ciclo activo contra un ciclo de referencia, alineados por día de producción y no por fecha calendario. El radar muestra en qué variables se aparta la forma, y la puntuación de similitud lo resume en un número de 0 a 100. Ante un mal resultado, «¿en qué nos alejamos del ciclo bueno?» se responde mirando la figura.',
          'Monitor de ciclo por ambiente, uno por cada ambiente activo. La ficha del ciclo activo con su lote, su día de producción, sus tareas y sus alertas recientes.',
          'Tareas en kanban, filtradas al ambiente. Pendientes, en curso, completadas, arrastrables. Aquí se ve si el plan de aplicaciones y controles se está cumpliendo y qué quedó sin hacer.',
          'Calendario de la semana, para el ritmo diario del ambiente.',
        ],
      },
      { p: 'Ninguno de estos widgets tendría sentido en el panel 1, y ninguno de los del panel 1 aporta acá. Son los mismos sensores, las mismas salidas y las mismas tareas, leídas desde otro lugar.' },
      { h: 'Mecánica compartida' },
      { p: 'Los tres paneles se apoyan en la misma infraestructura.' },
      {
        ul: [
          'Los valores en vivo llegan al navegador por MQTT, sin sondeo: un indicador cambia cuando cambia la variable, y cuando el dispositivo se desconecta el estado del hardware lo muestra solo.',
          'El historial tiene dos niveles. Las últimas 24 horas se guardan con un registro por minuto; lo anterior, como promedios de 15 minutos en el almacenamiento histórico. Una dinámica a una hora y una comparación de ciclos de sesenta días consultan capas distintas, y las consultas largas alinean sus ventanas por día para reutilizar resultados.',
          'Los permisos son por rol. Cualquier miembro de la organización ve los paneles; el rol operativo edita widgets; el administrador crea paneles, elige cuál abre por defecto y los elimina. Los widgets de estado actual, temporales y de consumo por hardware están en todos los planes; los de ciclos, tareas, insumos y predicción requieren el plan PRO.',
          'Los paneles también se pueden crear desde afuera. El servidor MCP de Growcast expone la misma operación: un asistente conectado puede crear el panel estándar de un ambiente (monitor de ciclo, sus alarmas, un indicador por sensor y una salida en tiempo real por actuador) en una sola llamada, o recibir una lista explícita de widgets y acomodarlos en la grilla. Pedir «un panel de consumos para el ambiente 2 con acumuladores de climatización y bomba» es una forma válida de armar el panel 2.',
        ],
      },
      { h: 'Cierre' },
      {
        p: 'Un panel con veinte widgets no responde ninguna pregunta rápido. Tres paneles con seis o siete cada uno responden tres. Quien está en planta abre el suyo y sabe si hay algo mal. El dueño abre el suyo a la mañana y sabe cuánto costó el día. El responsable de producción abre el suyo y sabe si este ciclo se parece al bueno.',
      },
      { quote: 'Los datos son los mismos. Lo que cambia es la pregunta, y el panel es la forma de la pregunta.' },
      { cta: { to: SOFTWARE_PATH, label: 'Ver la plataforma' } },
    ],
  },
  {
    slug: SLUG.alarms,
    level: 'intermediate',
    date: '2026-09-18',
    minutes: 9,
    title: 'Alarmas que se escuchan: rangos, umbrales y avisos que no cansan',
    lede: 'Cómo combinar rango y umbral para que la pantalla avise primero y el teléfono suene solo ante un sobrerrango, por qué nadie recibe aviso de su propia acción, y qué hacer con los agentes y con las conexiones que parpadean.',
    body: [
      {
        p: 'Una alarma que suena todo el día deja de ser una alarma. El manual lo dice sin vueltas: demasiadas alarmas son peor que ninguna, porque el equipo se insensibiliza y deja pasar las importantes. Si todo es crítico, nada es crítico.',
      },
      {
        p: 'Esta nota trata sobre el tiempo real de una operación: qué se mide, qué se dispara, qué queda registrado y, sobre todo, qué llega al teléfono de quién. Son cuatro decisiones: en qué valores poner las alarmas, cuáles se ven y cuáles suenan, quién recibe qué, y cuánto esperar antes de avisar.',
      },
      { h: 'Evento, alarma y notificación no son lo mismo' },
      {
        p: 'Conviene separar tres cosas que suelen tratarse como una sola.',
      },
      {
        ul: [
          'Un evento es algo que pasó y quedó registrado: un equipo se conectó, alguien pasó una salida a manual, se aplicó una automatización, se completó una tarea. Todo va a Actividad, una sola lista cronológica con qué fue, cuándo y quién lo hizo.',
          'Una alarma vigila una variable contra un valor. Si la condición se cumple, se dispara, queda registrada y espera a que alguien la reconozca. Reconocer deja constancia de que alguien la leyó; no soluciona la causa.',
          'Una notificación es el aviso que sale de la plataforma hacia una persona, por correo, Telegram o push. Cada usuario elige sus canales y de qué eventos quiere enterarse.',
        ],
      },
      {
        p: 'El error habitual es crear una alarma y asumir que tiene que sonar. No tiene por qué. Una alarma puede existir solo para verse, y esa distinción es la que permite armar un sistema de avisos que no canse.',
      },
      { h: 'Los valores correctos' },
      {
        p: 'Una alarma analógica puede ser de tres tipos: por encima de un umbral, por debajo de un umbral o fuera de un rango. Para las variables digitales se define por el estado esperado: si la salida debería estar Encendida y aparece Apagada, la alarma se dispara, o al revés.',
      },
      {
        p: 'El valor de una alarma no es el valor de trabajo. Una alarma puesta sobre la consigna se dispara con cada oscilación normal del control, varias veces por hora, y en una semana nadie la mira. El valor correcto sale del historial: la dinámica de la variable durante una semana buena muestra hasta dónde llega sola, y la alarma va por fuera de eso. Las alarmas configuradas se dibujan sobre las gráficas de la variable, en su valor de activación, así que alcanza con mirar la curva para saber cuántas veces la habría cruzado.',
      },
      {
        p: 'El manual suma dos criterios: umbrales por ambiente y no globales, y pocas alarmas bien elegidas. Y una señal de diagnóstico: reconocer varias veces la misma alarma indica que el umbral está mal calibrado o que el problema es estructural.',
      },
      { h: 'Rango más umbral: el sobrerrango' },
      {
        p: 'Un solo valor obliga a elegir entre enterarse tarde y enterarse demasiado. La salida es usar dos alarmas sobre la misma variable, una de cada tipo, y darles destinos distintos.',
      },
      {
        steps: [
          { k: '01', title: 'Rango', text: 'Fuera de 22 – 27 °C. Es la banda donde la variable debería vivir. Salir de ella es una desviación: conviene verla, no hace falta que despierte a nadie.' },
          { k: '02', title: 'Umbral', text: 'Por encima de 30 °C, más allá del rango. Eso es un sobrerrango: el control ya no alcanza y alguien tiene que actuar.' },
          { k: '03', title: 'Notificaciones', text: 'En Mi cuenta > Notificaciones, dentro de Alarmas, se desmarca «fuera de rango» y se dejan marcados los umbrales. El rango sigue existiendo; solo deja de sonar.' },
        ],
      },
      {
        chart: 'overrange',
        labels: ['Temperatura · °C', 'Rango 22 – 27 °C', 'Umbral 30 °C', 'Fuera de rango · se ve en pantalla', 'Sobrerrango · suena el teléfono'],
        caption: 'Un día con tres salidas de rango y un sobrerrango. La pantalla marcó las cuatro; el teléfono sonó una vez.',
      },
      {
        p: 'El resultado son dos niveles. La salida de rango es una alerta visual: aparece en el widget de alarmas del panel, sobre la curva del indicador, en Actividad y en la insignia del menú. El sobrerrango es el que hace sonar el teléfono. Y como suena poco, cuando suena se lo atiende.',
      },
      {
        p: 'Si los dos extremos son críticos, el esquema es el mismo con dos umbrales: uno por encima y otro por debajo, los dos por fuera del rango.',
      },
      {
        p: 'El filtro es de cada usuario, no de la organización. Quien está en planta puede querer también los rangos en el teléfono; quien supervisa varias plantas, solo los sobrerrangos. La alarma es la misma y cada uno decide cuánto quiere escuchar. Si alguien apaga todos los canales no le llega nada, pero las alarmas se siguen registrando en Actividad.',
      },
      { h: 'Nadie recibe aviso de lo que hizo' },
      {
        p: 'Las autonotificaciones están desactivadas por diseño. Si alguien pasa una salida a manual y la enciende, el resto del equipo suscripto a ese evento recibe el aviso. Esa persona no: lo acaba de hacer, ya lo sabe, y un teléfono que suena por las acciones propias enseña a ignorarlo.',
      },
      {
        p: 'La regla vale para los eventos que tienen autor: comandar una salida, aplicar una automatización, crear, editar o borrar una alarma, agregar un equipo. Las alarmas y los eventos de conexión no tienen autor, así que les llegan a todos los que los tengan marcados.',
      },
      {
        table: {
          head: ['Qué pasó', 'Quién lo hizo', 'A quién le llega'],
          rows: [
            ['Una salida pasó a manual, Encendida', 'Una persona del equipo', 'Al resto del equipo'],
            ['Se aplicó una automatización', 'Un asistente con la cuenta de esa persona', 'Al resto del equipo; a esa persona no'],
            ['Se aplicó una automatización', 'Un asistente con su propia cuenta', 'A todo el equipo'],
            ['Se disparó una alarma', 'Nadie: no tiene autor', 'A todos los que tengan marcado ese tipo'],
            ['Se desconectó un equipo', 'Nadie: no tiene autor', 'A todos, después de la demora de cada uno'],
          ],
        },
      },
      { h: 'Los agentes, con cuenta propia' },
      {
        p: 'La segunda y la tercera fila de la tabla son la razón de este apartado. Growcast expone un servidor MCP, así que un asistente de IA puede leer lo mismo que se ve en la app y también actuar: crear tareas, crear alarmas, comandar salidas, aplicar automatizaciones. Si ese asistente se conecta con la cuenta de una persona, para la plataforma es esa persona. Lo que haga por su cuenta no le avisa a su dueño, porque nadie recibe aviso de sus propias acciones, y en Actividad no se distingue qué hizo cada uno.',
      },
      {
        p: 'El manual recomienda lo contrario: crearle al asistente su propia cuenta de Growcast e invitarla a la organización. Desde ahí cada cosa que haga queda a nombre de esa cuenta, en Actividad, en las tareas y en cada registro. Y como es otro usuario, todo el equipo recibe el aviso cuando actúa, incluido quien lo configuró. Un agente que trabaja solo tiene que poder ser escuchado.',
      },
      {
        p: 'La cuenta propia también resuelve los permisos. El asistente trabaja con el rol de su cuenta: si esa cuenta no puede crear un lote, el asistente tampoco, y conviene invitarla con el rol mínimo que necesite. No elimina nada ni administra usuarios, y las acciones sobre el hardware van marcadas para que pida confirmación antes de ejecutarlas. Si algo sale mal, alcanza con quitarle el acceso a esa cuenta.',
      },
      { h: 'Conexiones que parpadean' },
      {
        p: 'Un enlace de internet inestable produce el peor ruido de todos: desconectado, conectado, desconectado, conectado. Cada parpadeo dura segundos, no afecta nada, porque las reglas corren en el equipo y siguen funcionando sin internet, y aun así cada uno puede ser un aviso en el teléfono.',
      },
      {
        p: 'Para eso existe la demora de desconexión: en las notificaciones de conexión, cada usuario fija cuántos minutos esperar antes de recibir el aviso, entre cero y quince. Cuando el plazo se cumple, la plataforma vuelve a mirar el estado: si el equipo ya volvió, no envía nada. Solo avisa una desconexión que sigue siendo una desconexión.',
      },
      {
        chart: 'blink',
        labels: ['En línea', 'Sin conexión', 'Sin demora · 9 avisos', 'Demora de 5 min · 1 aviso', 'min'],
        caption: 'Una hora de un enlace inestable: cuatro parpadeos y un corte real. Sin demora son nueve avisos; con cinco minutos de demora, uno, y es el que importa.',
      },
      {
        p: 'El valor de la demora se elige por cuánto tiempo puede la operación quedar sin ser vista, no por cuánto molesta el aviso. Mientras tanto el estado en vivo no se pierde: el widget de estado del hardware muestra por sí solo cuando un dispositivo o un módulo se desconecta.',
      },
      { h: 'Las alarmas, siempre a la vista' },
      {
        p: 'Todo lo anterior saca ruido del teléfono y lo pasa a la pantalla. Para que funcione, la pantalla tiene que mostrarlo: cualquier panel, responda la pregunta que responda, lleva las alarmas a la vista.',
      },
      {
        board: { name: 'Ambiente 3', range: 'En vivo', edit: 'Editar', widgets: BOARD_WATCH },
        caption: 'Las alarmas y el estado del hardware arriba, en todo panel. Los indicadores dibujan la línea de alarma donde dispara.',
      },
      {
        ul: [
          'El widget de alarmas activas, filtrado al ambiente del panel, con el botón de reconocer. Su estado normal es una tarjeta vacía, y por eso una tarjeta con texto se lee desde lejos.',
          'El estado del hardware al lado. Si un módulo está caído, ninguno de los números del panel vale, y eso se tiene que ver antes que los números.',
          'Indicadores analógicos con la línea de alarma dibujada sobre la curva. Se ve qué tan cerca está la variable del valor que dispara, antes de que dispare.',
          'La insignia de Actividad en el menú, que suma las alarmas y los eventos sin reconocer, las órdenes en curso y las tareas pendientes. Cuando llega a cero, no hay nada esperando.',
        ],
      },
      {
        p: 'Los valores en vivo llegan al navegador por MQTT, sin sondeo: un indicador cambia cuando cambia la variable y una alarma aparece en el panel cuando se dispara. La alerta visual no es un aviso de segunda: es el primero en llegar.',
      },
      { h: 'Cierre' },
      {
        ul: [
          'Valores sacados del historial, por fuera de la oscilación normal, por ambiente.',
          'Rango para ver, umbral para sonar: el rango queda fuera de las notificaciones y el sobrerrango llega al teléfono.',
          'Nadie recibe aviso de lo propio; por eso cada agente trabaja con su cuenta y con el rol mínimo.',
          'Una demora de desconexión acorde al enlace, para que un parpadeo no sea una noticia.',
          'Alarmas y estado del hardware visibles en todos los paneles.',
        ],
      },
      { quote: 'La pantalla avisa primero. El teléfono suena solo cuando hace falta, y por eso se lo atiende.' },
      { cta: { to: SOFTWARE_PATH, label: 'Ver la plataforma' } },
    ],
  },
]

// ═══════════════════════════════════════════════════════════════ EN ═══

const NAMES_EN: FigureNames = {
  illustrative: 'Illustrative values.',
}

const EN: Post[] = [
  {
    slug: SLUG.hardware,
    level: 'basic',
    date: '2026-09-14',
    minutes: 7,
    title: 'Measure with our own hardware, act with simple pieces, talk to the rest',
    lede: 'Why reliable control of a process starts at the sensor, runs as rules on the device and ends in a layer you can talk to.',
    body: [
      {
        p: 'An operation produces data all day: temperature, humidity, CO₂, product or substrate moisture, the state of every piece of equipment. The question is not whether that data exists, but whether it can be trusted enough to let a rule act on its own at three in the morning. A spreadsheet and a smart plug do not get there. Neither does a thermometer that rounds.',
      },
      {
        p: 'Growcast was built on three layers, and each one is worth what the one below it is worth. Our own hardware that measures well. Simple rules that act on what was measured, inside the same device. And an abstraction layer on top, which you program or talk to, and which is reliable precisely because the two below it are boring and deterministic.',
      },
      {
        steps: [
          { k: '01', title: 'The data', text: 'Our own sensors and each industry’s reference probes, read by a device that records on its own. No smoothing, no manual entry.' },
          { k: '02', title: 'The action', text: 'Rules and alarms that run on the device, each with its safe state. They keep working without internet.' },
          { k: '03', title: 'The abstraction', text: 'Templates, an editor, a natural-language agent, a simulator and an MCP server for whichever assistant you prefer.' },
        ],
      },
      { h: 'Layer 1: measure well, or nothing else matters' },
      {
        p: 'Every reading is the last real value, unsmoothed. The temperature is 28, not “around 28”. That is the starting point, and it only holds if the hardware is your own and you know exactly what it measures, with which sensor and with what error.',
      },
      {
        p: 'A Growcast device — Growcast, Growcast + or Growcast Industria — reads sensor modules and commands control modules. A sensor module usually reports several variables at once — temperature, humidity, CO₂, pressure, substrate moisture, pH and electrical conductivity, depending on the module; the control modules expose outputs: ventilation, pumps, extraction, climate control, whatever you connect. Each module is designed and built with the sensing element chosen for its precision and its stability over time, not for its cost. A sensor that drifts half a degree per season turns every threshold into a guess.',
      },
      {
        p: 'And where an industry already has a reference sensor, we do not reinvent it: we integrate it. The clearest case is precision growing, where irrigation is decided by what happens in the substrate. For that Growcast reads the TEROS 12 probe by METER Group, which measures volumetric water content, electrical conductivity and temperature in the same body: the probe that laboratories and that industry have already tested, and the one everything else is compared against. When a rule decides to irrigate because the substrate dropped below 45 %, that 45 % comes from an instrument the industry already trusts. The same logic holds for any sector: if the reference instrument exists, the platform reads it as one more variable.',
      },
      {
        ul: [
          'Precision and stability of the sensing element before cost: the rule that runs at three in the morning is worth what the reading is worth.',
          'Reference probes where they exist, integrated like any other variable.',
          'A module reports each of its variables with its unit, range and type. A new module is seen, charted, alarmed and automated the same day it is connected.',
        ],
      },
      {
        p: 'Everything that goes in or out of the device is represented the same way: as a variable with a unit, a range and a type, analogue or digital. That single abstraction is what lets a probe and a pump be handled with the same tools, without a custom screen.',
      },
      {
        p: 'Recording is automatic. The last 24 hours are kept at one reading per minute; older history is stored as 15-minute averages. There is no manual entry and no “I think it was at 65 yesterday”.',
      },
      {
        p: 'Two infrastructure details. Each device has its own certificate and a policy that limits which channels it can publish to: one organisation’s device cannot see or write another’s, and that is enforced at the transport layer, not only in the application. And every digital output can carry an operating characteristic — nominal power, flow rate, dose — with which the system approximates consumption without a meter: time on multiplied by the characteristic gives kWh or litres.',
      },
      { h: 'Layer 2: rules that run on the device' },
      {
        p: 'Acting is communicating, not pressing a button. When you give an order from the app you are not touching the output: you are talking to the device. The order travels, the device executes it and only then confirms it. In Activity you see every action with its state, and you know whether it really arrived.',
      },
      {
        p: 'Rules follow the same logic, with one difference: they live in the hardware. An automation is built in the cloud, compiled to a compact format and sent to the device, which evaluates it in its own control loop. If the internet drops, the rule keeps running. When the connection returns, states and events are synchronised. The cloud is for sending new rules and showing what happens, not for deciding every second.',
      },
      {
        p: 'Alarms work the same way: they are evaluated on the device, fire an event when a variable leaves its threshold or range, and that event arrives by push, Telegram or email. It sounds once, clearly, and stays pending until someone acknowledges it. The normal state is silence.',
      },
      { p: 'Building a rule does not mean starting from scratch. The known cases are already solved as templates: you choose the output, fill in a form and save. The catalogue has nine:' },
      {
        ul: [
          'By variable: turns an output on according to the value of another variable, above or below a reference.',
          'Scheduled: turns on and off inside a time range.',
          'Multiple intervals: up to 8 times a day, each with its own duration, on the days you choose.',
          'Cyclic timer: so long on and so long off, repeated through the day.',
          'Multi-range: the same variable with a different reference by time of day, up to 6 ranges.',
          'Pulses: short on and off bursts, repeated.',
          'Super cycle: on and off cycles longer than 24 hours.',
          'Irrigation: pulses in two phases, from a set time or together with the light.',
          'Irrigation with sensor: pulses guided by substrate moisture.',
        ],
      },
      { p: 'This is what one looks like, the cyclic timer: how long on and how long off, from what time and how many times a day, on which days, and whether a condition on a variable must also be met.' },
      {
        template: CYCLE_EN,
        caption: 'The catalogue’s cyclic timer: 30 minutes on and 10 off from 08:00, 15 times a day, only if CO₂ is above the reference. Illustrative values.',
      },
      {
        p: 'Rules that depend on a sensor also declare a safe state: what the output settles to if that sensor stops reporting. It is the most important decision in a rule, because it is the one that runs exactly when something has failed.',
      },
      {
        p: 'Manual control coexists with the rules: if you command an output by hand, the automation takes control again the next time its condition is met. To block it, you pause it from its card.',
      },
      { h: 'Layer 3: the layer you program or talk to' },
      { p: 'Everything else rests on those two layers, and that is why everything else can afford to be flexible.' },
      {
        p: 'Templates are not closed boxes: what each one builds can be opened later in the advanced editor. And when the case fits none of them, that is where a custom rule is written, by hand or by describing it in words to the Agent, which builds it. Before it goes to the device, the Simulator tests it against invented curves. The note on advanced automations covers it in detail.',
      },
      {
        p: 'And there is one more layer outside. Growcast exposes an MCP server, the standard with which an application opens its data and its actions to an AI. You connect Claude, ChatGPT or Gemini and work by talking to it: it reads environments, variables with their current value and history, lots, cycles, tasks and the user manual; it writes tasks, lots, alarms and automations. It works with its own account and its own role, so in Activity you can tell what the assistant did from what each person did. Actions on hardware are flagged so it asks for confirmation, and they require a connected device.',
      },
      { p: 'With enough time, that layer lets you run the process from a conversation. Without time, it lets you ask for “the pump for 10 minutes at 8” and review the rule it built.' },
      { h: 'What it means for controlling a process' },
      {
        p: 'A short example. At 03:10 the humidity of an environment drops below the defined band. The humidifier’s automation sees it on the device and acts within seconds, without waiting for the cloud. The alarm fires a single event and reaches the phone of whoever is on call. In the morning, the panel shows the night’s dynamics with the exact moment it left the band and the moment it came back. And if you ask the assistant what happened, it reads the same history and tells you.',
      },
      {
        chart: 'night',
        labels: ['RH (%)', 'band 55 – 65 % RH', 'alarm 03:10', 'Humidifier', 'back at 03:40'],
        caption: 'The night as the panel shows it in the morning: the excursion, the device’s response and the return. Illustrative series.',
      },
      {
        p: 'Nothing in that chain depends on someone having been awake. It depends on the data being real, on the rule running where the sensor is, and on the layer above having something reliable to read.',
      },
      {
        p: 'The next two notes go into detail on the tools most used on top of these layers: the advanced automation builder, with crop steering as a complete example, and the panels, with three different perspectives on the same operation.',
      },
      { cta: { to: blogPostPath(SLUG.automations), label: 'Continue with automations' } },
    ],
  },
  {
    slug: SLUG.automations,
    level: 'advanced',
    before: SLUG.hardware,
    date: '2026-09-15',
    minutes: 10,
    title: 'Custom logic: advanced automations and the case of crop steering',
    lede: 'How Growcast’s automation builder expresses any control logic with eight pieces, what protections surround it and how crop steering reads as a tree.',
    body: [
      {
        p: 'Most controllers offer two tools: a timer and a threshold trigger. That solves a light and an extractor. It does not solve “ventilate only when it is colder outside than inside, never with high humidity, and wait ten minutes before starting”, nor “irrigate up to a level and then hold it with short pulses every time it drops 10 %”. That kind of rule is not exotic: it is the daily routine of a well-run process.',
      },
      {
        p: 'Growcast’s automation builder starts from another idea. An automation is a tree of pieces that answer true or false, and the value of the root is the state of an output. If you can describe how the process should behave, the tree can express it. The timer and the trigger are two small trees, not the ceiling.',
      },
      { h: 'One tree, one output' },
      { p: 'The pieces come in two families, the same two the editor uses to split the add-node menu. Conditions ask something and answer true or false:' },
      {
        ul: [
          'Environmental condition: compares a variable against a value and is true while the comparison holds. The value can be fixed or can be another variable, with an optional difference.',
          'Time range: true inside the defined window, on the days of the week you choose.',
          'Average: averages between 2 and 5 analogue variables of the same device and compares that average against a reference.',
          'Group: joins conditions with AND (all must hold) or with OR (one is enough). From 2 to 8 per group.',
        ],
      },
      { p: 'Modifiers ask nothing: they take the result that reaches them and transform it before it gets to the output:' },
      {
        ul: [
          'Oscillator: while its condition is active, it pulses: so many seconds on and so many off. Minimum 5 seconds per phase.',
          'Delay: holds back the switch-on, and only the switch-on. When the condition stops holding, the output switches off at once. Between 5 seconds and 6 hours.',
          'Memory: stays active even when its condition stops holding, until the reset signal switches it off. If both arrive together, reset wins.',
          'Inverter: returns the opposite of its condition.',
        ],
      },
      {
        p: 'The tree is built in the cloud, compiled to a compact format and sent to the device, which evaluates it in its own control loop. That is why each piece requires a minimum firmware version. If the device is behind, the platform rejects the rule on save and says which piece cannot run.',
      },
      {
        table: {
          head: ['Piece', 'Minimum firmware'],
          rows: ['Oscillator', 'Delay', 'Inverter', 'Memory', 'Average and dynamic reference'].map((r, i) => [r, FIRMWARE[i]]),
        },
      },
      { h: 'Example 1: an extractor with hysteresis' },
      {
        p: 'You want the extractor to start when the temperature passes 28 °C and not to stop until it drops below 25 °C. A threshold trigger cannot do that: with a single value, the output chatters around 28.',
      },
      { p: 'There is no “hysteresis” node. There is a memory, and hysteresis is what a memory does when its set and its reset are two different comparisons on the same variable:' },
      {
        tree: {
          kind: 'out',
          label: 'Extractor · Environment 1',
          children: [
            {
              kind: 'mem',
              label: 'Keeps the last thing it decided',
              children: [
                { kind: 'cond', label: 'Temperature ≥ 28.0 °C' },
                { kind: 'cond', label: 'Temperature ≤ 25.0 °C' },
              ],
            },
          ],
        },
        caption: 'Two comparisons on the same variable and a memory between them: that is a hysteresis.',
      },
      {
        chart: 'hysteresis',
        labels: ['°C', 'set ≥ 28', 'reset ≤ 25', 'Threshold 28 °C only', 'Memory'],
        caption: 'The same temperature, two outputs: the bare threshold switches with every wobble of the reading; the memory switches on once and off once. Illustrative series.',
      },
      {
        p: 'Between 25 and 28 the memory keeps the last thing it decided. If it was on, it stays on; if it was off, it stays off. And if for some reason both signals coincide, reset wins: when in doubt, the extractor switches off. That priority is not an implementation detail, it is what makes the piece honest. You know exactly what happens in the rare case, because it is written down.',
      },
      { h: 'Example 2: dehumidify at night, and only while the pump is not running' },
      {
        p: 'Now a rule with three conditions that cross. Dehumidify only between 22:00 and 06:00, only if relative humidity is above 65 %, and never while the pump is on, because the humidity spike a wash or an irrigation leaves is expected and not worth chasing.',
      },
      {
        tree: {
          kind: 'out',
          label: 'Dehumidifier · Environment 1',
          children: [
            {
              kind: 'delay',
              label: 'Wait 120 s',
              sub: 'delays the switch-on only',
              children: [
                {
                  kind: 'and',
                  label: 'All conditions',
                  children: [
                    { kind: 'time', label: '22:00 – 06:00', sub: 'every day' },
                    { kind: 'cond', label: 'Humidity ≥ 65.0 % RH' },
                    {
                      kind: 'inv',
                      label: 'The opposite of its condition',
                      children: [{ kind: 'cond', label: 'Pump', op: 'On', sub: 'another output’s state' }],
                    },
                  ],
                },
              ],
            },
          ],
        },
        caption: 'A time range, a threshold and another output’s state turned around, with a delay at the top.',
      },
      {
        p: 'Three things to read there. First, the condition on the pump is a comparison against another output, not against a sensor: a digital output is also a variable, and its state can be used as the input of another rule. Second, the inverter turns “pump on” into “pump off” without needing a special node. Third, the 120-second delay means opening a door for a moment does not trigger the unit: humidity has to hold above the threshold for two minutes. And since the delay only holds back the switch-on, as soon as humidity drops the dehumidifier switches off without waiting.',
      },
      {
        p: 'One detail the platform resolves on its own: a range that crosses midnight is not built like one that does not. From 06:00 to 14:00 both ends must hold at once; from 22:00 to 06:00 one is enough. You write the from and the to, and the correct tree is generated for you.',
      },
      { h: 'Example 3: comparing against another variable' },
      {
        p: 'An environmental condition can be compared against a fixed value or against another variable, with an optional difference. “The outside temperature must be at least two degrees below the inside” is a single condition, and it holds on its own even as the weather changes. If three probes measure the inside, the average joins them and compares the mean against the reference. Relative rules like this are what separate a controller from a system that understands the environment sits inside a climate that also changes.',
      },
      {
        tree: {
          kind: 'out',
          label: 'Ventilation · Store 3',
          children: [
            {
              kind: 'and',
              label: 'All conditions',
              children: [
                { kind: 'cond', label: 'Outside temperature < inside temperature − 2 °C', sub: 'dynamic reference: another variable plus a difference' },
                { kind: 'avg', label: 'Average of 3 inside probes > 18 °C', sub: 'of the same device' },
                { kind: 'cond', label: 'Outside humidity < 70 % RH' },
                { kind: 'time', label: '22:00 – 08:00', sub: 'every day' },
              ],
            },
          ],
        },
        caption: 'A relative rule: the store is ventilated when it is colder outside than inside and the product is still warm, not at a fixed hour.',
      },
      { h: 'Protections' },
      { p: 'A tree that can express anything can also express a mistake. Protections surround the tree in four layers, all of them real.' },
      {
        ul: [
          'Safe state. Each environmental condition defines what it returns when the variable is unavailable, for instance if the sensor stopped reporting. It is the most important decision in the tree, because it runs exactly when something has gone wrong. A pump that depends on a level sensor should fail off. An emergency extractor, probably on.',
          'Output protection. Aside from the logic, every automation can carry a protection of between 5 and 3599 seconds that stops the output changing state more often than that. It is the insurance for a relay or a compressor that should not switch every ten seconds even if the tree asks for it.',
          'The device’s limits. The logic runs on the device, so it has to fit in its memory. A group takes between 2 and 8 conditions, the tree goes up to 16 levels of nesting, and the total weight of the tree is computed against the real capacity of the firmware before sending it. If you go over, the platform says so on save and you have to simplify. A tree that does not fit never reaches the device half-way.',
          'Analysis and simulation. Before deploying, the platform analyses the tree for structures that are technically valid but almost always a mistake: two branches of an OR group that overlap and compete for the same output, a branch that can never be true, a modifier whose effect is masked by a sibling. And the Simulator runs the tree against hand-drawn curves, with invented states for the rest of the variables, and shows the output second by second. The Simulator’s evaluator is the same one that reasons about the tree in the cloud, so it answers the same question the hardware will answer.',
        ],
      },
      {
        p: 'And three habits the manual recommends when building the tree: put critical overrides at the top level, so they prevail over timed cycles; make each oscillator’s windows mutually exclusive, to avoid overlaps that produce erratic pulses; and, when combining different behaviours, isolate each branch with mutually exclusive conditions.',
      },
      { h: 'Crop steering, read as a tree' },
      {
        p: 'The sensor-guided irrigation template — crop steering, a common case in precision growing — is the best example that the pieces compose, and that the platform integrates what each industry already uses: here, a reference substrate probe commanding a pump. It is a template, so you set it up with a form. But what it generates is an ordinary tree, and you can open it in the advanced editor to see the whole thing. Crop steering is described in four phases:',
      },
      {
        steps: [
          { k: 'P0', title: 'Phase 0', text: 'A period with the lights on where the substrate dries naturally; the plants are awake and transpiring.' },
          { k: 'P1', title: 'Phase 1', text: 'Incremental irrigation with small shots that gradually raise the moisture until it reaches the target.' },
          { k: 'P2', title: 'Phase 2', text: 'Starts when the moisture crosses the desired threshold; the system irrigates at short intervals to hold the target moisture.' },
          { k: 'P3', title: 'Phase 3', text: 'The substrate is left to dry before the night to promote root growth.' },
        ],
      },
      {
        p: 'The form asks for: the substrate moisture variable (for instance the volumetric water content of a TEROS 12), the target moisture, how it activates (with the light, with an optional delay for phase 0, or by schedule), the on and off duration of the phase 1 pulses, and for phase 2 the pulses plus a dryback percentage. A concrete example: target 50 %, phase 1 with 2-minute pulses every 10, phase 2 with 30-second pulses every 30 minutes and a 10 % dryback.',
      },
      {
        chart: 'cropsteer',
        labels: ['Substrate (% VWC)', 'target 50 %', 'floor 45 %', 'P0', 'P1', 'P2', 'P3', 'Light', 'Irrigation pump'],
        caption: 'One day with those values: phase 1 raises the substrate in pulses, phase 2 holds it between the floor and the target, phase 3 lets it dry. Illustrative series.',
      },
      { p: 'This is what the template generates with those values, activated by the light:' },
      {
        tree: {
          kind: 'out',
          label: 'Irrigation pump · Sector 1',
          children: [
            {
              kind: 'or',
              label: 'One branch is enough',
              children: [
                {
                  kind: 'osc',
                  label: 'Phase 1 · 120 s on / 480 s off',
                  children: [
                    {
                      kind: 'and',
                      label: 'All conditions',
                      children: [
                        {
                          kind: 'and',
                          label: 'Activation',
                          children: [
                            { kind: 'cond', label: 'Light', op: 'On', sub: 'with phase 0, behind a delay' },
                            { kind: 'cond', label: 'Substrate ≤ 50.0 %', sub: 'not yet at the target' },
                          ],
                        },
                        {
                          kind: 'inv',
                          label: 'While it has not reached it today',
                          children: [reachedToday('“Reached today”', 'Substrate ≥ 50.0 %', 'Light', 'Off')],
                        },
                      ],
                    },
                  ],
                },
                {
                  kind: 'osc',
                  label: 'Phase 2 · 30 s on / 1770 s off',
                  children: [
                    {
                      kind: 'and',
                      label: 'All conditions',
                      children: [
                        {
                          kind: 'and',
                          label: 'Activation',
                          children: [
                            { kind: 'cond', label: 'Light', op: 'On' },
                            {
                              kind: 'mem',
                              label: '“There was dryback”',
                              children: [
                                { kind: 'cond', label: 'Substrate ≤ 45.0 %', sub: 'target minus 10 %' },
                                { kind: 'cond', label: 'Substrate ≥ 50.0 %' },
                              ],
                            },
                          ],
                        },
                        reachedToday('“Reached today”', 'Substrate ≥ 50.0 %', 'Light', 'Off'),
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        caption: 'The template’s complete tree: two oscillators, three memories, an inverter, groups and comparisons. Best read from the bottom up.',
      },
      {
        p: 'The “reached today” memory switches on the first time the substrate crosses the target and does not switch off until the lights go off. It is the day’s clock: it remembers whether phase 1 has already done its job.',
      },
      {
        p: 'The phase 1 branch pulses while the light is on, the substrate is below the target and that memory is off, that is, while it has not reached it today. As soon as the substrate touches 50 %, the memory switches on, the inverter negates it, and phase 1 is inhibited for the rest of the day. When the lights go off the memory resets and phase 1 re-arms for tomorrow. A phase that runs once a day, without a counter or a date: just a memory with the right reset.',
      },
      {
        p: 'The phase 2 branch uses two memories. The first is the same “reached today”, this time not inverted: phase 2 cannot start before phase 1 has finished. The second, “there was dryback”, is a hysteresis band identical to the extractor’s in the first example: it arms when the substrate drops below the floor (target minus the 10 % dryback, 45 %) and disarms when it goes back above the target. Between 45 and 50 it keeps the last thing it decided. So phase 2 only irrigates after a real dry-down, and stops irrigating as soon as it recovers the target.',
      },
      { p: 'And phase 3 is not a node. It is what happens when the lights go off: no branch has activation, the pump does not start again, and the substrate dries through the night.' },
      { h: 'Closing' },
      {
        p: 'Nothing in that tree is special. It is two oscillators, three memories, an inverter, a few groups and a few comparisons, the same pieces you can drag in the editor. The template arranges them for one industry’s known case; when the case is another — a ventilation, a dosing, a climate control — you arrange them yourself with the same pieces, or describe them to the Agent and review what it drew.',
      },
      {
        p: 'What runs on the device is exactly what you see on the canvas, what the Simulator tested and what the assistant reads the next time you ask it for a change. One logic, in four places. That is the point.',
      },
      { cta: { to: blogPostPath(SLUG.panels), label: 'Continue with panels' } },
    ],
  },
  {
    slug: SLUG.panels,
    level: 'intermediate',
    date: '2026-09-16',
    minutes: 9,
    title: 'One team, several panels: three perspectives on the same operation',
    lede: 'How a team builds different panels from the same data: one for right now, one for consumption and one for how each cycle is going.',
    body: [
      {
        p: 'A panel is a view built from widgets that read data from the variables. None is mandatory: you can have several panels at once, each with a different perspective on the same operation. That sentence opens the manual’s panels page, and it sums up a design decision.',
      },
      {
        p: 'The most common way to build a panel is by variable type: temperatures here, humidities here, outputs here. The useful way is by question. If the question is “now”, a gauge; if it is “what happened”, a dynamics chart; if it is “how much”, an accumulator; if it is “what to attend to”, alarms or tasks. A team does not have one question: whoever is on the floor, whoever pays the bills and whoever answers for each lot ask different things, at different moments, from different screens.',
      },
      {
        p: 'Panels belong to the organisation. What one member creates is available to everyone else. So the right question is not “which is the panel”, but “which are the three or four panels this team needs”.',
      },
      { h: 'The pieces' },
      { p: 'Growcast ships fifteen widget types. The manual groups them by the question they answer.' },
      {
        ul: [
          'Current state: analogue gauge (current value with range and colour zones, with optional alarm lines), live output (whether an output is active now, how long it has been on, its percentage of time on and its consumption in the period) and hardware status (the tree of devices and modules with their connection and alarms, as an illustration or as a list).',
          'Temporal: dynamics (one or several variables charted over time) and last activations (a chronological list of an output’s state changes).',
          'Consumption: accumulator (the accumulated total of a variable in the period; for outputs with an operating characteristic, kWh, litres or doses) and supply consumption (bars or a table per supply according to the tasks carried out).',
          'Traceability: cycle Gantt, cycle comparison (cards or radar, aligned by production day) and cycle monitor (the card of an environment’s active cycle).',
          'Operation: active alarms with an acknowledge button, tasks in a kanban and a mini calendar.',
          'Forecast: a one-hour forecast of a variable, in demo mode today.',
        ],
      },
      {
        p: 'The widgets that look back have their own period: 1, 12 or 24 hours. The traceability and supply consumption widgets do not look at a period but at a cycle: they aggregate what happened since the lot entered the environment. The grid has twelve columns on desktop, eight on tablet and two on phone, and each widget’s size is saved separately for the three, so it pays to review the panel at the width it will be looked at.',
      },
      { p: 'With that, three panels.' },
      { h: 'Panel 1: “Now”, for whoever is on the floor' },
      {
        p: 'Whoever uses it is standing, phone in hand. They open it twenty times a day and each time have a single question: is anything wrong? They have to read the answer in two seconds and get back to what they were doing.',
      },
      {
        board: { name: 'Now · Environment 3', range: 'Live', edit: 'Edit', widgets: BOARD_NOW },
        caption: 'Seven widgets and a single question: the hardware, two analog gauges, the alarms, the dynamics with the activations and two digital gauges.',
      },
      { p: 'The widgets, in reading order:' },
      {
        ul: [
          'Hardware status, at the very top. One glance says whether the device and each module are online. If a module is down, none of the numbers beside it is valid, so this is the first reading.',
          'Two or three analog gauges: temperature, humidity, CO₂ or substrate moisture. Each shows the current value, the period’s minimum, average and maximum, and its curve with the alarm line drawn where it fires.',
          'A dynamics chart with analog and digital variables: temperature, humidity, CO₂ and an output’s state on the same axis. It is where the activations are seen in context: when the equipment acted and what the variable did next.',
          'Active alarms, filtered to this environment, with the acknowledge button. It sounds once, clearly, and stays pending until someone acknowledges it. The normal state is an empty card.',
          'Digital gauges for the ventilation and the pump. On or off now, since when, and how long they were on today. It is the widget that confirms the automation did what it had to do.',
        ],
      },
      {
        p: 'What this panel does not have is as important as what it has. No 24-hour dynamics, no consumption, no cycle comparison. All of that answers “what happened”, and on the floor the question is “what is happening”. The manual says it in one line: aim for 6 to 8 widgets per panel and create several panels rather than a giant one.',
      },
      {
        p: 'On the phone the grid has two columns: hardware status and outputs take the full width and gauges go two by two. It pays to arrange that order from the phone itself, because the small-screen size is saved separately.',
      },
      { h: 'Panel 2: “How much”, for whoever pays the bills' },
      {
        p: 'This one is looked at by the owner, or whoever keeps the costs, from a desk, once a day or when a cycle closes. They do not care whether the extractor is on now. They care how many hours it was on, how much water went through the pump and how much supply was applied, and whether that matches what was bought.',
      },
      {
        board: { name: 'How much · Environment 3', range: 'Last 24 h', edit: 'Edit', widgets: BOARD_HOWMUCH },
        caption: 'Two sources of consumption deliberately side by side: what the hardware derived and what the team recorded in tasks.',
      },
      { p: 'The widgets:' },
      {
        ul: [
          '24-hour digital gauges on climate control, ventilation, the pump and the dehumidifier, with the operating characteristic set on each output. Each shows how long it was on in the day and the consumption that implies: time on multiplied by nominal power gives kWh; by flow rate, litres. Without a meter in the board.',
          'Read by the percentage of time on and not by the current state. A dehumidifier on 80 % of the day is a question about the environment’s envelope, not about the dehumidifier.',
          'Supply consumption in table view, product and amount, filtered by task type and by environment. It aggregates the completed tasks of the active cycle: the water recorded in each wash or irrigation, and the supplies applied in treatments, disinfection and cleaning, computed from each task’s dose and volume.',
          'A 24-hour dynamics chart of the variable that costs most to hold, for instance humidity. Seeing the daily profile next to the dehumidifier’s hours shows whether the problem is the unit or a door left open.',
        ],
      },
      {
        p: 'There are two sources of consumption on this panel, and it is worth having them together on purpose. The digital gauge derives consumption from the hardware: time on multiplied by the characteristic. Supply consumption takes it from what the team recorded in tasks. When the litres the pump delivered according to the gauge do not match the litres recorded in the tasks, it is one of two things: a task that was not recorded, or a flow rate on file that is no longer the real one. Both are worth discovering, and this panel discovers them on its own.',
      },
      {
        p: 'For the week’s or the month’s total, the place is not the panel but the lot and cycle reports, which condense the same sensor, task and consumption statistics over a closed period. The panel answers “how much today”; the report answers “how much in total”.',
      },
      { h: 'Panel 3: “How is each cycle going”, for the head of production' },
      {
        p: 'Whoever uses it answers for lots, not for environments. They look at it every day, but not on the floor: in the office, with time to compare. Their question is whether this cycle is going like the best one they had, and whether the planned work is getting done.',
      },
      {
        board: { name: 'Cycles', range: 'Active cycle', edit: 'Edit', widgets: BOARD_CYCLES },
        caption: 'The same sensors, the same outputs and the same tasks, read by lot and not by environment.',
      },
      { p: 'The widgets:' },
      {
        ul: [
          'Cycle Gantt by environment, at the top. Each bar is a lot in an environment, with its stage, its production day and its estimated duration. It is the season’s map in one row.',
          'Cycle comparison in radar view. The active cycle against a reference cycle, aligned by production day and not by calendar date. The radar shows in which variables the shape departs, and the similarity score sums it up in a number from 0 to 100. After a bad result, “where did we drift from the good cycle?” is answered by looking at the figure.',
          'Cycle monitor per environment, one for each active one. The active cycle’s card with its lot, its production day, its tasks and its recent alerts.',
          'Tasks in a kanban, filtered to the environment. Pending, in progress, completed, draggable. Here you see whether the plan of applications and checks is being followed and what was left undone.',
          'The week’s calendar, for the environment’s daily rhythm.',
        ],
      },
      { p: 'None of these widgets would make sense on panel 1, and none of panel 1’s adds anything here. They are the same sensors, the same outputs and the same tasks, read from another place.' },
      { h: 'Shared mechanics' },
      { p: 'The three panels rest on the same infrastructure.' },
      {
        ul: [
          'Live values reach the browser over MQTT, without polling: a gauge changes when the variable changes, and when the device disconnects the hardware status shows it on its own.',
          'History has two levels. The last 24 hours are kept at one record per minute; earlier data as 15-minute averages in historical storage. A one-hour dynamics chart and a sixty-day cycle comparison query different layers, and long queries align their windows by day to reuse results.',
          'Permissions are by role. Any member of the organisation sees the panels; the operating role edits widgets; the administrator creates panels, chooses which opens by default and deletes them. The current-state, temporal and hardware-consumption widgets are in every plan; cycle, task, supply and forecast widgets require the PRO plan.',
          'Panels can also be created from outside. Growcast’s MCP server exposes the same operation: a connected assistant can create an environment’s standard panel (cycle monitor, its alarms, one gauge per sensor and one live output per actuator) in a single call, or receive an explicit list of widgets and arrange them on the grid. Asking for “a consumption panel for environment 2 with climate-control and pump accumulators” is a valid way to build panel 2.',
        ],
      },
      { h: 'Closing' },
      {
        p: 'A panel with twenty widgets answers no question quickly. Three panels with six or seven each answer three. Whoever is on the floor opens theirs and knows whether anything is wrong. The owner opens theirs in the morning and knows what the day cost. The head of production opens theirs and knows whether this cycle looks like the good one.',
      },
      { quote: 'The data is the same. What changes is the question, and the panel is the shape of the question.' },
      { cta: { to: SOFTWARE_PATH, label: 'See the platform' } },
    ],
  },
  {
    slug: SLUG.alarms,
    level: 'intermediate',
    date: '2026-09-18',
    minutes: 9,
    title: 'Alarms worth hearing: ranges, thresholds and notices that do not tire',
    lede: 'How to combine a range and a threshold so the screen warns first and the phone rings only on an overrange, why nobody is notified of their own action, and what to do about agents and connections that flicker.',
    body: [
      {
        p: 'An alarm that rings all day stops being an alarm. The manual says it plainly: too many alarms are worse than none, because the team grows numb and lets the important ones through. If everything is critical, nothing is.',
      },
      {
        p: 'This note is about the real time of an operation: what is measured, what fires, what is recorded and, above all, what reaches whose phone. It comes down to four decisions: which values the alarms sit on, which ones are seen and which ones ring, who receives what, and how long to wait before telling anyone.',
      },
      { h: 'Event, alarm and notification are not the same thing' },
      {
        p: 'Three things are usually treated as one, and it helps to pull them apart.',
      },
      {
        ul: [
          'An event is something that happened and was recorded: a device connected, someone set an output to manual, an automation was applied, a task was completed. All of it goes to Activity, a single chronological list of what it was, when, and who did it.',
          'An alarm watches a variable against a value. When the condition holds it fires, it is recorded, and it waits for someone to acknowledge it. Acknowledging leaves a record that someone read it; it does not fix the cause.',
          'A notification is the notice that leaves the platform towards a person, by e-mail, Telegram or push. Each user picks their channels and the events they want to hear about.',
        ],
      },
      {
        p: 'The usual mistake is to create an alarm and assume it has to ring. It does not. An alarm can exist only to be seen, and that distinction is what makes a notice system that does not wear people down.',
      },
      { h: 'The right values' },
      {
        p: 'An analog alarm comes in three types: above a threshold, below a threshold, or out of a range. For digital variables it is defined by the expected state: if the output should be On and shows Off, the alarm fires, or the other way round.',
      },
      {
        p: 'An alarm value is not the working value. An alarm set on the setpoint fires with every normal swing of the control, several times an hour, and within a week nobody looks at it. The right value comes from the history: the dynamics of the variable over a good week show how far it goes on its own, and the alarm sits outside that. Configured alarms are drawn on the variable’s charts at their trigger value, so a look at the curve tells how many times it would have crossed.',
      },
      {
        p: 'The manual adds two criteria: thresholds per environment rather than global ones, and few, well chosen alarms. And one diagnostic sign: acknowledging the same alarm again and again means the threshold is badly calibrated or the problem is structural.',
      },
      { h: 'Range plus threshold: the overrange' },
      {
        p: 'A single value forces a choice between hearing too late and hearing too much. The way out is two alarms on the same variable, one of each type, sent to different places.',
      },
      {
        steps: [
          { k: '01', title: 'Range', text: 'Outside 22 – 27 °C. This is the band the variable should live in. Leaving it is a deviation: worth seeing, not worth waking anyone.' },
          { k: '02', title: 'Threshold', text: 'Above 30 °C, beyond the range. That is an overrange: the control is no longer enough and someone has to act.' },
          { k: '03', title: 'Notifications', text: 'In My account > Notifications, under Alarms, "out of range" is unchecked and the thresholds stay checked. The range still exists; it just stops ringing.' },
        ],
      },
      {
        chart: 'overrange',
        labels: ['Temperature · °C', 'Range 22 – 27 °C', 'Threshold 30 °C', 'Out of range · seen on screen', 'Overrange · the phone rings'],
        caption: 'One day with three range exits and one overrange. The screen flagged all four; the phone rang once.',
      },
      {
        p: 'The result is two levels. Leaving the range is a visual alert: it shows in the panel’s alarms widget, on the indicator’s curve, in Activity and on the menu badge. The overrange is what makes the phone ring. And because it rings rarely, when it rings it gets answered.',
      },
      {
        p: 'When both ends are critical the scheme is the same with two thresholds: one above and one below, both outside the range.',
      },
      {
        p: 'The filter belongs to each user, not to the organization. Someone on the floor may want ranges on the phone as well; someone overseeing several plants, only overranges. The alarm is the same and each person decides how much to hear. With every channel off nothing arrives, but alarms keep being recorded in Activity.',
      },
      { h: 'Nobody is notified of what they did' },
      {
        p: 'Self-notifications are off by design. When someone sets an output to manual and turns it on, the rest of the team subscribed to that event gets the notice. That person does not: they just did it, they know, and a phone that rings for one’s own actions teaches its owner to ignore it.',
      },
      {
        p: 'The rule covers events that have an author: commanding an output, applying an automation, creating, editing or deleting an alarm, adding a device. Alarms and connection events have no author, so they reach everyone who has them checked.',
      },
      {
        table: {
          head: ['What happened', 'Who did it', 'Who is notified'],
          rows: [
            ['An output went to manual, On', 'A person on the team', 'The rest of the team'],
            ['An automation was applied', 'An assistant on that person’s account', 'The rest of the team; not that person'],
            ['An automation was applied', 'An assistant on its own account', 'The whole team'],
            ['An alarm fired', 'Nobody: it has no author', 'Everyone with that type checked'],
            ['A device disconnected', 'Nobody: it has no author', 'Everyone, after each one’s delay'],
          ],
        },
      },
      { h: 'Agents, on their own account' },
      {
        p: 'The second and third rows of the table are the reason for this section. Growcast exposes an MCP server, so an AI assistant can read what the app shows and also act: create tasks, create alarms, command outputs, apply automations. If that assistant connects with a person’s account, to the platform it is that person. Whatever it does on its own does not notify its owner, because nobody is notified of their own actions, and Activity cannot tell the two apart.',
      },
      {
        p: 'The manual recommends the opposite: give the assistant its own Growcast account and invite it to the organization. From then on everything it does is under that account’s name, in Activity, in tasks and in every record. And since it is another user, the whole team is notified when it acts, including whoever set it up. An agent that works alone has to be heard.',
      },
      {
        p: 'Its own account also settles permissions. The assistant works with its account’s role: if that account cannot create a lot, neither can the assistant, and it is best invited with the minimum role it needs. It deletes nothing and manages no users, and hardware actions are flagged so it asks for confirmation before running them. If something goes wrong, removing that account’s access is enough.',
      },
      { h: 'Connections that flicker' },
      {
        p: 'An unstable internet link makes the worst noise of all: disconnected, connected, disconnected, connected. Each flicker lasts seconds and affects nothing, because rules run on the device and keep working without internet, and yet each one can be a notice on the phone.',
      },
      {
        p: 'That is what the disconnection delay is for: in the connection notifications, each user sets how many minutes to wait before being told, from zero to fifteen. When the time is up the platform looks at the state again: if the device is back, nothing is sent. It only reports a disconnection that is still a disconnection.',
      },
      {
        chart: 'blink',
        labels: ['Online', 'Offline', 'No delay · 9 notices', '5 min delay · 1 notice', 'min'],
        caption: 'An hour of an unstable link: four flickers and one real cut. With no delay that is nine notices; with five minutes of delay, one, and it is the one that matters.',
      },
      {
        p: 'The delay is chosen by how long the operation can go unseen, not by how annoying the notice is. Meanwhile the live state is not lost: the hardware status widget shows on its own when a device or a module disconnects.',
      },
      { h: 'Alarms, always in sight' },
      {
        p: 'All of the above takes noise off the phone and puts it on the screen. For that to work the screen has to show it: every panel, whatever question it answers, keeps the alarms in sight.',
      },
      {
        board: { name: 'Environment 3', range: 'Live', edit: 'Edit', widgets: BOARD_WATCH },
        caption: 'Alarms and hardware status at the top, on every panel. The indicators draw the alarm line where it fires.',
      },
      {
        ul: [
          'The active alarms widget, filtered to the panel’s environment, with its acknowledge button. Its normal state is an empty card, which is why a card with text can be read from across the room.',
          'Hardware status next to it. If a module is down none of the numbers on the panel hold, and that has to be seen before the numbers.',
          'Analog indicators with the alarm line drawn on the curve. It shows how close the variable is to the trigger value before it triggers.',
          'The Activity badge in the menu, which adds up unacknowledged alarms and events, orders in progress and pending tasks. When it reaches zero, nothing is waiting.',
        ],
      },
      {
        p: 'Live values reach the browser over MQTT, with no polling: an indicator changes when the variable changes and an alarm shows on the panel when it fires. The visual alert is not a second-class notice: it is the first to arrive.',
      },
      { h: 'Closing' },
      {
        ul: [
          'Values taken from the history, outside the normal swing, per environment.',
          'Range to see, threshold to ring: the range stays out of notifications and the overrange reaches the phone.',
          'Nobody is notified of their own action; that is why each agent works on its own account, with the minimum role.',
          'A disconnection delay that fits the link, so a flicker is not news.',
          'Alarms and hardware status visible on every panel.',
        ],
      },
      { quote: 'The screen warns first. The phone rings only when it has to, and that is why it gets answered.' },
      { cta: { to: SOFTWARE_PATH, label: 'See the platform' } },
    ],
  },
]

// ═══════════════════════════════════════════════════════════════ PT ═══

const NAMES_PT: FigureNames = {
  illustrative: 'Valores ilustrativos.',
}

const PT: Post[] = [
  {
    slug: SLUG.hardware,
    level: 'basic',
    date: '2026-09-14',
    minutes: 7,
    title: 'Medir com hardware próprio, agir com peças simples, conversar com o resto',
    lede: 'Por que o controle confiável de um processo começa no sensor, passa por regras que rodam no equipamento e termina em uma camada com a qual se conversa.',
    body: [
      {
        p: 'Uma operação produz dados o dia inteiro: temperatura, umidade, CO₂, umidade do produto ou do substrato, o estado de cada equipamento. A pergunta não é se esses dados existem, mas se é possível confiar neles o suficiente para deixar que uma regra aja sozinha às três da manhã. Uma planilha e uma tomada inteligente não chegam a isso. Um termômetro que arredonda, também não.',
      },
      {
        p: 'O Growcast foi construído sobre três camadas, e cada uma vale o que vale a de baixo. Hardware próprio que mede bem. Regras simples que agem sobre o medido, dentro do mesmo equipamento. E uma camada de abstração em cima, que se programa ou com a qual se conversa, e que é confiável justamente porque as duas de baixo são chatas e determinísticas.',
      },
      {
        steps: [
          { k: '01', title: 'O dado', text: 'Sensores próprios e sondas de referência de cada indústria, lidos por um dispositivo que registra sozinho. Sem suavizar, sem carga manual.' },
          { k: '02', title: 'A ação', text: 'Regras e alarmes que rodam no equipamento, cada um com seu estado de segurança. Continuam funcionando sem internet.' },
          { k: '03', title: 'A abstração', text: 'Modelos, editor, agente em linguagem natural, simulador e um servidor MCP para o assistente que se preferir.' },
        ],
      },
      { h: 'Camada 1: medir bem, ou nada do resto serve' },
      {
        p: 'Cada leitura é o último valor real, sem suavizar. A temperatura é 28, não «cerca de 28». Esse é o ponto de partida, e só se sustenta se o hardware é próprio e se sabe exatamente o que mede, com que sensor e com que erro.',
      },
      {
        p: 'Um dispositivo Growcast — Growcast, Growcast + ou Growcast Industria — lê módulos sensores e comanda módulos de controle. Um módulo sensor costuma reportar várias variáveis ao mesmo tempo — temperatura, umidade, CO₂, pressão, umidade de substrato, pH e condutividade elétrica, conforme o módulo; os de controle expõem saídas: ventilação, bombas, exaustão, climatização, o que se conectar. Cada módulo é projetado e fabricado com o elemento sensor escolhido pela sua precisão e pela sua estabilidade no tempo, não pelo custo. Um sensor que deriva meio grau por temporada transforma cada limiar em um chute.',
      },
      {
        p: 'E onde uma indústria já tem um sensor de referência, não o reinventamos: nós o integramos. O caso mais claro é o cultivo de precisão, onde a irrigação se decide pelo que acontece no substrato. Para isso o Growcast lê a sonda TEROS 12 da METER Group, que mede conteúdo volumétrico de água, condutividade elétrica e temperatura no mesmo corpo: a sonda que os laboratórios e essa indústria já testaram, e contra a qual todo o resto é comparado. Quando uma regra decide irrigar porque o substrato caiu abaixo de 45 %, esses 45 % vêm de um instrumento no qual a indústria já confia. A mesma lógica vale para qualquer setor: se o instrumento de referência existe, a plataforma o lê como mais uma variável.',
      },
      {
        ul: [
          'Precisão e estabilidade do elemento sensor antes do custo: a regra que roda às três da manhã vale o que vale a leitura.',
          'Sondas de referência onde existem, integradas como qualquer outra variável.',
          'Um módulo reporta cada uma das suas variáveis com sua unidade, sua faixa e seu tipo. Um módulo novo é visto, plotado, alarmado e automatizado no mesmo dia em que é conectado.',
        ],
      },
      {
        p: 'Tudo o que entra ou sai do equipamento é representado igual: como uma variável com unidade, faixa e tipo, analógica ou digital. Essa abstração única é o que permite que uma sonda e uma bomba sejam tratadas com as mesmas ferramentas, sem uma tela sob medida.',
      },
      {
        p: 'O registro é automático. As últimas 24 horas ficam com um dado por minuto; o histórico mais antigo é guardado como médias de 15 minutos. Não há carga manual e não há um «acho que ontem estava em 65».',
      },
      {
        p: 'Dois detalhes de infraestrutura. Cada dispositivo tem seu próprio certificado e uma política que limita em quais canais pode publicar: o equipamento de uma organização não pode ver nem escrever o de outra, e isso é aplicado na camada de transporte, não só na aplicação. E cada saída digital pode levar uma característica operacional — potência nominal, vazão, dose — com a qual o sistema aproxima o consumo sem medidor: o tempo ligado vezes a característica dá kWh ou litros.',
      },
      { h: 'Camada 2: regras que rodam no equipamento' },
      {
        p: 'Agir é comunicar-se, não apertar um botão. Quando se dá uma ordem pelo app não se está tocando a saída: está-se falando com o dispositivo. A ordem viaja, o dispositivo a executa e só então a confirma. Em Atividade vê-se cada ação com seu estado, e sabe-se se realmente chegou.',
      },
      {
        p: 'As regras seguem a mesma lógica, com uma diferença: vivem no hardware. Uma automação é montada na nuvem, compilada para um formato compacto e enviada ao dispositivo, que a avalia no seu próprio ciclo de controle. Se a internet cair, a regra continua rodando. Quando a conexão volta, estados e eventos são sincronizados. A nuvem serve para enviar regras novas e mostrar o que acontece, não para decidir a cada segundo.',
      },
      {
        p: 'Os alarmes funcionam igual: são avaliados no equipamento, disparam um evento quando uma variável sai do seu limiar ou da sua faixa, e esse evento chega por push, Telegram ou e-mail. Soa uma vez, com clareza, e fica pendente até que alguém o reconheça. O estado normal é silêncio.',
      },
      { p: 'Para montar uma regra não é preciso começar do zero. Os casos conhecidos já estão resolvidos como modelos: escolhe-se a saída, preenche-se um formulário e salva-se. O catálogo traz nove:' },
      {
        ul: [
          'Por variável: liga uma saída conforme o valor de outra variável, maior ou menor que uma referência.',
          'Acionamento programado: liga e desliga dentro de uma faixa horária.',
          'Intervalos múltiplos: até 8 horários no dia, cada um com sua duração, nos dias escolhidos.',
          'Temporizador cíclico: tanto tempo ligado e tanto desligado, repetido ao longo do dia.',
          'Multifaixa: a mesma variável com outra referência conforme o horário, até 6 faixas.',
          'Por pulsos: acionamentos curtos, repetidos.',
          'Superciclo: ciclos de liga e desliga que duram mais de 24 horas.',
          'Irrigação: pulsos em duas fases, a partir de um horário ou junto com a luz.',
          'Irrigação com sensor: pulsos guiados pela umidade do substrato.',
        ],
      },
      { p: 'Assim se vê um, o temporizador cíclico: quanto tempo ligado e quanto desligado, a partir de que hora e quantas vezes por dia, em quais dias, e se além disso deve ser cumprida uma condição sobre uma variável.' },
      {
        template: CYCLE_PT,
        caption: 'O temporizador cíclico do catálogo: 30 minutos ligado e 10 desligado a partir das 08:00, 15 vezes por dia, só se o CO₂ superar a referência. Valores ilustrativos.',
      },
      {
        p: 'As regras que dependem de um sensor declaram também um estado seguro: em que fica a saída se esse sensor parar de reportar. É a decisão mais importante de uma regra, porque é a que roda justamente quando algo falhou.',
      },
      {
        p: 'O controle manual convive com as regras: se uma saída for comandada à mão, a automação retoma o controle na próxima vez em que sua condição for cumprida. Para bloqueá-la, pausa-se a partir da sua ficha.',
      },
      { h: 'Camada 3: a camada que se programa ou com a qual se conversa' },
      { p: 'Sobre essas duas camadas se apoia todo o resto, e por isso todo o resto pode se permitir ser flexível.' },
      {
        p: 'Os modelos não são caixas fechadas: o que cada um monta pode ser aberto depois no editor avançado. E quando o caso não cabe em nenhum, é ali que se escreve uma regra sob medida, à mão ou descrevendo-a em palavras ao Agente, que a monta. Antes de enviá-la ao equipamento, o Simulador a testa contra curvas inventadas. A nota de automações avançadas conta isso em detalhe.',
      },
      {
        p: 'E há uma camada a mais, do lado de fora. O Growcast expõe um servidor MCP, o padrão com o qual uma aplicação abre seus dados e suas ações a uma IA. Conecta-se Claude, ChatGPT ou Gemini e trabalha-se conversando: lê ambientes, variáveis com seu valor atual e seu histórico, lotes, ciclos, tarefas e o manual do usuário; escreve tarefas, lotes, alarmes e automações. Trabalha com sua própria conta e seu próprio papel, então em Atividade distingue-se o que o assistente fez do que cada pessoa fez. As ações sobre hardware vão marcadas para que peça confirmação, e exigem um dispositivo conectado.',
      },
      { p: 'Com tempo suficiente, essa camada permite operar o processo a partir de uma conversa. Sem tempo, permite pedir «a bomba 10 minutos às 8» e revisar a regra que ele montou.' },
      { h: 'O que significa para o controle de um processo' },
      {
        p: 'Um exemplo curto. Às 03:10 a umidade de um ambiente cai abaixo da faixa definida. A automação do umidificador o vê no equipamento e age em segundos, sem esperar a nuvem. O alarme dispara um único evento e chega ao celular de quem está de plantão. De manhã, o painel mostra a dinâmica da noite com o momento exato em que saiu e em que voltou. E se alguém perguntar ao assistente o que aconteceu, ele lê o mesmo histórico e conta.',
      },
      {
        chart: 'night',
        labels: ['UR (%)', 'faixa 55 – 65 % UR', 'alarme 03:10', 'Umidificador', 'voltou 03:40'],
        caption: 'A noite vista do painel pela manhã: a saída da faixa, a resposta do equipamento e o retorno. Série ilustrativa.',
      },
      {
        p: 'Nada nessa cadeia depende de alguém ter ficado acordado. Depende de o dado ser real, de a regra rodar onde está o sensor, e de a camada de cima ter algo confiável para ler.',
      },
      {
        p: 'As duas notas seguintes entram em detalhe nas ferramentas mais usadas sobre essas camadas: o construtor de automações avançadas, com o crop steering como exemplo completo, e os painéis, com três perspectivas diferentes sobre a mesma operação.',
      },
      { cta: { to: blogPostPath(SLUG.automations), label: 'Seguir com as automações' } },
    ],
  },
  {
    slug: SLUG.automations,
    level: 'advanced',
    before: SLUG.hardware,
    date: '2026-09-15',
    minutes: 10,
    title: 'Lógica sob medida: automações avançadas e o caso do crop steering',
    lede: 'Como o construtor de automações do Growcast expressa qualquer lógica de controle com oito peças, quais proteções o cercam e como se lê o crop steering como árvore.',
    body: [
      {
        p: 'A maioria dos controladores oferece duas ferramentas: um temporizador e um acionador por limiar. Com isso resolvem-se uma luz e um exaustor. Não se resolve «ventilar só quando fora está mais frio que dentro, nunca com umidade alta, e esperar dez minutos antes de ligar», nem «irrigar até chegar a um nível e depois mantê-lo com pulsos curtos cada vez que baixar 10 %». Esse tipo de regra não é exótico: é o dia a dia de um processo bem conduzido.',
      },
      {
        p: 'O construtor de automações do Growcast parte de outra ideia. Uma automação é uma árvore de peças que respondem verdadeiro ou falso, e o valor da raiz é o estado de uma saída. Se é possível descrever como o processo deveria se comportar, a árvore pode expressar. O temporizador e o acionador são duas árvores pequenas, não o teto.',
      },
      { h: 'Uma árvore, uma saída' },
      { p: 'As peças vêm em duas famílias, as mesmas nas quais o editor separa o menu de adicionar nó. As condições perguntam algo e respondem verdadeiro ou falso:' },
      {
        ul: [
          'Condição ambiental: compara uma variável com um valor e é verdadeira enquanto a comparação se cumprir. O valor pode ser fixo ou pode ser outra variável, com uma diferença opcional.',
          'Faixa horária: verdadeira dentro do intervalo definido, com os dias da semana que se escolher.',
          'Média: faz a média de 2 a 5 variáveis analógicas do mesmo dispositivo e compara essa média com uma referência.',
          'Grupo: junta condições com E (todas precisam se cumprir) ou com OU (basta uma). De 2 a 8 por grupo.',
        ],
      },
      { p: 'Os modificadores não perguntam nada: pegam o resultado que chega até eles e o transformam antes de alcançar a saída:' },
      {
        ul: [
          'Oscilador: enquanto sua condição estiver ativa, pulsa: tantos segundos ligado e tantos desligado. Mínimo de 5 segundos por fase.',
          'Retardo: atrasa o acionamento, e só o acionamento. Quando a condição deixa de se cumprir, a saída desliga na hora. Entre 5 segundos e 6 horas.',
          'Memória: fica ativa mesmo que sua condição deixe de se cumprir, até que o sinal de reset a desligue. Se ambos chegarem juntos, o reset ganha.',
          'Inversor: devolve o contrário da sua condição.',
        ],
      },
      {
        p: 'A árvore é montada na nuvem, compilada para um formato compacto e enviada ao dispositivo, que a avalia no seu próprio ciclo de controle. Por isso cada peça pede uma versão mínima de firmware. Se o equipamento estiver atrás, a plataforma rejeita a regra ao salvar e diz qual peça não pode rodar.',
      },
      {
        table: {
          head: ['Peça', 'Firmware mínimo'],
          rows: ['Oscilador', 'Retardo', 'Inversor', 'Memória', 'Média e referência dinâmica'].map((r, i) => [r, FIRMWARE[i]]),
        },
      },
      { h: 'Exemplo 1: um exaustor com histerese' },
      {
        p: 'Quer-se que o exaustor ligue quando a temperatura passar de 28 °C e que não desligue até baixar de 25 °C. Um acionador por limiar não sabe fazer isso: com um só valor, a saída vibra em torno de 28.',
      },
      { p: 'Não há um nó «histerese». Há uma memória, e a histerese é o que uma memória faz quando seu set e seu reset são duas comparações diferentes sobre a mesma variável:' },
      {
        tree: {
          kind: 'out',
          label: 'Exaustor · Ambiente 1',
          children: [
            {
              kind: 'mem',
              label: 'Conserva a última coisa que decidiu',
              children: [
                { kind: 'cond', label: 'Temperatura ≥ 28,0 °C' },
                { kind: 'cond', label: 'Temperatura ≤ 25,0 °C' },
              ],
            },
          ],
        },
        caption: 'Duas comparações sobre a mesma variável e uma memória entre elas: isso é uma histerese.',
      },
      {
        chart: 'hysteresis',
        labels: ['°C', 'set ≥ 28', 'reset ≤ 25', 'Só limiar 28 °C', 'Memória'],
        caption: 'A mesma temperatura, duas saídas: o limiar sozinho comuta a cada oscilação da leitura; a memória liga uma vez e desliga uma vez. Série ilustrativa.',
      },
      {
        p: 'Entre 25 e 28 a memória conserva a última coisa que decidiu. Se vinha ligada, continua ligada; se vinha desligada, continua desligada. E se por alguma razão os dois sinais coincidirem, o reset ganha: na dúvida, o exaustor desliga. Essa prioridade não é um detalhe de implementação, é o que torna a peça honesta. Sabe-se exatamente o que acontece no caso raro, porque está escrito.',
      },
      { h: 'Exemplo 2: desumidificar à noite, e só se a bomba não estiver funcionando' },
      {
        p: 'Agora uma regra com três condições que se cruzam. Desumidificar só entre 22:00 e 06:00, só se a umidade relativa estiver acima de 65 %, e nunca enquanto a bomba estiver ligada, porque o pico de umidade que uma lavagem ou uma irrigação deixa é esperado e não vale a pena persegui-lo.',
      },
      {
        tree: {
          kind: 'out',
          label: 'Desumidificador · Ambiente 1',
          children: [
            {
              kind: 'delay',
              label: 'Esperar 120 s',
              sub: 'atrasa só o acionamento',
              children: [
                {
                  kind: 'and',
                  label: 'Todas as condições',
                  children: [
                    { kind: 'time', label: '22:00 – 06:00', sub: 'todos os dias' },
                    { kind: 'cond', label: 'Umidade ≥ 65,0 % UR' },
                    {
                      kind: 'inv',
                      label: 'O contrário da sua condição',
                      children: [{ kind: 'cond', label: 'Bomba', op: 'Ligada', sub: 'estado de outra saída' }],
                    },
                  ],
                },
              ],
            },
          ],
        },
        caption: 'Uma faixa horária, um limiar e o estado de outra saída invertido, com um retardo no topo.',
      },
      {
        p: 'Três coisas para ler aí. Primeiro, a condição sobre a bomba é uma comparação com outra saída, não com um sensor: uma saída digital também é uma variável, e seu estado pode ser usado como entrada de outra regra. Segundo, o inversor converte «bomba ligada» em «bomba desligada» sem precisar de um nó especial. Terceiro, o retardo de 120 segundos faz com que abrir uma porta por um momento não dispare o equipamento: a umidade tem que se manter dois minutos acima do limiar. E como o retardo atrasa só o acionamento, assim que a umidade baixa o desumidificador desliga sem esperar.',
      },
      {
        p: 'Um detalhe que a plataforma resolve sozinha: uma faixa que cruza a meia-noite não se monta igual a uma que não cruza. De 06:00 a 14:00 é preciso cumprir as duas pontas ao mesmo tempo; de 22:00 a 06:00 basta uma. Escreve-se o de e o até, e a árvore correta é gerada sozinha.',
      },
      { h: 'Exemplo 3: comparar com outra variável' },
      {
        p: 'Uma condição ambiental pode ser comparada com um valor fixo ou com outra variável, com uma diferença opcional. «Que a temperatura externa esteja pelo menos dois graus abaixo da interna» é uma só condição, e se mantém sozinha mesmo que o clima mude. Se o interior é medido por três sondas, a média as junta e compara a média com a referência. Regras relativas como esta são o que separa um controlador de um sistema que entende que o ambiente está dentro de um clima que também muda.',
      },
      {
        tree: {
          kind: 'out',
          label: 'Ventilação · Depósito 3',
          children: [
            {
              kind: 'and',
              label: 'Todas as condições',
              children: [
                { kind: 'cond', label: 'Temperatura externa < temperatura interna − 2 °C', sub: 'referência dinâmica: outra variável mais uma diferença' },
                { kind: 'avg', label: 'Média de 3 sondas internas > 18 °C', sub: 'do mesmo dispositivo' },
                { kind: 'cond', label: 'Umidade externa < 70 % UR' },
                { kind: 'time', label: '22:00 – 08:00', sub: 'todos os dias' },
              ],
            },
          ],
        },
        caption: 'Uma regra relativa: o depósito é ventilado quando fora está mais frio que dentro e o produto ainda está morno, não em uma hora fixa.',
      },
      { h: 'Proteções' },
      { p: 'Uma árvore que pode expressar qualquer coisa também pode expressar um erro. As proteções cercam a árvore em quatro camadas, todas reais.' },
      {
        ul: [
          'Estado de segurança. Cada condição ambiental define o que devolve quando a variável não está disponível, por exemplo se o sensor parou de reportar. É a decisão mais importante da árvore, porque é a que roda justamente quando algo deu errado. Uma bomba que depende de um sensor de nível deveria falhar desligada. Um exaustor de emergência, provavelmente ligado.',
          'Proteção de saída. À margem da lógica, cada automação pode levar uma proteção de entre 5 e 3599 segundos que impede a saída de mudar de estado com mais frequência que isso. É o seguro para um relé ou um compressor que não deveria comutar a cada dez segundos mesmo que a árvore peça.',
          'Os limites do equipamento. A lógica roda no dispositivo, então tem que caber na sua memória. Um grupo admite entre 2 e 8 condições, a árvore chega a 16 níveis de aninhamento, e o peso total da árvore é calculado contra a capacidade real do firmware antes de enviá-la. Se passar, a plataforma avisa ao salvar e é preciso simplificar. Uma árvore que não cabe nunca chega ao equipamento pela metade.',
          'Análise e simulação. Antes de implantar, a plataforma analisa a árvore em busca de estruturas que tecnicamente são válidas mas quase sempre são um erro: dois ramos de um grupo OU que se sobrepõem e competem pela mesma saída, um ramo que nunca pode ser verdadeiro, um modificador cujo efeito fica tapado por um irmão. E o Simulador roda a árvore contra curvas desenhadas à mão, com estados inventados para o resto das variáveis, e mostra a saída segundo a segundo. O avaliador do Simulador é o mesmo que raciocina sobre a árvore na nuvem, então responde à mesma pergunta que o hardware vai responder.',
        ],
      },
      {
        p: 'E três hábitos que o manual recomenda ao montar a árvore: colocar as anulações críticas no nível superior, para que prevaleçam sobre os ciclos temporizados; fazer com que as faixas de cada oscilador sejam excludentes, para evitar sobreposições que gerem pulsos erráticos; e, ao combinar comportamentos diferentes, isolar cada ramo com condições mutuamente excludentes.',
      },
      { h: 'Crop steering, lido como árvore' },
      {
        p: 'O modelo de irrigação com sensor — o crop steering, um caso comum no cultivo de precisão — é o melhor exemplo de que as peças compõem, e de que a plataforma integra o que cada indústria já usa: aqui, uma sonda de substrato de referência comandando uma bomba. É um modelo, então configura-se com um formulário. Mas o que gera é uma árvore comum, e pode-se abri-la no editor avançado para vê-la inteira. O crop steering é descrito em quatro fases:',
      },
      {
        steps: [
          { k: 'F0', title: 'Fase 0', text: 'Período com luzes ligadas em que o substrato seca naturalmente; as plantas estão acordadas e transpirando.' },
          { k: 'F1', title: 'Fase 1', text: 'Irrigação incremental com pequenos shots que elevam gradualmente a umidade até alcançar o objetivo.' },
          { k: 'F2', title: 'Fase 2', text: 'Começa quando a umidade cruza o limiar desejado; o sistema irriga em pequenos intervalos para manter a umidade objetivo.' },
          { k: 'F3', title: 'Fase 3', text: 'Deixa-se o substrato secar antes da noite para promover o crescimento das raízes.' },
        ],
      },
      {
        p: 'O formulário pede: a variável de umidade de substrato (por exemplo o conteúdo volumétrico de água de uma TEROS 12), a umidade objetivo, como se ativa (com a luz, com um retardo opcional para a fase 0, ou por horário), a duração de ligado e desligado dos pulsos da fase 1, e para a fase 2 os pulsos mais uma porcentagem de dryback. Um exemplo concreto: objetivo 50 %, fase 1 com pulsos de 2 minutos a cada 10, fase 2 com pulsos de 30 segundos a cada 30 minutos e um dryback de 10 %.',
      },
      {
        chart: 'cropsteer',
        labels: ['Substrato (% VWC)', 'objetivo 50 %', 'piso 45 %', 'F0', 'F1', 'F2', 'F3', 'Luz', 'Bomba de irrigação'],
        caption: 'Um dia com esses valores: a fase 1 sobe o substrato em pulsos, a fase 2 o mantém entre o piso e o objetivo, a fase 3 o deixa secar. Série ilustrativa.',
      },
      { p: 'Isto é o que o modelo gera com esses valores, ativado pela luz:' },
      {
        tree: {
          kind: 'out',
          label: 'Bomba de irrigação · Setor 1',
          children: [
            {
              kind: 'or',
              label: 'Basta um ramo',
              children: [
                {
                  kind: 'osc',
                  label: 'Fase 1 · 120 s ligado / 480 s desligado',
                  children: [
                    {
                      kind: 'and',
                      label: 'Todas as condições',
                      children: [
                        {
                          kind: 'and',
                          label: 'Ativação',
                          children: [
                            { kind: 'cond', label: 'Luz', op: 'Ligada', sub: 'com fase 0, atrás de um retardo' },
                            { kind: 'cond', label: 'Substrato ≤ 50,0 %', sub: 'ainda não chegou ao objetivo' },
                          ],
                        },
                        {
                          kind: 'inv',
                          label: 'Enquanto ainda não chegou hoje',
                          children: [reachedToday('«Já chegou hoje»', 'Substrato ≥ 50,0 %', 'Luz', 'Desligada')],
                        },
                      ],
                    },
                  ],
                },
                {
                  kind: 'osc',
                  label: 'Fase 2 · 30 s ligado / 1770 s desligado',
                  children: [
                    {
                      kind: 'and',
                      label: 'Todas as condições',
                      children: [
                        {
                          kind: 'and',
                          label: 'Ativação',
                          children: [
                            { kind: 'cond', label: 'Luz', op: 'Ligada' },
                            {
                              kind: 'mem',
                              label: '«Houve dryback»',
                              children: [
                                { kind: 'cond', label: 'Substrato ≤ 45,0 %', sub: 'objetivo menos 10 %' },
                                { kind: 'cond', label: 'Substrato ≥ 50,0 %' },
                              ],
                            },
                          ],
                        },
                        reachedToday('«Já chegou hoje»', 'Substrato ≥ 50,0 %', 'Luz', 'Desligada'),
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        caption: 'A árvore completa do modelo: dois osciladores, três memórias, um inversor, grupos e comparações. Convém lê-la de baixo para cima.',
      },
      {
        p: 'A memória «já chegou hoje» liga na primeira vez em que o substrato cruza o objetivo e não desliga até as luzes apagarem. É o relógio do dia: lembra se a fase 1 já cumpriu seu trabalho.',
      },
      {
        p: 'O ramo da fase 1 pulsa enquanto a luz estiver ligada, o substrato estiver abaixo do objetivo e essa memória estiver desligada, ou seja, enquanto ainda não chegou hoje. Assim que o substrato toca 50 %, a memória liga, o inversor a nega, e a fase 1 fica inibida pelo resto do dia. Ao apagarem as luzes a memória é resetada e a fase 1 se rearma para amanhã. Uma fase que roda uma só vez por dia, sem um contador nem uma data: só uma memória com o reset correto.',
      },
      {
        p: 'O ramo da fase 2 usa duas memórias. A primeira é a mesma «já chegou hoje», desta vez sem inverter: a fase 2 não pode começar antes de a fase 1 ter terminado. A segunda, «houve dryback», é uma banda de histerese idêntica à do exaustor do primeiro exemplo: arma-se quando o substrato baixa do piso (objetivo menos os 10 % de dryback, 45 %) e desarma-se quando volta a superar o objetivo. Entre 45 e 50 conserva a última coisa que decidiu. Assim a fase 2 só irriga depois de uma secagem real, e para de irrigar assim que recupera o objetivo.',
      },
      { p: 'E a fase 3 não é um nó. É o que acontece quando as luzes apagam: nenhum ramo tem ativação, a bomba não volta a ligar, e o substrato seca durante a noite.' },
      { h: 'Fechamento' },
      {
        p: 'Nada nessa árvore é especial. São dois osciladores, três memórias, um inversor, alguns grupos e algumas comparações, as mesmas peças que se podem arrastar no editor. O modelo as ordena para o caso conhecido de uma indústria; quando o caso é outro — uma ventilação, uma dosagem, uma climatização —, ordenam-se à mão com as mesmas peças, ou descrevem-se ao Agente e revisa-se o que ele desenhou.',
      },
      {
        p: 'O que roda no dispositivo é exatamente o que se vê na tela, o que o Simulador testou e o que o assistente lê na próxima vez em que se pede uma mudança. Uma só lógica, em quatro lugares. Esse é o ponto.',
      },
      { cta: { to: blogPostPath(SLUG.panels), label: 'Seguir com os painéis' } },
    ],
  },
  {
    slug: SLUG.panels,
    level: 'intermediate',
    date: '2026-09-16',
    minutes: 9,
    title: 'Uma equipe, vários painéis: três perspectivas sobre a mesma operação',
    lede: 'Como uma equipe monta painéis diferentes com os mesmos dados: um para o agora, um para os consumos e um para o andamento de cada ciclo.',
    body: [
      {
        p: 'Um painel é uma vista montada de widgets que leem dados das variáveis. Não há um obrigatório: é possível ter vários painéis simultâneos, cada um com uma perspectiva diferente sobre a mesma operação. Essa frase abre a página de painéis do manual, e resume uma decisão de design.',
      },
      {
        p: 'A forma mais comum de montar um painel é por tipo de variável: aqui as temperaturas, aqui as umidades, aqui as saídas. A forma útil é por pergunta. Se a pergunta é «agora», um indicador; se é «o que aconteceu», uma dinâmica; se é «quanto», um acumulador; se é «o que atender», alarmes ou tarefas. Uma equipe não tem uma pergunta: quem está na planta, quem paga as contas e quem responde por cada lote perguntam coisas diferentes, em momentos diferentes, de telas diferentes.',
      },
      {
        p: 'Os painéis são da organização. O que um membro cria fica disponível para todos os demais. Então a pergunta correta não é «qual é o painel», mas «quais são os três ou quatro painéis de que esta equipe precisa».',
      },
      { h: 'As peças' },
      { p: 'O Growcast traz quinze tipos de widget. O manual os agrupa pela pergunta que respondem.' },
      {
        ul: [
          'Estado atual: indicador analógico (valor atual com faixa e zonas de cor, com as linhas de alarme opcionais), saída em tempo real (se uma saída está ativa agora, há quanto tempo está ligada, sua porcentagem de tempo ligada e seu consumo no período) e estado do hardware (árvore de dispositivos e módulos com sua conexão e seus alarmes, como ilustração ou como lista).',
          'Temporais: dinâmica (uma ou várias variáveis plotadas no tempo) e últimas ativações (lista cronológica das mudanças de estado de uma saída).',
          'Consumo: acumulador (total acumulado de uma variável no período; para saídas com característica operacional, kWh, litros ou doses) e consumo de insumos (barras ou tabela por insumo segundo as tarefas executadas).',
          'Rastreabilidade: Gantt de ciclos, comparação de ciclos (cartões ou radar, alinhados por dia de produção) e monitor de ciclo (ficha do ciclo ativo de um ambiente).',
          'Operação: alarmes ativos com botão de reconhecer, tarefas em kanban e mini calendário.',
          'Previsão: uma previsão a uma hora de uma variável, hoje em modo demo.',
        ],
      },
      {
        p: 'Os widgets que olham para trás têm seu próprio período: 1, 12 ou 24 horas. Os de rastreabilidade e consumo de insumos não olham um período mas um ciclo: agregam o que aconteceu desde que o lote entrou no ambiente. A grade tem doze colunas no desktop, oito no tablet e duas no celular, e o tamanho de cada widget é salvo separadamente para as três, então convém revisar o painel na largura em que será olhado.',
      },
      { p: 'Com isso, três painéis.' },
      { h: 'Painel 1: «Agora», para quem está na planta' },
      {
        p: 'Quem o usa está de pé, com o celular na mão. Abre-o vinte vezes por dia e cada vez tem uma só pergunta: há algo errado? Precisa ler a resposta em dois segundos e voltar ao que estava fazendo.',
      },
      {
        board: { name: 'Agora · Ambiente 3', range: 'Ao vivo', edit: 'Editar', widgets: BOARD_NOW },
        caption: 'Sete widgets e uma só pergunta: o hardware, dois indicadores analógicos, os alarmes, a dinâmica com as ativações e dois indicadores digitais.',
      },
      { p: 'Os widgets, em ordem de leitura:' },
      {
        ul: [
          'Estado do hardware, no topo. Um olhar diz se o dispositivo e cada módulo estão online. Se um módulo está fora, nenhum dos números ao lado vale, então esta é a primeira leitura.',
          'Dois ou três indicadores analógicos: temperatura, umidade, CO₂ ou umidade do substrato. Cada um mostra o valor atual, o mínimo, a média e o máximo do período, e sua curva com a linha de alarme desenhada onde dispara.',
          'Uma dinâmica com variáveis analógicas e digitais: temperatura, umidade, CO₂ e o estado de uma saída sobre o mesmo eixo. É onde se veem as ativações em contexto: quando o equipamento agiu e o que a variável fez depois.',
          'Alarmes ativos, filtrados para este ambiente, com o botão de reconhecer. Soa uma vez, com clareza, e fica pendente até que alguém o reconheça. O estado normal é um cartão vazio.',
          'Indicadores digitais para a ventilação e a bomba. Ligado ou desligado agora, desde quando, e quanto ficaram ligados hoje. É o widget que confirma que a automação fez o que tinha que fazer.',
        ],
      },
      {
        p: 'O que este painel não tem é tão importante quanto o que tem. Não há dinâmicas de 24 horas, não há consumos, não há comparação de ciclos. Tudo isso responde «o que aconteceu», e na planta a pergunta é «o que está acontecendo». O manual diz em uma linha: mirar em 6 a 8 widgets por painel e criar vários painéis antes que um gigante.',
      },
      {
        p: 'No celular a grade tem duas colunas: o estado do hardware e as saídas ocupam a largura toda e os indicadores vão de dois em dois. Convém acomodar essa ordem a partir do próprio celular, porque o tamanho para tela pequena é salvo à parte.',
      },
      { h: 'Painel 2: «Quanto», para quem paga as contas' },
      {
        p: 'Este é olhado pelo dono, ou por quem cuida dos custos, de uma mesa, uma vez por dia ou quando fecha um ciclo. Não lhe interessa se o exaustor está ligado agora. Interessa quantas horas esteve ligado, quanta água saiu pela bomba e quanto insumo foi aplicado, e se isso bate com o que foi comprado.',
      },
      {
        board: { name: 'Quanto · Ambiente 3', range: 'Últimas 24 h', edit: 'Editar', widgets: BOARD_HOWMUCH },
        caption: 'Duas fontes de consumo propositalmente juntas: o que o hardware derivou e o que a equipe registrou em tarefas.',
      },
      { p: 'Os widgets:' },
      {
        ul: [
          'Indicadores digitais de 24 horas sobre a climatização, a ventilação, a bomba e o desumidificador, com a característica operacional carregada em cada saída. Cada um mostra quanto ficou ligado no dia e o consumo que isso implica: o tempo ligado vezes a potência nominal dá kWh; vezes a vazão, litros. Sem um medidor no quadro.',
          'Lidos pela porcentagem de tempo ligado e não pelo estado atual. Um desumidificador ligado 80 % do dia é uma pergunta sobre o envelope do ambiente, não sobre o desumidificador.',
          'Consumo de insumos em vista tabela, produto e quantidade, filtrado por tipo de tarefa e por ambiente. Agrega as tarefas concluídas do ciclo ativo: a água registrada em cada lavagem ou irrigação, e os insumos aplicados em tratamentos, desinfecção e limpeza, calculados a partir da dose e do volume de cada tarefa.',
          'Dinâmica de 24 horas da variável que mais custa sustentar, por exemplo a umidade. Ver o perfil diário ao lado das horas do desumidificador mostra se o problema é o equipamento ou uma porta que fica aberta.',
        ],
      },
      {
        p: 'Há duas fontes de consumo neste painel, e vale a pena tê-las juntas de propósito. O indicador digital deriva o consumo do hardware: tempo ligado vezes característica. O consumo de insumos vem do que a equipe registrou em tarefas. Quando os litros que a bomba entregou segundo o indicador não correspondem aos litros registrados nas tarefas, há uma de duas coisas: uma tarefa que não foi registrada, ou uma vazão cadastrada que já não é a real. As duas valem a pena descobrir, e este painel as descobre sozinho.',
      },
      {
        p: 'Para o total da semana ou do mês, o lugar não é o painel mas os relatórios de lote e ciclo, que condensam as mesmas estatísticas de sensores, tarefas e consumos em um período fechado. O painel responde «quanto hoje»; o relatório responde «quanto no total».',
      },
      { h: 'Painel 3: «Como vai cada ciclo», para o responsável de produção' },
      {
        p: 'Quem o usa responde por lotes, não por ambientes. Olha-o todos os dias, mas não na planta: no escritório, com tempo para comparar. Sua pergunta é se este ciclo vai como o melhor que tiveram, e se o trabalho planejado está sendo feito.',
      },
      {
        board: { name: 'Ciclos', range: 'Ciclo ativo', edit: 'Editar', widgets: BOARD_CYCLES },
        caption: 'Os mesmos sensores, as mesmas saídas e as mesmas tarefas, lidos por lote e não por ambiente.',
      },
      { p: 'Os widgets:' },
      {
        ul: [
          'Gantt de ciclos por ambiente, no topo. Cada barra é um lote em um ambiente, com sua etapa, seu dia de produção e sua duração estimada. É o mapa da temporada em uma linha.',
          'Comparação de ciclos em vista radar. O ciclo ativo contra um ciclo de referência, alinhados por dia de produção e não por data de calendário. O radar mostra em quais variáveis a forma se afasta, e a pontuação de similaridade resume em um número de 0 a 100. Diante de um mau resultado, «em que nos afastamos do ciclo bom?» responde-se olhando a figura.',
          'Monitor de ciclo por ambiente, um para cada ambiente ativo. A ficha do ciclo ativo com seu lote, seu dia de produção, suas tarefas e seus alertas recentes.',
          'Tarefas em kanban, filtradas para o ambiente. Pendentes, em andamento, concluídas, arrastáveis. Aqui se vê se o plano de aplicações e controles está sendo cumprido e o que ficou por fazer.',
          'Calendário da semana, para o ritmo diário do ambiente.',
        ],
      },
      { p: 'Nenhum destes widgets faria sentido no painel 1, e nenhum dos do painel 1 acrescenta aqui. São os mesmos sensores, as mesmas saídas e as mesmas tarefas, lidos de outro lugar.' },
      { h: 'Mecânica compartilhada' },
      { p: 'Os três painéis se apoiam na mesma infraestrutura.' },
      {
        ul: [
          'Os valores ao vivo chegam ao navegador por MQTT, sem sondagem: um indicador muda quando a variável muda, e quando o dispositivo se desconecta o estado do hardware mostra sozinho.',
          'O histórico tem dois níveis. As últimas 24 horas são guardadas com um registro por minuto; o anterior, como médias de 15 minutos no armazenamento histórico. Uma dinâmica de uma hora e uma comparação de ciclos de sessenta dias consultam camadas diferentes, e as consultas longas alinham suas janelas por dia para reutilizar resultados.',
          'As permissões são por papel. Qualquer membro da organização vê os painéis; o papel operacional edita widgets; o administrador cria painéis, escolhe qual abre por padrão e os elimina. Os widgets de estado atual, temporais e de consumo por hardware estão em todos os planos; os de ciclos, tarefas, insumos e previsão exigem o plano PRO.',
          'Os painéis também podem ser criados de fora. O servidor MCP do Growcast expõe a mesma operação: um assistente conectado pode criar o painel padrão de um ambiente (monitor de ciclo, seus alarmes, um indicador por sensor e uma saída em tempo real por atuador) em uma só chamada, ou receber uma lista explícita de widgets e acomodá-los na grade. Pedir «um painel de consumos para o ambiente 2 com acumuladores de climatização e bomba» é uma forma válida de montar o painel 2.',
        ],
      },
      { h: 'Fechamento' },
      {
        p: 'Um painel com vinte widgets não responde nenhuma pergunta rápido. Três painéis com seis ou sete cada um respondem três. Quem está na planta abre o seu e sabe se há algo errado. O dono abre o seu de manhã e sabe quanto custou o dia. O responsável de produção abre o seu e sabe se este ciclo se parece com o bom.',
      },
      { quote: 'Os dados são os mesmos. O que muda é a pergunta, e o painel é a forma da pergunta.' },
      { cta: { to: SOFTWARE_PATH, label: 'Ver a plataforma' } },
    ],
  },
  {
    slug: SLUG.alarms,
    level: 'intermediate',
    date: '2026-09-18',
    minutes: 9,
    title: 'Alarmes que se escutam: faixas, limiares e avisos que não cansam',
    lede: 'Como combinar faixa e limiar para que a tela avise primeiro e o telefone toque só diante de uma sobrefaixa, por que ninguém recebe aviso da própria ação, e o que fazer com os agentes e com as conexões que piscam.',
    body: [
      {
        p: 'Um alarme que toca o dia inteiro deixa de ser um alarme. O manual diz sem rodeios: alarmes demais são piores que nenhum, porque a equipe se dessensibiliza e deixa passar os importantes. Se tudo é crítico, nada é crítico.',
      },
      {
        p: 'Esta nota trata do tempo real de uma operação: o que se mede, o que dispara, o que fica registrado e, sobretudo, o que chega ao telefone de quem. São quatro decisões: em que valores colocar os alarmes, quais se veem e quais tocam, quem recebe o quê, e quanto esperar antes de avisar.',
      },
      { h: 'Evento, alarme e notificação não são a mesma coisa' },
      {
        p: 'Convém separar três coisas que costumam ser tratadas como uma só.',
      },
      {
        ul: [
          'Um evento é algo que aconteceu e ficou registrado: um equipamento se conectou, alguém passou uma saída para manual, uma automação foi aplicada, uma tarefa foi concluída. Tudo vai para Atividade, uma única lista cronológica com o que foi, quando e quem fez.',
          'Um alarme vigia uma variável contra um valor. Se a condição se cumpre, ele dispara, fica registrado e espera que alguém o reconheça. Reconhecer deixa registrado que alguém leu; não resolve a causa.',
          'Uma notificação é o aviso que sai da plataforma para uma pessoa, por e-mail, Telegram ou push. Cada usuário escolhe seus canais e de quais eventos quer saber.',
        ],
      },
      {
        p: 'O erro habitual é criar um alarme e supor que ele tem de tocar. Não tem. Um alarme pode existir só para ser visto, e essa distinção é o que permite montar um sistema de avisos que não canse.',
      },
      { h: 'Os valores corretos' },
      {
        p: 'Um alarme analógico pode ser de três tipos: acima de um limiar, abaixo de um limiar ou fora de uma faixa. Para as variáveis digitais ele se define pelo estado esperado: se a saída deveria estar Ligada e aparece Desligada, o alarme dispara, ou o contrário.',
      },
      {
        p: 'O valor de um alarme não é o valor de trabalho. Um alarme colocado sobre o setpoint dispara a cada oscilação normal do controle, várias vezes por hora, e em uma semana ninguém olha mais. O valor correto sai do histórico: a dinâmica da variável durante uma semana boa mostra até onde ela vai sozinha, e o alarme fica por fora disso. Os alarmes configurados são desenhados sobre os gráficos da variável, no seu valor de ativação, então basta olhar a curva para saber quantas vezes ela o teria cruzado.',
      },
      {
        p: 'O manual soma dois critérios: limiares por ambiente e não globais, e poucos alarmes bem escolhidos. E um sinal de diagnóstico: reconhecer várias vezes o mesmo alarme indica que o limiar está mal calibrado ou que o problema é estrutural.',
      },
      { h: 'Faixa mais limiar: a sobrefaixa' },
      {
        p: 'Um único valor obriga a escolher entre saber tarde e saber demais. A saída é usar dois alarmes sobre a mesma variável, um de cada tipo, com destinos diferentes.',
      },
      {
        steps: [
          { k: '01', title: 'Faixa', text: 'Fora de 22 – 27 °C. É a banda onde a variável deveria viver. Sair dela é um desvio: convém ver, não precisa acordar ninguém.' },
          { k: '02', title: 'Limiar', text: 'Acima de 30 °C, além da faixa. Isso é uma sobrefaixa: o controle já não dá conta e alguém tem de agir.' },
          { k: '03', title: 'Notificações', text: 'Em Minha conta > Notificações, dentro de Alarmes, desmarca-se «fora da faixa» e os limiares ficam marcados. A faixa continua existindo; só deixa de tocar.' },
        ],
      },
      {
        chart: 'overrange',
        labels: ['Temperatura · °C', 'Faixa 22 – 27 °C', 'Limiar 30 °C', 'Fora da faixa · vê-se na tela', 'Sobrefaixa · o telefone toca'],
        caption: 'Um dia com três saídas da faixa e uma sobrefaixa. A tela marcou as quatro; o telefone tocou uma vez.',
      },
      {
        p: 'O resultado são dois níveis. A saída da faixa é um alerta visual: aparece no widget de alarmes do painel, sobre a curva do indicador, em Atividade e no contador do menu. A sobrefaixa é a que faz o telefone tocar. E como toca pouco, quando toca é atendido.',
      },
      {
        p: 'Se os dois extremos são críticos, o esquema é o mesmo com dois limiares: um acima e outro abaixo, os dois por fora da faixa.',
      },
      {
        p: 'O filtro é de cada usuário, não da organização. Quem está na planta pode querer também as faixas no telefone; quem supervisiona várias plantas, só as sobrefaixas. O alarme é o mesmo e cada um decide quanto quer ouvir. Se alguém desliga todos os canais não chega nada, mas os alarmes continuam sendo registrados em Atividade.',
      },
      { h: 'Ninguém recebe aviso do que fez' },
      {
        p: 'As autonotificações estão desativadas por design. Se alguém passa uma saída para manual e a liga, o resto da equipe inscrita nesse evento recebe o aviso. Essa pessoa não: acabou de fazer, já sabe, e um telefone que toca pelas próprias ações ensina a ignorá-lo.',
      },
      {
        p: 'A regra vale para os eventos que têm autor: comandar uma saída, aplicar uma automação, criar, editar ou apagar um alarme, adicionar um equipamento. Os alarmes e os eventos de conexão não têm autor, então chegam a todos que os tenham marcados.',
      },
      {
        table: {
          head: ['O que aconteceu', 'Quem fez', 'A quem chega'],
          rows: [
            ['Uma saída passou para manual, Ligada', 'Uma pessoa da equipe', 'Ao resto da equipe'],
            ['Uma automação foi aplicada', 'Um assistente com a conta dessa pessoa', 'Ao resto da equipe; a essa pessoa não'],
            ['Uma automação foi aplicada', 'Um assistente com conta própria', 'A toda a equipe'],
            ['Um alarme disparou', 'Ninguém: não tem autor', 'A todos que tenham esse tipo marcado'],
            ['Um equipamento se desconectou', 'Ninguém: não tem autor', 'A todos, depois da espera de cada um'],
          ],
        },
      },
      { h: 'Os agentes, com conta própria' },
      {
        p: 'A segunda e a terceira linha da tabela são a razão desta seção. A Growcast expõe um servidor MCP, então um assistente de IA pode ler o mesmo que se vê no app e também agir: criar tarefas, criar alarmes, comandar saídas, aplicar automações. Se esse assistente se conecta com a conta de uma pessoa, para a plataforma ele é essa pessoa. O que fizer por conta própria não avisa o seu dono, porque ninguém recebe aviso das próprias ações, e em Atividade não se distingue o que cada um fez.',
      },
      {
        p: 'O manual recomenda o contrário: criar para o assistente a sua própria conta da Growcast e convidá-la para a organização. A partir daí tudo o que ele fizer fica em nome dessa conta, em Atividade, nas tarefas e em cada registro. E como é outro usuário, toda a equipe recebe o aviso quando ele age, inclusive quem o configurou. Um agente que trabalha sozinho tem de poder ser ouvido.',
      },
      {
        p: 'A conta própria também resolve as permissões. O assistente trabalha com o papel da sua conta: se essa conta não pode criar um lote, o assistente também não, e convém convidá-la com o papel mínimo de que precise. Ele não elimina nada nem administra usuários, e as ações sobre o hardware vão marcadas para que peça confirmação antes de executá-las. Se algo der errado, basta tirar o acesso dessa conta.',
      },
      { h: 'Conexões que piscam' },
      {
        p: 'Um link de internet instável produz o pior ruído de todos: desconectado, conectado, desconectado, conectado. Cada piscada dura segundos, não afeta nada, porque as regras rodam no equipamento e continuam funcionando sem internet, e ainda assim cada uma pode ser um aviso no telefone.',
      },
      {
        p: 'Para isso existe a espera de desconexão: nas notificações de conexão, cada usuário define quantos minutos esperar antes de receber o aviso, entre zero e quinze. Quando o prazo se cumpre, a plataforma olha o estado de novo: se o equipamento já voltou, não envia nada. Só avisa uma desconexão que continua sendo uma desconexão.',
      },
      {
        chart: 'blink',
        labels: ['Online', 'Sem conexão', 'Sem espera · 9 avisos', 'Espera de 5 min · 1 aviso', 'min'],
        caption: 'Uma hora de um link instável: quatro piscadas e um corte real. Sem espera são nove avisos; com cinco minutos de espera, um, e é o que importa.',
      },
      {
        p: 'O valor da espera se escolhe por quanto tempo a operação pode ficar sem ser vista, não por quanto o aviso incomoda. Enquanto isso o estado ao vivo não se perde: o widget de estado do hardware mostra sozinho quando um dispositivo ou um módulo se desconecta.',
      },
      { h: 'Os alarmes, sempre à vista' },
      {
        p: 'Tudo o que foi dito tira ruído do telefone e o passa para a tela. Para funcionar, a tela tem de mostrá-lo: qualquer painel, responda a pergunta que responder, leva os alarmes à vista.',
      },
      {
        board: { name: 'Ambiente 3', range: 'Ao vivo', edit: 'Editar', widgets: BOARD_WATCH },
        caption: 'Os alarmes e o estado do hardware em cima, em todo painel. Os indicadores desenham a linha de alarme onde ele dispara.',
      },
      {
        ul: [
          'O widget de alarmes ativos, filtrado ao ambiente do painel, com o botão de reconhecer. Seu estado normal é um cartão vazio, e por isso um cartão com texto se lê de longe.',
          'O estado do hardware ao lado. Se um módulo está fora, nenhum dos números do painel vale, e isso tem de ser visto antes dos números.',
          'Indicadores analógicos com a linha de alarme desenhada sobre a curva. Vê-se quão perto a variável está do valor que dispara, antes que dispare.',
          'O contador de Atividade no menu, que soma os alarmes e os eventos sem reconhecer, as ordens em curso e as tarefas pendentes. Quando chega a zero, não há nada esperando.',
        ],
      },
      {
        p: 'Os valores ao vivo chegam ao navegador por MQTT, sem sondagem: um indicador muda quando a variável muda e um alarme aparece no painel quando dispara. O alerta visual não é um aviso de segunda: é o primeiro a chegar.',
      },
      { h: 'Fechamento' },
      {
        ul: [
          'Valores tirados do histórico, por fora da oscilação normal, por ambiente.',
          'Faixa para ver, limiar para tocar: a faixa fica fora das notificações e a sobrefaixa chega ao telefone.',
          'Ninguém recebe aviso do que é seu; por isso cada agente trabalha com a sua conta e com o papel mínimo.',
          'Uma espera de desconexão de acordo com o link, para que uma piscada não seja notícia.',
          'Alarmes e estado do hardware visíveis em todos os painéis.',
        ],
      },
      { quote: 'A tela avisa primeiro. O telefone toca só quando é preciso, e por isso é atendido.' },
      { cta: { to: SOFTWARE_PATH, label: 'Ver a plataforma' } },
    ],
  },
]

const POSTS: Record<Locale, Post[]> = { es: ES, en: EN, pt: PT }
const NAMES: Record<Locale, FigureNames> = { es: NAMES_ES, en: NAMES_EN, pt: NAMES_PT }

/** The posts in a language, newest first. */
/** Every note, from the least to the most demanding; newest first within a level. */
export const postsFor = (locale: Locale): Post[] =>
  [...POSTS[locale]].sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level) || (a.date < b.date ? 1 : -1))

/** The notes published just before and just after this one, by date. */
export const neighbours = (locale: Locale, slug: string): { prev?: Post; next?: Post } => {
  const byDate = [...POSTS[locale]].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0))
  const i = byDate.findIndex((p) => p.slug === slug)
  return i < 0 ? {} : { prev: byDate[i - 1], next: byDate[i + 1] }
}

export const postBySlug = (locale: Locale, slug: string): Post | undefined => POSTS[locale].find((p) => p.slug === slug)

/** How the figures name node kinds in a language, and the "illustrative values" note. */
export const figureNames = (locale: Locale): FigureNames => NAMES[locale]

/** Every slug, for the sitemap and the 404 check. */
export const POST_SLUGS = ES.map((p) => p.slug)
