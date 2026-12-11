import { defineMessages } from 'react-intl'

/**
 * Software page strings. Like the landing catalog, `defaultMessage` is the
 * Spanish source; en/pt live in ./en.json and ./pt.json. Kept apart from the
 * landing messages so they only ship with the lazy /software chunk (the nav
 * label `sw.nav` is the one exception, in src/i18n/messages.ts).
 *
 * Every claim is cut from the client's manual (docs/manual-growcast.md) or
 * from the product's own user manual (the Growcast wiki, read through its
 * MCP); docs/landing-copy.md maps each string to its source. Figures in the
 * app mocks (24.6 °C, lot codes, dates) are illustrative and say so on the
 * page. No personal names: people appear by role.
 */
export const S = defineMessages({
  docTitle: { id: 'sw.docTitle', defaultMessage: 'Software — Growcast' },

  // ── hero ──
  heroKicker: { id: 'sw.hero.kicker', defaultMessage: '01 — SOFTWARE' },
  heroTitle: { id: 'sw.hero.title', defaultMessage: 'Tu operación,<br></br>en tu pantalla<accent>.</accent>' },
  heroLede: {
    id: 'sw.hero.lede',
    defaultMessage:
      'Condiciones actuales, gráficos históricos, alertas, automatizaciones y la trazabilidad de cada lote, desde un mismo lugar y en un dispositivo. Una plataforma para salas, silos, tanques y establecimientos.',
  },
  heroSeeHardware: { id: 'sw.hero.seeHardware', defaultMessage: 'Ver el hardware' },

  // ── the pinned stage: four beats beside the flying cards ──
  beat1Kicker: { id: 'sw.beat.1.kicker', defaultMessage: '02 — MONITOREO' },
  beat1Title: { id: 'sw.beat.1.title', defaultMessage: 'Todo lo que pasa, en vivo' },
  beat1Body: {
    id: 'sw.beat.1.body',
    defaultMessage:
      'Cada variable, cada salida y cada sector en una misma vista: condiciones actuales, comparación entre sectores y gráficos históricos.',
  },
  beat2Kicker: { id: 'sw.beat.2.kicker', defaultMessage: '03 — AUTOMATIZACIONES' },
  beat2Title: { id: 'sw.beat.2.title', defaultMessage: 'Reglas que actúan solas' },
  beat2Body: {
    id: 'sw.beat.2.body',
    defaultMessage:
      'Condiciones combinadas, rangos horarios y acciones sobre las salidas, con plantillas o pieza por pieza. La lógica corre en el equipo.',
  },
  beat3Kicker: { id: 'sw.beat.3.kicker', defaultMessage: '04 — ALARMAS' },
  beat3Title: { id: 'sw.beat.3.title', defaultMessage: 'El aviso llega a quien corresponde' },
  beat3Body: {
    id: 'sw.beat.3.body',
    defaultMessage:
      'Umbrales por variable y por sector. Cuando una alarma se dispara queda registrada y avisa por push, Telegram o mail, hasta que alguien la reconoce.',
  },
  beat5Kicker: { id: 'sw.beat.5.kicker', defaultMessage: '05 — TRAZABILIDAD' },
  beat5Title: { id: 'sw.beat.5.title', defaultMessage: 'Todo queda registrado' },
  beat5Body: {
    id: 'sw.beat.5.body',
    defaultMessage:
      'Cada medición, alarma, automatización y tarea queda en el historial del lote, a nombre de quien la hizo. Lo que pasó a las dos de la mañana, también.',
  },
  beat4Kicker: { id: 'sw.beat.4.kicker', defaultMessage: '06 — AGENTES' },
  beat4Title: { id: 'sw.beat.4.title', defaultMessage: 'Pregúntele a su operación' },
  beat4Body: {
    id: 'sw.beat.4.body',
    defaultMessage:
      'Por MCP, un asistente de IA lee sus sectores, variables, lotes y eventos, responde con datos reales y registra el trabajo del día.',
  },

  // ── the flying cards (conceptual; every figure illustrative) ──
  cardTab1: { id: 'sw.card.tab1', defaultMessage: 'Sector 03' },
  cardTab2: { id: 'sw.card.tab2', defaultMessage: 'Sector 04' },
  cardSeries: { id: 'sw.card.series', defaultMessage: 'TEMP · 24 H' },
  cardOut1: { id: 'sw.card.out1', defaultMessage: 'Extracción' },
  cardOut2: { id: 'sw.card.out2', defaultMessage: 'Ventilación' },
  cardOut3: { id: 'sw.card.out3', defaultMessage: 'Deshumidificador' },
  cardEvents: { id: 'sw.card.events', defaultMessage: 'ÚLTIMOS EVENTOS' },
  cardEv1: { id: 'sw.card.ev1', defaultMessage: '02:40 · R-07 · deshumidificador OFF · HR 69 %' },
  cardEv2: { id: 'sw.card.ev2', defaultMessage: '02:12 · Alarma HR > 70 % · reconocida por el turno de noche' },
  cardEv3: { id: 'sw.card.ev3', defaultMessage: '02:10 · R-07 · deshumidificador ON · HR > 70 % durante 10 min' },
  cardMetric: { id: 'sw.card.metric', defaultMessage: 'SECTOR 04' },
  cardAlarm: { id: 'sw.card.alarm', defaultMessage: 'ALARMA · SECTOR 04' },
  cardAlarmText: { id: 'sw.card.alarmText', defaultMessage: 'HR sobre 70 % durante 12 min. Aviso enviado al turno de noche.' },
  cardPush: { id: 'sw.card.push', defaultMessage: 'PUSH' },
  cardTelegram: { id: 'sw.card.telegram', defaultMessage: 'TELEGRAM' },
  cardMail: { id: 'sw.card.mail', defaultMessage: 'MAIL' },
  cardRule: { id: 'sw.card.rule', defaultMessage: 'AUTOMATIZACIÓN · R-07' },
  cardCond: { id: 'sw.card.cond', defaultMessage: 'HR > 70 %' },
  cardDelay: { id: 'sw.card.delay', defaultMessage: 'RETARDO · 10 min' },
  cardTime: { id: 'sw.card.time', defaultMessage: '22:00 – 06:00' },
  cardAna: { id: 'sw.card.ana', defaultMessage: 'ANALÍTICA · 22:00 – 06:00' },
  cardRuleNote: { id: 'sw.card.ruleNote', defaultMessage: 'Última ejecución · 02:10 – 02:40' },
  cardTrace: { id: 'sw.card.trace', defaultMessage: 'TRAZABILIDAD · LOTE L-228' },
  cardTr1: { id: 'sw.card.tr1', defaultMessage: '02:10 · R-07 · deshumidificador ON' },
  cardTr2: { id: 'sw.card.tr2', defaultMessage: '02:12 · alarma reconocida · turno de noche' },
  cardTr3: { id: 'sw.card.tr3', defaultMessage: '08:30 · desinfección 4 l · operario' },
  cardAgent: { id: 'sw.card.agent', defaultMessage: 'ASISTENTE · MCP' },
  cardAgentQ: { id: 'sw.card.agentQ', defaultMessage: '«¿Por qué subió la HR en el sector 04 anoche?»' },
  cardAgentA: { id: 'sw.card.agentA', defaultMessage: 'Extracción apagada 38 min por desconexión. Ver lote L-228 →' },

  // ── 06 platform: eight modules ──
  modKicker: { id: 'sw.mod.kicker', defaultMessage: '07 — PLATAFORMA' },
  modTitle: { id: 'sw.mod.title', defaultMessage: 'Ocho módulos sobre los mismos datos' },
  mod1Title: { id: 'sw.mod.1.title', defaultMessage: 'Monitoreo en tiempo real' },
  mod1Body: {
    id: 'sw.mod.1.body',
    defaultMessage: 'Condiciones actuales, comparación entre sectores y gráficos históricos, sin depender de recorridas.',
  },
  mod1Note: { id: 'sw.mod.1.note', defaultMessage: 'TEMP · HR · CO₂ · SUSTRATO · VPD' },
  mod2Title: { id: 'sw.mod.2.title', defaultMessage: 'Automatizaciones' },
  mod2Body: {
    id: 'sw.mod.2.body',
    defaultMessage: 'Equipos controlados con mediciones, horarios e intervalos, combinados entre sí. Plantillas o lógica avanzada por nodos.',
  },
  mod2Note: { id: 'sw.mod.2.note', defaultMessage: 'CORRE EN EL EQUIPO · PLANTILLAS · AVANZADAS' },
  mod3Title: { id: 'sw.mod.3.title', defaultMessage: 'Trazabilidad' },
  mod3Body: {
    id: 'sw.mod.3.body',
    defaultMessage: 'Cada lote con su ambiente, sus tareas y quién las hizo. Informe por sector, lote, ciclo o ejemplar.',
  },
  mod3Note: { id: 'sw.mod.3.note', defaultMessage: 'LOTE · CICLO · EJEMPLAR' },
  mod4Title: { id: 'sw.mod.4.title', defaultMessage: 'Paneles a medida' },
  mod4Body: {
    id: 'sw.mod.4.body',
    defaultMessage: 'Varios paneles por organización, con los widgets que responden a cada pregunta: qué pasa ahora, qué pasó esta semana, cómo va cada ciclo.',
  },
  mod4Note: { id: 'sw.mod.4.note', defaultMessage: 'WIDGETS · COMPARTIDOS · POR RANGO' },
  mod5Title: { id: 'sw.mod.5.title', defaultMessage: 'Planificación' },
  mod5Body: {
    id: 'sw.mod.5.body',
    defaultMessage: 'Lotes activos con su día de producción, calendario de tareas por sector y tareas por estado.',
  },
  mod5Note: { id: 'sw.mod.5.note', defaultMessage: 'LOTES · CALENDARIO · TAREAS' },
  mod6Title: { id: 'sw.mod.6.title', defaultMessage: 'Analítica' },
  mod6Body: {
    id: 'sw.mod.6.body',
    defaultMessage: 'Varias variables sobre un mismo eje de tiempo, capas de eventos y exportación a CSV.',
  },
  mod6Note: { id: 'sw.mod.6.note', defaultMessage: 'MULTI-SERIE · EVENTOS · CSV' },
  mod7Title: { id: 'sw.mod.7.title', defaultMessage: 'Alarmas' },
  mod7Body: {
    id: 'sw.mod.7.body',
    defaultMessage: 'Umbral, estado esperado y reconocimiento. Aviso por push, Telegram o mail, según elija cada usuario.',
  },
  mod7Note: { id: 'sw.mod.7.note', defaultMessage: 'PUSH · TELEGRAM · MAIL' },
  mod8Title: { id: 'sw.mod.8.title', defaultMessage: 'MCP · asistentes de IA' },
  mod8Body: {
    id: 'sw.mod.8.body',
    defaultMessage: 'Sus datos y acciones abiertos a un asistente: consulta, registra y pide confirmación antes de tocar el hardware.',
  },
  mod8Note: { id: 'sw.mod.8.note', defaultMessage: 'CLAUDE · CHATGPT · GEMINI' },

  // ── 07 panels ──
  panelsKicker: { id: 'sw.panels.kicker', defaultMessage: '08 — PANELES' },
  panelsTitle: { id: 'sw.panels.title', defaultMessage: 'Cada pregunta, su panel' },
  panelsLede: {
    id: 'sw.panels.lede',
    defaultMessage:
      'Widgets de calendario, insumos, estado de hardware, dinámicas, comparación de ciclos y alarmas. Se acomodan en la grilla, se guardan como panel y quedan disponibles para toda la organización.',
  },
  mockNote: { id: 'sw.mockNote', defaultMessage: 'MAQUETA SOBRE CAPTURAS DE LA APP · VALORES ILUSTRATIVOS' },
  dashPanel: { id: 'sw.dash.panel', defaultMessage: 'Inicio' },
  dashRange: { id: 'sw.dash.range', defaultMessage: 'Últimas 24 h' },
  dashEdit: { id: 'sw.dash.edit', defaultMessage: 'Editar' },
  wCalendar: { id: 'sw.w.calendar', defaultMessage: 'Calendario' },
  wTaskSub: { id: 'sw.w.taskSub', defaultMessage: 'Sector 2' },
  wSupplies: { id: 'sw.w.supplies', defaultMessage: 'Consumo de insumos' },
  wWater: { id: 'sw.w.water', defaultMessage: 'Fitosanitario' },
  wNutrient: { id: 'sw.w.nutrient', defaultMessage: 'Desinfectante' },
  wLast: { id: 'sw.w.last', defaultMessage: '{amount} · 8 jul' },
  wActivations: { id: 'sw.w.activations', defaultMessage: 'Últimas activaciones' },
  wDehum: { id: 'sw.w.dehum', defaultMessage: 'Deshumidificador' },
  wDehumSub: { id: 'sw.w.dehumSub', defaultMessage: 'Módulo integrado · Laboratorio' },
  wActive: { id: 'sw.w.active', defaultMessage: 'ACTIVO' },
  wMin: { id: 'sw.w.min', defaultMessage: '{n} min' },
  wDynamics: { id: 'sw.w.dynamics', defaultMessage: 'Dinámicas' },
  wTemp: { id: 'sw.w.temp', defaultMessage: 'Temperatura 1' },
  wHum: { id: 'sw.w.hum', defaultMessage: 'Humedad 1' },
  wCo2: { id: 'sw.w.co2', defaultMessage: 'CO₂ 4' },
  wCycles: { id: 'sw.w.cycles', defaultMessage: 'Comparación de ciclos' },
  wDay: { id: 'sw.w.day', defaultMessage: 'Día {d} / {total}' },
  wMatch: { id: 'sw.w.match', defaultMessage: 'COINCIDENCIA' },
  wCycleProgress: { id: 'sw.w.cycleProgress', defaultMessage: 'Progreso de ciclo' },
  wCycleName: { id: 'sw.w.cycleName', defaultMessage: 'Maduración · ciclo 3' },
  wCurrent: { id: 'sw.w.current', defaultMessage: 'Ciclo actual' },
  wReference: { id: 'sw.w.reference', defaultMessage: 'Referencia' },
  radarTemp: { id: 'sw.radar.temp', defaultMessage: 'Temp' },
  radarHum: { id: 'sw.radar.hum', defaultMessage: 'HR' },
  radarCo2: { id: 'sw.radar.co2', defaultMessage: 'CO₂' },
  radarVpd: { id: 'sw.radar.vpd', defaultMessage: 'VPD' },
  radarEc: { id: 'sw.radar.ec', defaultMessage: 'CE' },
  radarSoil: { id: 'sw.radar.soil', defaultMessage: 'Sustrato' },
  wHum5: { id: 'sw.w.hum5', defaultMessage: 'Humedad 5' },
  wHum5Sub: { id: 'sw.w.hum5Sub', defaultMessage: 'Laboratorio · Sensor 5 · TH' },
  wStatMin: { id: 'sw.w.statMin', defaultMessage: 'MÍN' },
  wStatAvg: { id: 'sw.w.statAvg', defaultMessage: 'PROM' },
  wStatMax: { id: 'sw.w.statMax', defaultMessage: 'MÁX' },
  wGantt: { id: 'sw.w.gantt', defaultMessage: 'Gantt de ciclos' },
  wAlarms: { id: 'sw.w.alarms', defaultMessage: 'Alarmas' },
  wAlarmText: { id: 'sw.w.alarmText', defaultMessage: 'Humedad 5 bajó de 60 % HR' },
  wAlarmSub: { id: 'sw.w.alarmSub', defaultMessage: 'Laboratorio · Sensor 5 · TH · 10 jul 15:00' },
  wAck: { id: 'sw.w.ack', defaultMessage: 'Reconocer' },
  stageRipening: { id: 'sw.stage.ripening', defaultMessage: 'Maduración' },
  stageCuring: { id: 'sw.stage.curing', defaultMessage: 'Curado' },
  stageDrying: { id: 'sw.stage.drying', defaultMessage: 'Secado' },
  stageStorage: { id: 'sw.stage.storage', defaultMessage: 'Almacenaje' },

  // ── 08 planning ──
  planKicker: { id: 'sw.plan.kicker', defaultMessage: '09 — PLANIFICACIÓN' },
  planTitle: { id: 'sw.plan.title', defaultMessage: 'El equipo sabe qué toca hoy' },
  planLede: {
    id: 'sw.plan.lede',
    defaultMessage:
      'Lotes activos con su día de producción, calendario de tareas por sector y tareas por estado, para todo el equipo: cada persona entra con su rol —Operario, Cultivador o Administrador— y lo que hace queda a su nombre.',
  },
  planNavPlan: { id: 'sw.plan.navPlan', defaultMessage: 'Planificación' },
  planRoom: { id: 'sw.plan.room', defaultMessage: 'Sector 2' },
  planLots: { id: 'sw.plan.lots', defaultMessage: 'LOTES ACTIVOS' },
  planDays: { id: 'sw.plan.days', defaultMessage: '{d}/{total} d' },
  planOver: { id: 'sw.plan.over', defaultMessage: '+{n} d' },
  planCalendar: { id: 'sw.plan.calendar', defaultMessage: 'CALENDARIO' },
  planToday: { id: 'sw.plan.today', defaultMessage: 'Hoy' },
  planMonth: { id: 'sw.plan.month', defaultMessage: 'Julio 2026' },
  planDow: { id: 'sw.plan.dow', defaultMessage: 'DO|LU|MA|MI|JU|VI|SÁ' },
  planTasks: { id: 'sw.plan.tasks', defaultMessage: 'TAREAS' },
  planAdd: { id: 'sw.plan.add', defaultMessage: '+ Agregar' },
  planTask1: { id: 'sw.plan.task1', defaultMessage: 'Aplicación fitosanitaria' },
  planTask2: { id: 'sw.plan.task2', defaultMessage: 'Limpieza' },
  planTaskAt: { id: 'sw.plan.taskAt', defaultMessage: '{time} · Sector 2' },
  planTask3: { id: 'sw.plan.task3', defaultMessage: 'Revisión de filtros' },
  planDone: { id: 'sw.plan.done', defaultMessage: 'Completada · operario' },

  // ── 09 analytics ──
  anaKicker: { id: 'sw.ana.kicker', defaultMessage: '10 — ANALÍTICA' },
  anaTitle: { id: 'sw.ana.title', defaultMessage: 'Todas las series, un mismo eje de tiempo' },
  anaLede: {
    id: 'sw.ana.lede',
    defaultMessage:
      'Superponga temperatura, humedad, VPD, CO₂ y el estado de cada salida. Las capas de eventos alinean con la curva las desconexiones, los cambios manuales, los cambios por automatización, las alarmas y las tareas.',
  },
  anaName: { id: 'sw.ana.name', defaultMessage: 'Analítica' },
  anaPath: { id: 'sw.ana.path', defaultMessage: 'Gestión / Analítica' },
  anaLive: { id: 'sw.ana.live', defaultMessage: 'EN VIVO' },
  anaExport: { id: 'sw.ana.export', defaultMessage: 'Exportar CSV' },
  anaF1: { id: 'sw.ana.f1', defaultMessage: 'Desconexiones' },
  anaF2: { id: 'sw.ana.f2', defaultMessage: 'Cambios manuales' },
  anaF3: { id: 'sw.ana.f3', defaultMessage: 'Cambios por automatización' },
  anaF4: { id: 'sw.ana.f4', defaultMessage: 'Alarmas' },
  anaF5: { id: 'sw.ana.f5', defaultMessage: 'Tareas' },
  anaOut2: { id: 'sw.ana.out2', defaultMessage: 'Extracción · S8' },
  anaActive: { id: 'sw.ana.active', defaultMessage: 'ACTIVA' },
  anaOn: { id: 'sw.ana.on', defaultMessage: 'Encendida' },
  anaOff: { id: 'sw.ana.off', defaultMessage: 'Apagada' },
  anaAgo: { id: 'sw.ana.ago', defaultMessage: 'hace 50 s' },
  anaTemp: { id: 'sw.ana.temp', defaultMessage: 'Temperatura · °C' },
  anaHum: { id: 'sw.ana.hum', defaultMessage: 'Humedad · % HR' },
  anaVpd: { id: 'sw.ana.vpd', defaultMessage: 'VPD · kPa' },
  anaCo2: { id: 'sw.ana.co2', defaultMessage: 'CO₂ · ppm' },

  // ── 10 rule editor ──
  rulesKicker: { id: 'sw.rules.kicker', defaultMessage: '11 — EDITOR DE REGLAS' },
  rulesTitle: { id: 'sw.rules.title', defaultMessage: 'Lógica, no casillas' },
  rulesLede: {
    id: 'sw.rules.lede',
    defaultMessage:
      'Cualquier lógica a medida: se la describe al agente en lenguaje natural y aparece armada en el lienzo, con lecturas de sensores, promedios y estados de otras salidas como condiciones, y pulsos, retardos, memorias y rangos horarios sobre la salida. Antes de mandarla al equipo, el simulador la prueba contra cada escenario: curvas de entrada, día de la semana o los datos reales de los sensores.',
  },
  rulesB1: { id: 'sw.rules.b1', defaultMessage: 'El agente la arma a partir de una frase en lenguaje natural' },
  rulesB2: { id: 'sw.rules.b2', defaultMessage: 'El simulador prueba cada escenario antes de mandarla al equipo' },
  rulesB3: { id: 'sw.rules.b3', defaultMessage: 'Lecturas, promedios, estados, pulsos, retardos, memorias y rangos horarios' },
  rulesPrompt: {
    id: 'sw.rules.prompt',
    defaultMessage:
      'Si la humedad del sector 2 supera 65 % durante 10 minutos entre las 21:00 y las 09:00, encender el deshumidificador y mantenerlo hasta que baje de 60 %.',
  },
  rulesReply: {
    id: 'sw.rules.reply',
    defaultMessage: 'Armé la automatización con seis nodos: condición, retardo, rango horario, grupo Y, memoria con reset y salida. La dejo en el editor.',
  },
  rulesTabAgent: { id: 'sw.rules.tabAgent', defaultMessage: 'Agente' },
  rulesTabEditor: { id: 'sw.rules.tabEditor', defaultMessage: 'Editor' },
  rulesTabSim: { id: 'sw.rules.tabSim', defaultMessage: 'Simulador' },
  rulesHum: { id: 'sw.rules.hum', defaultMessage: 'Humedad' },
  rulesHumSub: { id: 'sw.rules.humSub', defaultMessage: 'Sensor TH · Sector 2' },
  rulesDelaySub: { id: 'sw.rules.delaySub', defaultMessage: 'Esperar 10 min' },
  rulesDaily: { id: 'sw.rules.daily', defaultMessage: 'Todos los días' },
  rulesAnd: { id: 'sw.rules.and', defaultMessage: 'Y' },
  rulesPublish: { id: 'sw.rules.publish', defaultMessage: 'Guardar y aplicar' },
  rulesSimulate: { id: 'sw.rules.simulate', defaultMessage: 'Simular' },
  rulesMemory: { id: 'sw.rules.memory', defaultMessage: '23 % de la memoria del equipo' },

  // ── 11 genealogy ──
  genOp1: { id: 'sw.gen.op1', defaultMessage: 'Clonar' },
  genVariety: { id: 'sw.gen.variety', defaultMessage: 'Variedad' },
  genQty: { id: 'sw.gen.qty', defaultMessage: 'Cantidad' },
  genUnits: { id: 'sw.gen.units', defaultMessage: '{n} unidades' },
  genCreated: { id: 'sw.gen.created', defaultMessage: 'Creado' },
  genCreatedVal: { id: 'sw.gen.createdVal', defaultMessage: '12 may 2026' },
  genQuality: { id: 'sw.gen.quality', defaultMessage: 'Calidad' },
  genArchived: { id: 'sw.gen.archived', defaultMessage: 'Archivado' },
  genActive: { id: 'sw.gen.active', defaultMessage: 'Activo' },

  // ── 12 traceability ──
  traceKicker: { id: 'sw.trace.kicker', defaultMessage: '12 — TRAZABILIDAD' },
  traceTitle: { id: 'sw.trace.title', defaultMessage: 'Cada lote, con toda su historia' },
  traceLede: {
    id: 'sw.trace.lede',
    defaultMessage:
      'Cada lote arrastra de qué lote viene y su variedad, los sectores por los que pasó con sus variables, las tareas con sus demoras, el consumo de insumos y las alarmas que hubo. Todo queda a nombre de quien lo hizo y sale en un informe por sector, lote, ciclo o ejemplar.',
  },
  traceChip1: { id: 'sw.trace.chip1', defaultMessage: 'Genealogía y variedad' },
  traceChip2: { id: 'sw.trace.chip2', defaultMessage: 'Variables ambientales' },
  traceChip3: { id: 'sw.trace.chip3', defaultMessage: 'Tareas y demoras' },
  traceChip4: { id: 'sw.trace.chip4', defaultMessage: 'Insumos' },
  traceChip5: { id: 'sw.trace.chip5', defaultMessage: 'Alarmas reconocidas' },
  traceChip6: { id: 'sw.trace.chip6', defaultMessage: 'Informe PDF' },
  traceGen: { id: 'sw.trace.gen', defaultMessage: 'Genealogía' },
  traceRecord: { id: 'sw.trace.record', defaultMessage: 'Historial del lote' },
  traceStatTasks: { id: 'sw.trace.statTasks', defaultMessage: 'TAREAS' },
  traceStatSupplies: { id: 'sw.trace.statSupplies', defaultMessage: 'INSUMOS' },
  traceStatAlarms: { id: 'sw.trace.statAlarms', defaultMessage: 'ALARMAS' },
  traceStatDays: { id: 'sw.trace.statDays', defaultMessage: 'DURACIÓN' },
  traceDaysVal: { id: 'sw.trace.daysVal', defaultMessage: '{n} d' },
  traceEnv: { id: 'sw.trace.env', defaultMessage: 'Ambiente del ciclo · 46 días' },
  traceT5: { id: 'sw.trace.t5', defaultMessage: 'HOY 08:30' },
  traceE5: { id: 'sw.trace.e5', defaultMessage: 'Desinfección · 4 l de desinfectante · registrada por el operario' },
  traceT6: { id: 'sw.trace.t6', defaultMessage: '10 SEP' },
  traceE6: { id: 'sw.trace.e6', defaultMessage: 'Variables del día · 24,6 °C · 68 % HR · 850 ppm CO₂' },
  traceLot: { id: 'sw.trace.lot', defaultMessage: 'Lote L-202606#003 · Cámara 1' },
  traceDay: { id: 'sw.trace.day', defaultMessage: 'DÍA 46 · MADURACIÓN' },
  traceT1: { id: 'sw.trace.t1', defaultMessage: 'HOY 09:12' },
  traceE1: { id: 'sw.trace.e1', defaultMessage: 'Automatización R-07 ejecutada · deshumidificador 38 min' },
  traceT2: { id: 'sw.trace.t2', defaultMessage: 'AYER 17:40' },
  traceE2: { id: 'sw.trace.e2', defaultMessage: 'Aplicación fitosanitaria · registrada por el operario <dim>(foto adjunta · demora 2 h)</dim>' },
  traceT3: { id: 'sw.trace.t3', defaultMessage: '12 SEP 02:05' },
  traceE3: { id: 'sw.trace.e3', defaultMessage: 'Alarma de HR durante 38 min · reconocida por el turno de noche' },
  traceT4: { id: 'sw.trace.t4', defaultMessage: '01 AGO 08:00' },
  traceE4: { id: 'sw.trace.e4', defaultMessage: 'Inicio de ciclo · 120 unidades · variedad V-12 · clonado del lote M-202605#001' },
  tracePdf: { id: 'sw.trace.pdf', defaultMessage: 'Informe PDF' },
  traceCsv: { id: 'sw.trace.csv', defaultMessage: 'CSV' },
  traceNote: { id: 'sw.trace.note', defaultMessage: 'A NOMBRE DE QUIEN LO HIZO' },

  // ── 13 MCP ──
  mcpKicker: { id: 'sw.mcp.kicker', defaultMessage: '13 — MCP' },
  mcpTitle: { id: 'sw.mcp.title', defaultMessage: 'Sus datos, como herramientas' },
  mcpLede: {
    id: 'sw.mcp.lede',
    defaultMessage:
      'Growcast expone sus sectores, variables, lotes, ciclos, tareas y paneles por MCP. Un asistente —Claude, ChatGPT o Gemini— los consulta con el rol de su cuenta, registra el trabajo del día y pide confirmación antes de actuar sobre el hardware.',
  },
  mcpStat1Label: { id: 'sw.mcp.stat1Label', defaultMessage: 'ASISTENTES' },
  mcpStat1: { id: 'sw.mcp.stat1', defaultMessage: 'Claude · ChatGPT · Gemini' },
  mcpStat2Label: { id: 'sw.mcp.stat2Label', defaultMessage: 'PERMISOS' },
  mcpStat2: { id: 'sw.mcp.stat2', defaultMessage: 'Los de su rol' },
  mcpSession: { id: 'sw.mcp.session', defaultMessage: 'GROWCAST MCP · CONVERSACIÓN ILUSTRATIVA' },
  mcpU1: { id: 'sw.mcp.u1', defaultMessage: '¿Por qué subió la humedad en el sector 04 anoche?' },
  mcpA1: {
    id: 'sw.mcp.a1',
    defaultMessage:
      'La extracción estuvo apagada 38 min (02:05–02:43) por una desconexión del equipo. La HR llegó a 74 % y volvió al rango a las 03:10.',
  },
  mcpTool1: { id: 'sw.mcp.tool1', defaultMessage: 'variables · sector 04 · HR' },
  mcpTool2: { id: 'sw.mcp.tool2', defaultMessage: 'actividad · 12 sep' },
  mcpTool3: { id: 'sw.mcp.tool3', defaultMessage: 'lote L-228' },
  mcpU2: { id: 'sw.mcp.u2', defaultMessage: 'Cree una automatización para que no vuelva a pasar' },
  mcpA2: {
    id: 'sw.mcp.a2',
    defaultMessage:
      'Propongo R-09: si la extracción está apagada más de 10 min y la HR supera 68 %, encender el deshumidificador. <accent>Aplicarla al equipo requiere su confirmación.</accent>',
  },
  mcpReview: { id: 'sw.mcp.review', defaultMessage: 'Revisar' },
  mcpDiscard: { id: 'sw.mcp.discard', defaultMessage: 'Descartar' },

  // ── FAQ: shown on the site's /faq page, under this catalog ──
  faq1Q: { id: 'sw.faq.1.q', defaultMessage: '¿Necesito hardware Growcast para usar la plataforma?' },
  faq1A: {
    id: 'sw.faq.1.a',
    defaultMessage:
      'La plataforma trabaja con los equipos Growcast: sensores, equipos electrónicos de control, conectividad y datos en la nube forman parte de una misma solución.',
  },
  faq2Q: { id: 'sw.faq.2.q', defaultMessage: '¿Qué pasa si se corta internet en la instalación?' },
  faq2A: {
    id: 'sw.faq.2.a',
    defaultMessage:
      'Las automatizaciones corren en el propio equipo, así que siguen ejecutándose. Cada automatización define además un estado de seguridad: en qué queda la salida cuando la lógica no puede resolverse.',
  },
  faq3Q: { id: 'sw.faq.3.q', defaultMessage: '¿Cuántos usuarios puedo tener y con qué permisos?' },
  faq3A: {
    id: 'sw.faq.3.a',
    defaultMessage:
      'Cada persona se suma a la organización por invitación, con un rol: el Operario ejecuta y monitorea, el Cultivador gestiona la operación y el Administrador tiene control total. Los roles se acumulan.',
  },
  faq4Q: { id: 'sw.faq.4.q', defaultMessage: '¿Cómo llegan las alarmas?' },
  faq4A: {
    id: 'sw.faq.4.a',
    defaultMessage:
      'Por notificación push, Telegram o mail. Cada usuario elige sus canales y de qué eventos quiere enterarse; la alarma queda registrada en Actividad aunque no tenga canales activos.',
  },
  faq5Q: { id: 'sw.faq.5.q', defaultMessage: '¿Puedo armar mis propios paneles?' },
  faq5A: {
    id: 'sw.faq.5.a',
    defaultMessage:
      'Sí. Se crean varios paneles, se eligen los widgets y sus variables, y se acomodan en la grilla. Los paneles son de la organización: lo que crea un miembro queda disponible para el resto.',
  },
  faq6Q: { id: 'sw.faq.6.q', defaultMessage: '¿Qué es el servidor MCP y para qué sirve?' },
  faq6A: {
    id: 'sw.faq.6.a',
    defaultMessage:
      'MCP es el estándar con el que Growcast abre sus datos y acciones a un asistente de IA. Se conecta con una sola dirección y trabaja con el rol de la cuenta que lo autoriza.',
  },
  faq7Q: { id: 'sw.faq.7.q', defaultMessage: '¿El asistente puede cambiar cosas en la instalación?' },
  faq7A: {
    id: 'sw.faq.7.a',
    defaultMessage:
      'Puede crear tareas, lotes y alarmas y aplicar automatizaciones; las acciones sobre el hardware van marcadas para que pida confirmación antes de ejecutarlas. No elimina nada ni administra usuarios.',
  },
  faq8Q: { id: 'sw.faq.8.q', defaultMessage: '¿Puedo exportar los datos?' },
  faq8A: {
    id: 'sw.faq.8.a',
    defaultMessage:
      'Analítica exporta las series a CSV. Los informes de sector, lote, ciclo o ejemplar se descargan en PDF, se comparten por enlace o se envían por correo.',
  },
  faq9Q: { id: 'sw.faq.9.q', defaultMessage: '¿Cómo se cobra la plataforma?' },
  faq9A: {
    id: 'sw.faq.9.a',
    defaultMessage:
      'Por suscripción. Las automatizaciones avanzadas y las plantillas PRO piden el plan PRO, y cuánto historial se puede consultar depende del plan.',
  },
  faq10Q: { id: 'sw.faq.10.q', defaultMessage: '¿Dónde se guardan los datos?' },
  faq10A: {
    id: 'sw.faq.10.a',
    defaultMessage: 'En la nube de Growcast. Desde ahí se consultan en la app, en Analítica y en los informes.',
  },

  // ── the widgets a panel can carry (DashboardMock and the blog boards) ──
  wHardware: { id: 'sw.w.hardware', defaultMessage: 'Estado del hardware' },
  wOnline: { id: 'sw.w.online', defaultMessage: 'En línea' },
  wDeviceSub: { id: 'sw.w.deviceSub', defaultMessage: 'Ambiente 3 · 4 módulos' },
  wMod1: { id: 'sw.w.mod1', defaultMessage: 'Sensor TH · 1' },
  wMod2: { id: 'sw.w.mod2', defaultMessage: 'Sensor CO₂ · 4' },
  wMod3: { id: 'sw.w.mod3', defaultMessage: 'Sonda TEROS 12' },
  wMod4: { id: 'sw.w.mod4', defaultMessage: 'Control · 3 salidas' },
  wOutVent: { id: 'sw.w.outVent', defaultMessage: 'Ventilación' },
  wOutPump: { id: 'sw.w.outPump', defaultMessage: 'Bomba' },
  wOutExtract: { id: 'sw.w.outExtract', defaultMessage: 'Extracción' },
  wAccPower: { id: 'sw.w.accPower', defaultMessage: 'Tiempo encendido × potencia nominal' },
  wAccFlow: { id: 'sw.w.accFlow', defaultMessage: 'Tiempo encendido × caudal' },
  wNoAlarms: { id: 'sw.w.noAlarms', defaultMessage: 'Sin alarmas activas' },
  wNoAlarmsSub: { id: 'sw.w.noAlarmsSub', defaultMessage: 'Ambiente 3 · umbrales por variable' },
  wCycleMonitor: { id: 'sw.w.cycleMonitor', defaultMessage: 'Monitor de ciclo' },
  wCycleSub: { id: 'sw.w.cycleSub', defaultMessage: 'Ambiente {n} · variables, tareas y alertas' },
  wVarTemp: { id: 'sw.w.varTemp', defaultMessage: 'Temperatura 1' },
  wVarCo2: { id: 'sw.w.varCo2', defaultMessage: 'CO₂ 4' },
  wVarSoil: { id: 'sw.w.varSoil', defaultMessage: 'Sustrato 3' },
  wVarSub: { id: 'sw.w.varSub', defaultMessage: 'Ambiente 3 · {sensor}' },
  wOutClim: { id: 'sw.w.outClim', defaultMessage: 'Climatización' },
  wOutSub: { id: 'sw.w.outSub', defaultMessage: 'Módulo de control · Ambiente 3' },
  wSince: { id: 'sw.w.since', defaultMessage: 'hace {t}' },
  wOffAt: { id: 'sw.w.offAt', defaultMessage: 'desde las {t}' },
  wStatToday: { id: 'sw.w.statToday', defaultMessage: 'HOY' },
  wStatShare: { id: 'sw.w.statShare', defaultMessage: 'ENCENDIDO' },
  wStatUse: { id: 'sw.w.statUse', defaultMessage: 'CONSUMO' },
  wTasksTitle: { id: 'sw.w.tasksTitle', defaultMessage: 'Tareas' },
  wColProduct: { id: 'sw.w.colProduct', defaultMessage: 'Producto' },
  wColAmount: { id: 'sw.w.colAmount', defaultMessage: 'Cantidad' },
  wSupWater: { id: 'sw.w.supWater', defaultMessage: 'Agua' },
  wSupClean: { id: 'sw.w.supClean', defaultMessage: 'Detergente' },
})
