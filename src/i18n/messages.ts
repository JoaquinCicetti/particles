import { defineMessages } from 'react-intl'

/**
 * Single source of truth for every UI string. `defaultMessage` is the Spanish
 * (source) copy — the `es` catalog is derived from it at runtime — while the
 * `en` / `pt` catalogs live in ./locales/*.json keyed by these same ids.
 *
 * Every claim here is cut from the client's manual (docs/manual-growcast.md);
 * docs/landing-copy.md maps each string to its section. Do not add a claim
 * the manual does not make.
 */
export const M = defineMessages({
  // one label for every contact CTA — header, finale, contact section and the
  // dialog's own aria-label; the header form is uppercased in CSS
  ctaContact: { id: 'cta.contact', defaultMessage: 'Coordinar una reunión' },
  brandAria: { id: 'nav.brandAria', defaultMessage: 'Growcast — inicio' },
  navBrand: { id: 'nav.brand', defaultMessage: 'GROWCAST' },

  heroKicker: { id: 'hero.kicker', defaultMessage: 'MONITOREO, CONTROL Y TRAZABILIDAD' },
  heroTitle: { id: 'hero.title', defaultMessage: 'Su operación,<br></br>en su mano<accent>.</accent>' },
  heroBody: {
    id: 'hero.body',
    defaultMessage:
      'Growcast conecta una operación física con su teléfono, tablet o PC. Mide, registra, analiza, alerta y puede actuar sobre la operación.',
  },

  sensorsKicker: { id: 'sensors.kicker', defaultMessage: 'MEDIMOS' },
  sensorsTitle: { id: 'sensors.title', defaultMessage: 'Sensores en los puntos críticos.' },
  sensorsBody: {
    id: 'sensors.body',
    defaultMessage:
      'Temperatura, humedad, CO₂, conductividad eléctrica, pH, presión, estado de equipos: cada rubro requiere medir variables distintas.',
  },

  dataKicker: { id: 'data.kicker', defaultMessage: 'ANALIZAMOS' },
  dataTitle: { id: 'data.title', defaultMessage: 'El dato se convierte en herramienta.' },
  dataBody: {
    id: 'data.body',
    defaultMessage:
      'Condiciones actuales, gráficos históricos, tendencias, indicadores, alertas y análisis de datos personalizado, desde un mismo lugar.',
  },

  convergeKicker: { id: 'converge.kicker', defaultMessage: 'CONTROLAMOS Y REGISTRAMOS' },
  convergeTitle: { id: 'converge.title', defaultMessage: 'Todo converge en Growcast.' },
  convergeBody: {
    id: 'converge.body',
    defaultMessage:
      'Cuando la instalación lo permite, Growcast acciona equipos de forma automática o remota. Todo queda registrado: mediciones, alertas, estados de equipos y eventos.',
  },

  finaleFine: { id: 'finale.fine', defaultMessage: 'GROWCAST © 2026 — MONITOREO, CONTROL Y TRAZABILIDAD' },
  hint: { id: 'hint', defaultMessage: 'DESPLÁCESE PARA EXPLORAR' },

  // sensor metric cards
  mTempLabel: { id: 'metric.temp.label', defaultMessage: 'TEMPERATURA' },
  mHumLabel: { id: 'metric.hum.label', defaultMessage: 'HUMEDAD' },
  mCo2Label: { id: 'metric.co2.label', defaultMessage: 'CO₂' },
  mEcLabel: { id: 'metric.ec.label', defaultMessage: 'CONDUCTIVIDAD' },
  mPhLabel: { id: 'metric.ph.label', defaultMessage: 'pH' },
  mPressLabel: { id: 'metric.press.label', defaultMessage: 'PRESIÓN' },

  // scroll phase ticker — the manual's five stages (§3)
  phase1: { id: 'phase.1', defaultMessage: '01 / LA OPERACIÓN' },
  phase2: { id: 'phase.2', defaultMessage: '02 / MEDIMOS' },
  phase3: { id: 'phase.3', defaultMessage: '03 / CONECTAMOS' },
  phase4: { id: 'phase.4', defaultMessage: '04 / ANALIZAMOS' },
  phase5: { id: 'phase.5', defaultMessage: '05 / CONTROLAMOS Y REGISTRAMOS' },
  phase6: { id: 'phase.6', defaultMessage: '06 / GROWCAST' },

  // contact dialog — WhatsApp is the sales contact channel only
  dialogKicker: { id: 'dialog.kicker', defaultMessage: 'COORDINEMOS' },
  dialogTitle: { id: 'dialog.title', defaultMessage: 'Hablemos de su operación' },
  dialogSub: {
    id: 'dialog.sub',
    defaultMessage: 'Le respondemos por WhatsApp. Déjenos su nombre y un mensaje y abrimos la conversación.',
  },
  dialogNameLabel: { id: 'dialog.nameLabel', defaultMessage: 'Nombre' },
  dialogNamePlaceholder: { id: 'dialog.namePlaceholder', defaultMessage: 'Su nombre o establecimiento' },
  dialogMsgLabel: { id: 'dialog.msgLabel', defaultMessage: 'Mensaje' },
  dialogSend: { id: 'dialog.send', defaultMessage: 'Enviar por WhatsApp' },
  dialogClose: { id: 'dialog.close', defaultMessage: 'Cerrar' },
  dialogDefaultMsg: {
    id: 'dialog.defaultMsg',
    defaultMessage: 'Hola Growcast, me gustaría coordinar una reunión para conocer la plataforma.',
  },
  dialogNamePrefix: { id: 'dialog.namePrefix', defaultMessage: 'Soy {name}. ' },

  // ── solutions (in-flow sections after the finale) ─────────────
  navMenu: { id: 'nav.menu', defaultMessage: 'Menú' },
  navInicio: { id: 'nav.inicio', defaultMessage: 'INICIO' },
  navCultivo: { id: 'nav.cultivo', defaultMessage: 'CULTIVO/INDOOR' },
  navSilos: { id: 'nav.silos', defaultMessage: 'SILOS' },
  navMaduracion: { id: 'nav.maduracion', defaultMessage: 'MADURACIÓN' },
  navContacto: { id: 'nav.contacto', defaultMessage: 'CONTACTO' },
  navApp: { id: 'nav.app', defaultMessage: 'Ingresar a la app' },

  // ── legal: link labels and page chrome; the documents themselves are
  //    Spanish-only copy in src/legal/content.ts ─────────────────────
  legalNavAria: { id: 'legal.navAria', defaultMessage: 'Legales' },
  legalTerms: { id: 'legal.terms', defaultMessage: 'Términos y condiciones' },
  legalPrivacy: { id: 'legal.privacy', defaultMessage: 'Política de privacidad' },
  legalRegret: { id: 'legal.regret', defaultMessage: 'Botón de arrepentimiento' },
  legalBack: { id: 'legal.back', defaultMessage: 'Volver al inicio' },
  legalSpanishOnly: { id: 'legal.spanishOnly', defaultMessage: 'Documento disponible solo en español.' },
  notFoundTitle: { id: 'notFound.title', defaultMessage: 'Página no encontrada' },
  regretFormTitle: { id: 'regret.formTitle', defaultMessage: 'Solicitar la revocación' },
  regretFormSub: {
    id: 'regret.formSub',
    defaultMessage: 'Complete sus datos y se abrirá su correo con la solicitud lista para enviar a {email}.',
  },
  regretName: { id: 'regret.name', defaultMessage: 'Nombre y apellido' },
  regretEmail: { id: 'regret.email', defaultMessage: 'Email' },
  regretPhone: { id: 'regret.phone', defaultMessage: 'Teléfono' },
  regretInvoice: { id: 'regret.invoice', defaultMessage: 'N.º de factura o de serie del producto' },
  regretRefund: { id: 'regret.refund', defaultMessage: 'Reintegro' },
  regretRefundBank: { id: 'regret.refundBank', defaultMessage: 'Devolución a mi cuenta bancaria' },
  regretRefundVoucher: { id: 'regret.refundVoucher', defaultMessage: 'Voucher por el valor del reembolso' },
  regretBank: { id: 'regret.bank', defaultMessage: 'CBU o alias de la cuenta' },
  regretNotes: { id: 'regret.notes', defaultMessage: 'Comentarios (opcional)' },
  regretSend: { id: 'regret.send', defaultMessage: 'Enviar solicitud por email' },
  finaleMore: { id: 'finale.more', defaultMessage: 'VER SOLUCIONES' },

  // block headings — the manual's own §5 headings
  solImplTitle: { id: 'sol.implTitle', defaultMessage: 'QUÉ CONTROLA' },
  solSolveTitle: { id: 'sol.solveTitle', defaultMessage: 'QUÉ PODEMOS RESOLVER' },
  solFigureTag: { id: 'sol.figureTag', defaultMessage: 'ESQUEMA DE CONEXIÓN' },

  // 02 — producción bajo cubierta o salas (manual §5.2)
  cultivoKicker: { id: 'sol.cultivo.kicker', defaultMessage: '02 / BAJO CUBIERTA Y SALAS' },
  cultivoTitle: { id: 'sol.cultivo.title', defaultMessage: 'Cada sala, en una misma plataforma.' },
  cultivoLede: {
    id: 'sol.cultivo.lede',
    defaultMessage:
      'Temperatura, humedad, CO₂, ventilación, riego, sustrato, agua y nutrición cambian permanentemente. Pequeños desvíos sostenidos en el tiempo pueden impactar en calidad, productividad, sanidad o eficiencia.',
  },
  // one designer per solution — our own tool, not a claim from the manual
  cultivoDesignCta: { id: 'sol.cultivo.designCta', defaultMessage: 'Diseñe su sala' },
  silosDesignCta: { id: 'sol.silos.designCta', defaultMessage: 'Diseñe su silo' },
  maduracionDesignCta: { id: 'sol.maduracion.designCta', defaultMessage: 'Diseñe su cámara' },
  // sala and cámara are feminine, so they share one note; silo gets its own
  designNote: {
    id: 'sol.designNote',
    defaultMessage: 'ÁRMELA EN 3D Y PIDA SU COTIZACIÓN · GRATIS, SIN REGISTRO',
  },
  silosDesignNote: {
    id: 'sol.silos.designNote',
    defaultMessage: 'ÁRMELO EN 3D Y PIDA SU COTIZACIÓN · GRATIS, SIN REGISTRO',
  },
  cultivoImpl1: { id: 'sol.cultivo.impl.1', defaultMessage: 'Ventilación y extracción.' },
  cultivoImpl2: { id: 'sol.cultivo.impl.2', defaultMessage: 'Calefacción y refrigeración.' },
  cultivoImpl3: { id: 'sol.cultivo.impl.3', defaultMessage: 'Riego, nutrición y nebulización.' },
  cultivoImpl4: { id: 'sol.cultivo.impl.4', defaultMessage: 'Inyección de CO₂ y otros periféricos eléctricos, según instalación.' },
  cultivoSolve1: { id: 'sol.cultivo.solve.1', defaultMessage: 'Medición manual de condiciones ambientales.' },
  cultivoSolve2: { id: 'sol.cultivo.solve.2', defaultMessage: 'Falta de alertas cuando una variable sale de rango.' },
  cultivoSolve3: { id: 'sol.cultivo.solve.3', defaultMessage: 'Falta de registros históricos por ciclo, sala o lote.' },
  cultivoSolve4: { id: 'sol.cultivo.solve.4', defaultMessage: 'Dificultad para sostener criterios de manejo cuando cambia el equipo de trabajo.' },
  cultivoStat1: { id: 'sol.cultivo.stat.1', defaultMessage: 'TEMPERATURA' },
  cultivoStat2: { id: 'sol.cultivo.stat.2', defaultMessage: 'HUMEDAD' },
  cultivoStat3: { id: 'sol.cultivo.stat.3', defaultMessage: 'EC' },
  cultivoFigure: { id: 'sol.cultivo.figure', defaultMessage: 'Sensores por sala → tablero Growcast → riego y ventilación' },

  // 01 — acopios de granos y plantas (manual §5.1)
  silosKicker: { id: 'sol.silos.kicker', defaultMessage: '01 / ACOPIOS DE GRANOS' },
  silosTitle: { id: 'sol.silos.title', defaultMessage: 'Cada silo, desde su propia mano.' },
  silosLede: {
    id: 'sol.silos.lede',
    defaultMessage:
      'La temperatura, la humedad, el CO₂, las condiciones exteriores y el uso de la aireación influyen directamente en la calidad del producto almacenado y en el consumo energético.',
  },
  silosImpl1: { id: 'sol.silos.impl.1', defaultMessage: 'Aireadores.' },
  silosImpl2: { id: 'sol.silos.impl.2', defaultMessage: 'Extractores.' },
  silosImpl3: { id: 'sol.silos.impl.3', defaultMessage: 'Accionamiento remoto o automático, según la estrategia operativa definida.' },
  silosImpl4: { id: 'sol.silos.impl.4', defaultMessage: 'Registro de cuándo, cuánto y bajo qué condiciones se usó la aireación.' },
  silosSolve1: { id: 'sol.silos.solve.1', defaultMessage: 'Falta de monitoreo continuo dentro de los silos.' },
  silosSolve2: { id: 'sol.silos.solve.2', defaultMessage: 'Aireación operada manualmente o sin registros.' },
  silosSolve3: { id: 'sol.silos.solve.3', defaultMessage: 'Consumo energético innecesario por falta de información.' },
  silosSolve4: { id: 'sol.silos.solve.4', defaultMessage: 'Detección tardía de condiciones críticas o extremas.' },
  silosStat1: { id: 'sol.silos.stat.1', defaultMessage: 'TEMP. INTERIOR' },
  silosStat2: { id: 'sol.silos.stat.2', defaultMessage: 'CO₂' },
  silosStat3: { id: 'sol.silos.stat.3', defaultMessage: 'HR INTERIOR' },
  silosFigure: { id: 'sol.silos.figure', defaultMessage: 'Sensores en el silo → tablero Growcast → aireadores' },

  // 03 — quesos y chacinados (manual §5.5)
  maduracionKicker: { id: 'sol.maduracion.kicker', defaultMessage: '03 / QUESOS Y CHACINADOS' },
  maduracionTitle: { id: 'sol.maduracion.title', defaultMessage: 'Cada ciclo, registrado.' },
  maduracionLede: {
    id: 'sol.maduracion.lede',
    defaultMessage:
      'En quesos, chacinados y otros alimentos madurados, las condiciones acumuladas durante el proceso pueden ser tan importantes como la receta o la materia prima.',
  },
  maduracionImpl1: { id: 'sol.maduracion.impl.1', defaultMessage: 'Ventilación y extracción.' },
  maduracionImpl2: { id: 'sol.maduracion.impl.2', defaultMessage: 'Calefacción y refrigeración.' },
  maduracionImpl3: { id: 'sol.maduracion.impl.3', defaultMessage: 'Humidificación y deshumidificación.' },
  maduracionImpl4: { id: 'sol.maduracion.impl.4', defaultMessage: 'Otros equipos de manejo ambiental, según instalación.' },
  maduracionSolve1: { id: 'sol.maduracion.solve.1', defaultMessage: 'Control manual de salas.' },
  maduracionSolve2: { id: 'sol.maduracion.solve.2', defaultMessage: 'Falta de alertas ante desvíos.' },
  maduracionSolve3: { id: 'sol.maduracion.solve.3', defaultMessage: 'Variabilidad entre lotes.' },
  maduracionSolve4: { id: 'sol.maduracion.solve.4', defaultMessage: 'Falta de evidencia para analizar qué ocurrió durante un proceso.' },
  maduracionStat1: { id: 'sol.maduracion.stat.1', defaultMessage: 'TEMPERATURA' },
  maduracionStat2: { id: 'sol.maduracion.stat.2', defaultMessage: 'HUMEDAD' },
  maduracionStat3: { id: 'sol.maduracion.stat.3', defaultMessage: 'CO₂' },
  maduracionFigure: { id: 'sol.maduracion.figure', defaultMessage: 'Sensores por cámara → tablero Growcast → refrigeración y humidificación' },

  // contact section
  contactKicker: { id: 'contact.kicker', defaultMessage: 'CONTACTO' },
  contactTitle: { id: 'contact.title', defaultMessage: 'Hablemos de su operación.' },
  contactBody: {
    id: 'contact.body',
    defaultMessage:
      '¿Existe algún proceso importante que hoy se resuelve "a ojo", sin datos? Cada implementación comienza entendiendo la operación.',
  },
  contactLocation: { id: 'contact.location', defaultMessage: 'ROSARIO, SANTA FE, ARGENTINA' },

  // solutions — intro, applications, measured variables, how Growcast acts
  solutionsKicker: { id: 'solutions.kicker', defaultMessage: 'SOLUCIONES' },
  solutionsTitle: { id: 'solutions.title', defaultMessage: 'Una misma base tecnológica, distintas operaciones.' },
  solutionsBody: {
    id: 'solutions.body',
    defaultMessage:
      'Las soluciones cambian según el rubro, pero la lógica es siempre la misma: medir una variable importante, registrar lo que ocurre, interpretar la información y, cuando es posible, controlar los equipos.',
  },
  solWhoTitle: { id: 'sol.whoTitle', defaultMessage: 'APLICACIONES' },
  solMeasureTitle: { id: 'sol.measureTitle', defaultMessage: 'QUÉ MIDE' },
  solStepsTitle: { id: 'sol.stepsTitle', defaultMessage: 'CÓMO ACTÚA GROWCAST' },
  step1Title: { id: 'sol.step.1.title', defaultMessage: 'Medimos' },
  step2Title: { id: 'sol.step.2.title', defaultMessage: 'Analizamos y alertamos' },
  step3Title: { id: 'sol.step.3.title', defaultMessage: 'Controlamos y registramos' },

  // measured-variable chips — only what the manual's "Qué mide" lists
  varTemp: { id: 'var.temp', defaultMessage: 'Temperatura' },
  varHum: { id: 'var.hum', defaultMessage: 'Humedad' },
  varCo2: { id: 'var.co2', defaultMessage: 'CO₂' },
  varCo2IfApplies: { id: 'var.co2IfApplies', defaultMessage: 'CO₂ (si aplica)' },
  varEc: { id: 'var.ec', defaultMessage: 'Conductividad eléctrica' },
  varPh: { id: 'var.ph', defaultMessage: 'pH' },
  varVpd: { id: 'var.vpd', defaultMessage: 'VPD' },
  varSubstrate: { id: 'var.substrate', defaultMessage: 'Humedad de sustrato' },
  varTempIn: { id: 'var.tempIn', defaultMessage: 'Temperatura interior' },
  varHumIn: { id: 'var.humIn', defaultMessage: 'Humedad relativa interior' },
  varTempOut: { id: 'var.tempOut', defaultMessage: 'Temperatura exterior' },
  varHumOut: { id: 'var.humOut', defaultMessage: 'Humedad relativa exterior' },
  varFans: { id: 'var.fans', defaultMessage: 'Estado de aireadores' },
  varEquip: { id: 'var.equip', defaultMessage: 'Estado de equipos' },
  varHours: { id: 'var.hours', defaultMessage: 'Horas de funcionamiento' },

  cultivoWho: {
    id: 'sol.cultivo.who',
    defaultMessage:
      'Frutas y verduras, hongos, hidroponía, flores ornamentales, viveros, fitomejoramiento, procesos biotecnológicos y salas con ambiente controlado.',
  },
  cultivoStep1: { id: 'sol.cultivo.step.1', defaultMessage: 'Instalamos sensores en cada sala, invernadero o sector, en los puntos relevantes de su proceso.' },
  cultivoStep2: { id: 'sol.cultivo.step.2', defaultMessage: 'Visualice cada espacio desde una misma plataforma: detecte desvíos en tiempo real, reciba alertas y compare ambientes.' },
  cultivoStep3: { id: 'sol.cultivo.step.3', defaultMessage: 'Growcast confecciona registros históricos por ciclo, sala o lote y, cuando la instalación lo permite, automatiza tareas repetitivas.' },

  silosWho: {
    id: 'sol.silos.who',
    defaultMessage: 'Acopios de granos, fábricas de alimentos balanceados, semilleros, molinos harineros, acondicionadoras y malterías.',
  },
  silosStep1: { id: 'sol.silos.step.1', defaultMessage: 'Instalamos sensores en cada silo: temperatura, humedad relativa y CO₂ interiores, junto con las condiciones exteriores.' },
  silosStep2: { id: 'sol.silos.step.2', defaultMessage: 'Growcast centraliza la información de cada silo: condiciones actuales, históricos, alertas y comparación entre silos.' },
  silosStep3: { id: 'sol.silos.step.3', defaultMessage: 'Cuando el sistema se integra a la aireación, los aireadores pueden accionarse de forma remota o automática según la estrategia operativa definida, y queda registrado cuándo, cuánto y bajo qué condiciones se usaron.' },

  maduracionWho: {
    id: 'sol.maduracion.who',
    defaultMessage:
      'Salas de maduración de quesos, secaderos de chacinados, cámaras de maduración y de conservación, y depósitos con condiciones ambientales críticas.',
  },
  maduracionStep1: { id: 'sol.maduracion.step.1', defaultMessage: 'Instalamos sensores en cada sala, cámara o secadero.' },
  maduracionStep2: { id: 'sol.maduracion.step.2', defaultMessage: 'Visualice las condiciones en tiempo real, reciba alertas ante desvíos y compare ciclos de maduración o secado.' },
  maduracionStep3: { id: 'sol.maduracion.step.3', defaultMessage: 'Registramos la evolución de las condiciones de cada lote y, cuando la instalación lo permite, nos integramos con los equipos de control ambiental.' },

  // ── /hardware: the Growcast + device page (manual §2–§4 + labels printed on the device)
  hwNav: { id: 'hw.nav', defaultMessage: 'HARDWARE' },
  hwDocTitle: { id: 'hw.docTitle', defaultMessage: 'Hardware — Growcast' },
  hwKicker: { id: 'hw.kicker', defaultMessage: '01 — HARDWARE' },
  hwTitle: { id: 'hw.title', defaultMessage: 'Growcast<accent>+</accent>' },
  hwLede: {
    id: 'hw.lede',
    defaultMessage:
      'Sensores, equipos electrónicos de control y conectividad: la parte física de la plataforma Growcast. Mide en el lugar, envía la información a la nube y, cuando la instalación lo permite, acciona equipos.',
  },
  hwChipOutputs: { id: 'hw.chip.outputs', defaultMessage: '3 salidas' },
  hwChipSensors: { id: 'hw.chip.sensors', defaultMessage: 'Sensores' },
  hwChipDevices: { id: 'hw.chip.devices', defaultMessage: 'Dispositivos' },
  hwChipEthernet: { id: 'hw.chip.ethernet', defaultMessage: 'Ethernet' },
  hwSeeEquipment: { id: 'hw.seeEquipment', defaultMessage: 'Ver los equipos' },
  hwLoading: { id: 'hw.loading', defaultMessage: 'CARGANDO MODELO 3D' },

  // the pinned story: the manual's stages, seen from the device
  hwStep1Title: { id: 'hw.step.1.title', defaultMessage: 'Medimos' },
  hwStep1Body: {
    id: 'hw.step.1.body',
    defaultMessage:
      'Sensores en los puntos relevantes de la operación: temperatura, humedad, CO₂, humedad del suelo, conductividad, pH, presión, estado de equipos.',
  },
  hwStep2Title: { id: 'hw.step.2.title', defaultMessage: 'Conectamos' },
  hwStep2Body: {
    id: 'hw.step.2.body',
    defaultMessage:
      'Los sensores y equipos se conectan al sistema Growcast. La información se recopila y se envía continuamente a la plataforma.',
  },
  hwStep3Title: { id: 'hw.step.3.title', defaultMessage: 'Controlamos' },
  hwStep3Body: {
    id: 'hw.step.3.body',
    defaultMessage:
      'Tres salidas para equipos eléctricos. Cuando la instalación lo permite, Growcast los acciona automáticamente o de forma remota desde su dispositivo.',
  },
  hwStep4Title: { id: 'hw.step.4.title', defaultMessage: 'Registramos' },
  hwStep4Body: {
    id: 'hw.step.4.body',
    defaultMessage:
      'Todo lo que ocurre queda registrado: mediciones, alertas, estados de equipos y eventos históricos, para comparar períodos y construir trazabilidad operativa.',
  },

  // capabilities — the manual's §4 headings, one line each
  hwCapKicker: { id: 'hw.cap.kicker', defaultMessage: '02 — CAPACIDADES' },
  hwCapTitle: { id: 'hw.cap.title', defaultMessage: 'Lo que se repite en todas las aplicaciones.' },
  hwCap1Title: { id: 'hw.cap.1.title', defaultMessage: 'Monitoreo en tiempo real' },
  hwCap1Body: { id: 'hw.cap.1.body', defaultMessage: 'Conocer qué está ocurriendo sin depender de recorridas, controles presenciales o mediciones aisladas.' },
  hwCap2Title: { id: 'hw.cap.2.title', defaultMessage: 'Alertas tempranas' },
  hwCap2Body: { id: 'hw.cap.2.body', defaultMessage: 'Aviso cuando una variable alcanza una condición definida o se detecta un desvío relevante.' },
  hwCap3Title: { id: 'hw.cap.3.title', defaultMessage: 'Automatización' },
  hwCap3Body: { id: 'hw.cap.3.body', defaultMessage: 'Control de equipos por mediciones de sensores, horarios o intervalos, individuales o simultáneos.' },
  hwCap4Title: { id: 'hw.cap.4.title', defaultMessage: 'Información histórica' },
  hwCap4Body: { id: 'hw.cap.4.body', defaultMessage: 'La evolución de variables y equipos, para revisar qué ocurrió y comparar períodos.' },
  hwCap5Title: { id: 'hw.cap.5.title', defaultMessage: 'Indicadores' },
  hwCap5Body: { id: 'hw.cap.5.body', defaultMessage: 'Los datos individuales se transforman en indicadores específicos para cada actividad.' },
  hwCap6Title: { id: 'hw.cap.6.title', defaultMessage: 'Trazabilidad y gestión' },
  hwCap6Body: { id: 'hw.cap.6.body', defaultMessage: 'Registro de ciclos, lotes, eventos, tareas, condiciones ambientales y actividades realizadas.' },

  // the sensor, scrubbed by scroll
  hwSensorKicker: { id: 'hw.sensor.kicker', defaultMessage: '03 — MEDIMOS' },
  hwSensorTitle: { id: 'hw.sensor.title', defaultMessage: 'Sensor de temperatura, humedad y CO₂' },
  hwSensor1: { id: 'hw.sensor.1', defaultMessage: 'Temperatura, humedad y CO₂ en un solo sensor, instalado en los puntos relevantes de la operación.' },
  hwSensor2: { id: 'hw.sensor.2', defaultMessage: 'La información se recopila y se envía continuamente a la plataforma Growcast, desde un mismo lugar y en un dispositivo.' },
  hwSensor3: { id: 'hw.sensor.3', defaultMessage: 'El sistema alerta cuando una variable alcanza una condición definida o cuando se detecta un desvío relevante.' },
  hwSensorChipNow: { id: 'hw.sensor.chip.now', defaultMessage: 'Condiciones actuales' },
  hwSensorChipHistory: { id: 'hw.sensor.chip.history', defaultMessage: 'Gráficos históricos' },
  hwSensorChipTrends: { id: 'hw.sensor.chip.trends', defaultMessage: 'Tendencias' },
  hwSensorChipAlerts: { id: 'hw.sensor.chip.alerts', defaultMessage: 'Alertas tempranas' },
  hwSensorChipDeviations: { id: 'hw.sensor.chip.deviations', defaultMessage: 'Desvíos relevantes' },
  hwSensorChipCompare: { id: 'hw.sensor.chip.compare', defaultMessage: 'Comparar sectores' },

  // the equipment
  hwEcoKicker: { id: 'hw.eco.kicker', defaultMessage: '04 — EQUIPOS' },
  hwEcoTitle: { id: 'hw.eco.title', defaultMessage: 'Un equipo, sus sensores y sus salidas.' },
  hwEcoBody: { id: 'hw.eco.body', defaultMessage: 'Los sensores y equipos se conectan al sistema Growcast, y la información se centraliza en un mismo lugar.' },
  hwEco1Tag: { id: 'hw.eco.1.tag', defaultMessage: 'EQUIPO' },
  hwEco1Title: { id: 'hw.eco.1.title', defaultMessage: 'Growcast +' },
  hwEco1Body: { id: 'hw.eco.1.body', defaultMessage: 'Recibe los sensores, se conecta a la plataforma y, cuando la instalación lo permite, acciona equipos eléctricos.' },
  hwEco2Tag: { id: 'hw.eco.2.tag', defaultMessage: 'SALIDAS' },
  hwEco2Title: { id: 'hw.eco.2.title', defaultMessage: 'Tres salidas' },
  hwEco2Body: { id: 'hw.eco.2.body', defaultMessage: 'Accionamiento automático o remoto de equipos eléctricos, desde su dispositivo.' },
  hwEco3Tag: { id: 'hw.eco.3.tag', defaultMessage: 'SENSOR' },
  hwEco3Title: { id: 'hw.eco.3.title', defaultMessage: 'Temperatura, humedad y CO₂' },
  hwEco3Body: { id: 'hw.eco.3.body', defaultMessage: 'Se instala en los puntos relevantes de la operación y envía la información de manera continua.' },

  // spec sheet + FAQ — from the Claude Design mock and the labels printed on the device; every value is a draft until engineering confirms it
  hwSpecKicker: { id: 'hw.spec.kicker', defaultMessage: "05 — FICHA TÉCNICA" },
  hwSpecTitle: { id: 'hw.spec.title', defaultMessage: "Growcast +" },
  hwSpecLede: { id: 'hw.spec.lede', defaultMessage: "Equipo de control con tres salidas integradas, puertos para sensores y dispositivos, y conexión a la plataforma." },
  hwDraftNote: { id: 'hw.draftNote', defaultMessage: "VALORES DE MAQUETA — A CONFIRMAR CON INGENIERÍA" },
  hwSpec1K: { id: 'hw.spec.1.k', defaultMessage: "Alimentación" },
  hwSpec1V: { id: 'hw.spec.1.v', defaultMessage: "220 V AC · entrada IEC" },
  hwSpec2K: { id: 'hw.spec.2.k', defaultMessage: "Salidas" },
  hwSpec2V: { id: 'hw.spec.2.v', defaultMessage: "3 × tomacorriente 220 V AC · máx. 10 A" },
  hwSpec3K: { id: 'hw.spec.3.k', defaultMessage: "Puertos" },
  hwSpec3V: { id: 'hw.spec.3.v', defaultMessage: "Sensores · Dispositivos · Ethernet (RJ45)" },
  hwSpec4K: { id: 'hw.spec.4.k', defaultMessage: "Conectividad" },
  hwSpec4V: { id: 'hw.spec.4.v', defaultMessage: "Ethernet · antena inalámbrica" },
  hwSpec5K: { id: 'hw.spec.5.k', defaultMessage: "Indicadores" },
  hwSpec5V: { id: 'hw.spec.5.v', defaultMessage: "LED de encendido, estado, nube y error" },
  hwSpec6K: { id: 'hw.spec.6.k', defaultMessage: "Automatizaciones" },
  hwSpec6V: { id: 'hw.spec.6.v', defaultMessage: "Por mediciones de sensores, horarios o intervalos" },
  hwSpec7K: { id: 'hw.spec.7.k', defaultMessage: "Montaje" },
  hwSpec7V: { id: 'hw.spec.7.v', defaultMessage: "Soportes para fijación a pared" },
  hwSpec8K: { id: 'hw.spec.8.k', defaultMessage: "Origen" },
  hwSpec8V: { id: 'hw.spec.8.v', defaultMessage: "Industria Argentina" },
  hwFaqKicker: { id: 'hw.faq.kicker', defaultMessage: "06 — PREGUNTAS" },
  hwFaqTitle: { id: 'hw.faq.title', defaultMessage: "Hardware · FAQ" },
  hwFaqNote: { id: 'hw.faq.note', defaultMessage: "RESPUESTAS DE MAQUETA — A CONFIRMAR" },
  hwFaq1Q: { id: 'hw.faq.1.q', defaultMessage: "¿Growcast + funciona sin internet?" },
  hwFaq1A: { id: 'hw.faq.1.a', defaultMessage: "Sí. Mide, evalúa reglas y acciona salidas de forma local; guarda el registro y sincroniza al reconectar." },
  hwFaq2Q: { id: 'hw.faq.2.q', defaultMessage: "¿Cuántos sensores y equipos puedo conectar?" },
  hwFaq2A: { id: 'hw.faq.2.a', defaultMessage: "Los puertos SENSORES y DISPOSITIVOS reciben los sensores y equipos Growcast; la cantidad depende de la instalación." },
  hwFaq3Q: { id: 'hw.faq.3.q', defaultMessage: "¿Puedo usar sensores que ya tengo instalados?" },
  hwFaq3A: { id: 'hw.faq.3.a', defaultMessage: "Depende del tipo de sensor. Lo relevamos en la visita técnica." },
  hwFaq4Q: { id: 'hw.faq.4.q', defaultMessage: "¿Qué carga soportan las salidas?" },
  hwFaq4A: { id: 'hw.faq.4.a', defaultMessage: "Tres tomacorrientes de 220 V AC, máximo 10 A en total; para cargas mayores se usa contactor." },
  hwFaq5Q: { id: 'hw.faq.5.q', defaultMessage: "¿Cómo se instala? ¿Necesito un electricista?" },
  hwFaq5A: { id: 'hw.faq.5.a', defaultMessage: "Se fija a la pared por sus soportes y se enchufa a 220 V. Para el cableado de potencia de los equipos recomendamos personal matriculado." },
  hwFaq6Q: { id: 'hw.faq.6.q', defaultMessage: "¿Sirve para silos y maduración, o sólo para salas?" },
  hwFaq6A: { id: 'hw.faq.6.a', defaultMessage: "El mismo equipo cubre los tres casos; cambian los sensores y los equipos que controla." },
  hwFaq7Q: { id: 'hw.faq.7.q', defaultMessage: "¿Se integra con equipos que ya tengo?" },
  hwFaq7A: { id: 'hw.faq.7.a', defaultMessage: "Cuando la instalación lo permite, Growcast acciona equipos eléctricos existentes a través de sus salidas." },
  hwFaq8Q: { id: 'hw.faq.8.q', defaultMessage: "¿Cómo se actualiza el firmware?" },
  hwFaq8A: { id: 'hw.faq.8.a', defaultMessage: "Desde la plataforma, de forma remota." },
  hwFaq9Q: { id: 'hw.faq.9.q', defaultMessage: "¿Qué garantía y soporte tiene el equipo?" },
  hwFaq9A: { id: 'hw.faq.9.a', defaultMessage: "Pendiente de definir." },
  hwFaq10Q: { id: 'hw.faq.10.q', defaultMessage: "¿Cómo cotizo una instalación completa?" },
  hwFaq10A: { id: 'hw.faq.10.a', defaultMessage: "Con el diseñador arma el layout de su sala, silo o cámara y obtiene la lista de materiales." },

  // shared hardware labels for the three schematics (short — rendered inside the SVG)
  figPhone: { id: 'sol.fig.phone', defaultMessage: 'SU TELÉFONO' },
  figApp: { id: 'sol.fig.app', defaultMessage: 'APP GROWCAST' },
  figLive: { id: 'sol.fig.live', defaultMessage: 'EN VIVO' },

  // silo illustration labels (short — rendered inside the SVG)
  siloLblProbes: { id: 'silo.lbl.probes', defaultMessage: 'T° · HR INTERIOR' },
  siloLblNode: { id: 'silo.lbl.node', defaultMessage: 'NODO' },
  siloLblFan: { id: 'silo.lbl.fan', defaultMessage: 'AIREADOR' },
  siloLblHot: { id: 'silo.lbl.hot', defaultMessage: 'DESVÍO' },
  siloAria: { id: 'silo.aria', defaultMessage: 'Esquema: los sensores dentro del silo y un sensor de CO₂ envían sus lecturas al tablero Growcast, que acciona el aireador; todo se ve en tiempo real en su teléfono.' },
  // grow-room illustration labels
  grLblLights: { id: 'grow.lbl.lights', defaultMessage: 'LUCES' },
  grLblSensor: { id: 'grow.lbl.sensor', defaultMessage: 'T° · HR · CO₂' },
  grLblIrrig: { id: 'grow.lbl.irrig', defaultMessage: 'RIEGO' },
  grLblEcph: { id: 'grow.lbl.ecph', defaultMessage: 'EC · pH' },
  grLblControl: { id: 'grow.lbl.control', defaultMessage: 'CONTROL' },
  grLblRoom: { id: 'grow.lbl.room', defaultMessage: 'SALA DE CULTIVO' },
  grAria: { id: 'grow.aria', defaultMessage: 'Esquema: los sensores de la sala envían temperatura, humedad, CO₂, EC y pH al tablero Growcast, que acciona luces, ventilación y riego; todo se ve en tiempo real en su teléfono.' },

  // curing-room illustration labels
  crLblSensor: { id: 'cure.lbl.sensor', defaultMessage: 'T° · HR' },
  crLblCo2: { id: 'cure.lbl.co2', defaultMessage: 'CO₂' },
  crLblCold: { id: 'cure.lbl.cold', defaultMessage: 'FRÍO' },
  crLblHum: { id: 'cure.lbl.hum', defaultMessage: 'HUMIDIFICADOR' },
  crLblRack: { id: 'cure.lbl.rack', defaultMessage: 'ESTANTERÍA DE MADURACIÓN' },
  crAria: { id: 'cure.aria', defaultMessage: 'Esquema: los sensores de la sala de maduración envían temperatura, humedad y CO₂ al tablero Growcast, que acciona la refrigeración y el humidificador; todo se ve en tiempo real en su teléfono.' },
})
