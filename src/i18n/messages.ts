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
  /** the header's short form of the same call, beside its calendar glyph */
  ctaContactShort: { id: 'cta.contact.short', defaultMessage: 'Reunión' },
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
  themeLight: { id: 'site.theme.light', defaultMessage: 'Tema claro' },
  themeDark: { id: 'site.theme.dark', defaultMessage: 'Tema oscuro' },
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
  // the root error page: a route chunk that would not load, or a render error
  routeErrorTitle: { id: 'routeError.title', defaultMessage: 'No pudimos cargar esta página.' },
  routeErrorRetry: { id: 'routeError.retry', defaultMessage: 'Reintentar' },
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

  // ── each solution's own page: the manual's §5 blocks in full — its
  // context, every situation, every application, and (silos) the indicators
  solContextTitle: { id: 'sol.contextTitle', defaultMessage: 'CONTEXTO' },
  solIndicatorsTitle: { id: 'sol.indicatorsTitle', defaultMessage: 'INDICADORES POSIBLES' },
  solOthersTitle: { id: 'sol.othersTitle', defaultMessage: 'OTRAS SOLUCIONES' },
  solPageDocTitle: { id: 'sol.pageDocTitle', defaultMessage: '{name} — Soluciones — Growcast' },
  varLiquidTemp: { id: 'var.liquidTemp', defaultMessage: 'Temperatura de solución líquida' },
  varIrrigation: { id: 'var.irrigation', defaultMessage: 'Variables asociadas al riego' },
  varPerRoom: { id: 'var.perRoom', defaultMessage: 'Condiciones por sala o cámara' },

  silosName: { id: 'sol.silos.name', defaultMessage: 'Acopios de granos y plantas' },
  silosContext1: {
    id: 'sol.silos.context.1',
    defaultMessage:
      'En las distintas plantas, la conservación del grano depende de múltiples variables que cambian a lo largo del tiempo. La temperatura, la humedad, el CO₂, las condiciones exteriores y el uso de la aireación influyen directamente en la calidad del producto almacenado, el consumo energético y la capacidad de anticipar problemas.',
  },
  silosContext2: {
    id: 'sol.silos.context.2',
    defaultMessage: 'Growcast permite pasar de un control periódico generalizado a un seguimiento continuo de cada espacio de almacenamiento desde su propia mano.',
  },
  silosSolve5: { id: 'sol.silos.solve.5', defaultMessage: 'Dependencia de recorridas permanentes o controles manuales.' },
  silosSolve6: { id: 'sol.silos.solve.6', defaultMessage: 'Dificultad para comparar lecturas de silos o plantas.' },
  silosSolve7: { id: 'sol.silos.solve.7', defaultMessage: 'Encendido de aireadores en exceso o en momentos poco convenientes.' },
  silosSolve8: { id: 'sol.silos.solve.8', defaultMessage: 'Falta de historial por silo, lote o campaña.' },
  silosSolve9: { id: 'sol.silos.solve.9', defaultMessage: 'Dificultad para priorizar tareas que requieran atención.' },
  silosApp1: { id: 'sol.silos.app.1', defaultMessage: 'Acopios de granos' },
  silosApp2: { id: 'sol.silos.app.2', defaultMessage: 'Fábricas de alimentos balanceados' },
  silosApp3: { id: 'sol.silos.app.3', defaultMessage: 'Semilleros' },
  silosApp4: { id: 'sol.silos.app.4', defaultMessage: 'Molinos harineros' },
  silosApp5: { id: 'sol.silos.app.5', defaultMessage: 'Acondicionadoras' },
  silosApp6: { id: 'sol.silos.app.6', defaultMessage: 'Malterías' },
  silosInd1: { id: 'sol.silos.ind.1', defaultMessage: 'Ventana de aireación' },
  silosInd2: { id: 'sol.silos.ind.2', defaultMessage: 'Riesgo de pérdida de calidad' },
  silosInd3: { id: 'sol.silos.ind.3', defaultMessage: 'Evolución térmica' },
  silosInd4: { id: 'sol.silos.ind.4', defaultMessage: 'Detección de condiciones críticas' },
  silosInd5: { id: 'sol.silos.ind.5', defaultMessage: 'Riesgo asociado a actividad biológica' },
  silosInd6: { id: 'sol.silos.ind.6', defaultMessage: 'Uso y eficiencia de aireación' },
  silosInd7: { id: 'sol.silos.ind.7', defaultMessage: 'Horas efectivas de aireación' },
  silosInd8: { id: 'sol.silos.ind.8', defaultMessage: 'Nivel de criticidad por silo' },
  silosInd9: { id: 'sol.silos.ind.9', defaultMessage: 'Historial operativo' },

  cultivoName: { id: 'sol.cultivo.name', defaultMessage: 'Cultivo bajo cubierta y salas' },
  cultivoContext1: {
    id: 'sol.cultivo.context.1',
    defaultMessage:
      'Las producciones bajo cubierta y en salas controladas dependen de condiciones ambientales que cambian permanentemente. Temperatura, humedad, CO₂, ventilación, riego, sustrato, agua y nutrición pueden afectar el desarrollo del cultivo o del proceso biológico.',
  },
  cultivoContext2: {
    id: 'sol.cultivo.context.2',
    defaultMessage: 'Growcast permite monitorear desde su dispositivo esas condiciones en tiempo real, generar alertas y automatizar equipos asociados al manejo del ambiente.',
  },
  cultivoSolve5: { id: 'sol.cultivo.solve.5', defaultMessage: 'Decisiones basadas en percepción y no en datos.' },
  cultivoSolve6: { id: 'sol.cultivo.solve.6', defaultMessage: 'Dificultad para comparar salas, sectores o invernaderos.' },
  cultivoSolve7: { id: 'sol.cultivo.solve.7', defaultMessage: 'Problemas de humedad, temperatura o CO₂.' },
  cultivoSolve8: { id: 'sol.cultivo.solve.8', defaultMessage: 'Tareas repetitivas de encendido y apagado de equipos.' },
  cultivoSolve9: { id: 'sol.cultivo.solve.9', defaultMessage: 'Poca visibilidad remota de lo que ocurre en cada espacio.' },
  cultivoApp1: { id: 'sol.cultivo.app.1', defaultMessage: 'Frutas y verduras' },
  cultivoApp2: { id: 'sol.cultivo.app.2', defaultMessage: 'Hongos' },
  cultivoApp3: { id: 'sol.cultivo.app.3', defaultMessage: 'Hidroponía en general' },
  cultivoApp4: { id: 'sol.cultivo.app.4', defaultMessage: 'Flores ornamentales' },
  cultivoApp5: { id: 'sol.cultivo.app.5', defaultMessage: 'Viveros' },
  cultivoApp6: { id: 'sol.cultivo.app.6', defaultMessage: 'Fitomejoramiento' },
  cultivoApp7: { id: 'sol.cultivo.app.7', defaultMessage: 'Procesos biotecnológicos' },
  cultivoApp8: { id: 'sol.cultivo.app.8', defaultMessage: 'Salas productivas con ambiente controlado' },

  maduracionName: { id: 'sol.maduracion.name', defaultMessage: 'Quesos y chacinados' },
  maduracionContext1: {
    id: 'sol.maduracion.context.1',
    defaultMessage:
      'Los procesos de maduración, secado o estacionamiento dependen fuertemente de las condiciones ambientales. La temperatura, la humedad, la ventilación y la estabilidad del ambiente influyen directamente en la calidad final del producto.',
  },
  maduracionContext2: {
    id: 'sol.maduracion.context.2',
    defaultMessage: 'Growcast permite monitorear salas, cámaras o secaderos, generar alertas y registrar la evolución de las condiciones durante cada ciclo.',
  },
  maduracionSolve5: { id: 'sol.maduracion.solve.5', defaultMessage: 'Dependencia de la experiencia de una persona.' },
  maduracionSolve6: { id: 'sol.maduracion.solve.6', defaultMessage: 'Dificultad para registrar condiciones históricas.' },
  maduracionSolve7: { id: 'sol.maduracion.solve.7', defaultMessage: 'Problemas asociados a humedad, temperatura o circulación de aire.' },
  maduracionSolve8: { id: 'sol.maduracion.solve.8', defaultMessage: 'Dificultad para comparar salas, ciclos o partidas.' },
  maduracionApp1: { id: 'sol.maduracion.app.1', defaultMessage: 'Salas de maduración de quesos' },
  maduracionApp2: { id: 'sol.maduracion.app.2', defaultMessage: 'Secaderos de chacinados' },
  maduracionApp3: { id: 'sol.maduracion.app.3', defaultMessage: 'Cámaras de maduración' },
  maduracionApp4: { id: 'sol.maduracion.app.4', defaultMessage: 'Cámaras de conservación' },
  maduracionApp5: { id: 'sol.maduracion.app.5', defaultMessage: 'Depósitos con condiciones ambientales críticas' },

  // ── each solution's report: what the platform takes off your hands (§4.3,
  // §5) and the record it leaves (§3.5, §4.6), shown as the app's own report
  // of one illustrative operation. The figures are mock values and the page
  // says so (sol.report.mockNote); the comparison is the manual's «comparar
  // períodos / silos / ciclos», the numbers are not a claim.
  solReportKicker: { id: 'sol.reportKicker', defaultMessage: 'TRAZABILIDAD Y GESTIÓN' },
  solReportSavesTitle: { id: 'sol.report.savesTitle', defaultMessage: 'QUÉ DEJA DE HACERSE A MANO' },
  // the history is the operation's actions — tasks, alerts, automations set, states set by hand — then the
  // variables. The big numbers: what was consumed, what was saved, the tasks and the alerts (Joaquín 2026-09-16:
  // automations are not a stat)
  solReportRecord: { id: 'sol.report.record', defaultMessage: 'Historial' },
  solReportVarsTitle: { id: 'sol.report.varsTitle', defaultMessage: 'Variables' },
  solReportStatTasks: { id: 'sol.report.statTasks', defaultMessage: 'TAREAS' },
  solReportStatAlerts: { id: 'sol.report.statAlerts', defaultMessage: 'ALERTAS' },
  solReportKindTask: { id: 'sol.report.kind.task', defaultMessage: 'TAREA' },
  solReportKindAlert: { id: 'sol.report.kind.alert', defaultMessage: 'ALERTA' },
  solReportKindAuto: { id: 'sol.report.kind.automation', defaultMessage: 'AUTOMATIZACIÓN' },
  solReportKindManual: { id: 'sol.report.kind.manual', defaultMessage: 'MANUAL' },
  solReportMin: { id: 'sol.report.min', defaultMessage: 'MÍN' },
  solReportAvg: { id: 'sol.report.avg', defaultMessage: 'PROM' },
  solReportMax: { id: 'sol.report.max', defaultMessage: 'MÁX' },
  solReportPdf: { id: 'sol.report.pdf', defaultMessage: 'Informe PDF' },
  solReportCsv: { id: 'sol.report.csv', defaultMessage: 'CSV' },
  solReportNote: { id: 'sol.report.note', defaultMessage: 'A NOMBRE DE QUIEN LO HIZO' },
  solReportMockNote: { id: 'sol.report.mockNote', defaultMessage: 'MAQUETA · VALORES ILUSTRATIVOS' },
  solReportVsPrev: { id: 'sol.report.vsPrev', defaultMessage: '−{n} % vs. ciclo anterior' },
  solReportVsPrevCampaign: { id: 'sol.report.vsPrevCampaign', defaultMessage: '−{n} % vs. campaña anterior' },

  silosRepTitle: { id: 'sol.silos.report.title', defaultMessage: 'Cada campaña, con su historial.' },
  silosRepLede: {
    id: 'sol.silos.report.lede',
    defaultMessage:
      'Growcast registra cuándo, cuánto y bajo qué condiciones se usó la aireación, las alertas y las tareas de cada silo, y arma el historial por silo, lote o campaña.',
  },
  silosRepSave1: { id: 'sol.silos.report.save.1', defaultMessage: 'Encender los aireadores a ojo: se encienden cuando las condiciones interiores y exteriores son adecuadas.' },
  silosRepSave2: { id: 'sol.silos.report.save.2', defaultMessage: 'Recorridas y controles manuales para saber qué pasa dentro de cada silo.' },
  silosRepSave3: { id: 'sol.silos.report.save.3', defaultMessage: 'Anotar a mano cuándo se aireó y bajo qué condiciones.' },
  silosRepSave4: { id: 'sol.silos.report.save.4', defaultMessage: 'Encendidos en exceso o en momentos poco convenientes, con su consumo energético.' },
  silosRepFrameTitle: { id: 'sol.silos.report.frame.title', defaultMessage: 'Silo 3 · Campaña 2026' },
  silosRepFrameSub: { id: 'sol.silos.report.frame.sub', defaultMessage: 'DÍA 12 · AIREACIÓN' },
  silosRepStat1: { id: 'sol.silos.report.stat1', defaultMessage: 'CONSUMO · AIREACIÓN' },
  silosRepStat2: { id: 'sol.silos.report.stat2', defaultMessage: 'HORAS DE AIREACIÓN' },
  // the history is actions, never an automation "running": it lives on the unit. Tasks (loading, unloading, checks),
  // alerts, the automation the agent built and applied, and states set by hand
  silosRepT1: { id: 'sol.silos.report.t.1', defaultMessage: 'HOY 05:20' },
  silosRepE1: { id: 'sol.silos.report.e.1', defaultMessage: 'Temperatura interior fuera de rango · reconocida por el turno de noche' },
  silosRepT2: { id: 'sol.silos.report.t.2', defaultMessage: 'AYER 14:00' },
  silosRepE2: { id: 'sol.silos.report.e.2', defaultMessage: 'Descarga parcial · 40 t · completada por el operario' },
  silosRepT3: { id: 'sol.silos.report.t.3', defaultMessage: '08 SEP 11:30' },
  silosRepE3: { id: 'sol.silos.report.e.3', defaultMessage: 'Extractores apagados de forma remota · administrador' },
  silosRepT4: { id: 'sol.silos.report.t.4', defaultMessage: '05 SEP 16:00' },
  silosRepE4: { id: 'sol.silos.report.e.4', defaultMessage: 'Revisión de aireadores · completada por el operario' },
  silosRepT5: { id: 'sol.silos.report.t.5', defaultMessage: '03 SEP 09:15' },
  silosRepE5: { id: 'sol.silos.report.e.5', defaultMessage: 'Aireación según condiciones interiores y exteriores · armada con el agente y aplicada al equipo · administrador' },
  silosRepT6: { id: 'sol.silos.report.t.6', defaultMessage: '01 SEP 08:00' },
  silosRepE6: { id: 'sol.silos.report.e.6', defaultMessage: 'Carga del silo 3 · 420 t · lote S-2026#03 · inicio de campaña' },

  cultivoRepTitle: { id: 'sol.cultivo.report.title', defaultMessage: 'Cada sala, con su historial.' },
  cultivoRepLede: {
    id: 'sol.cultivo.report.lede',
    defaultMessage:
      'Growcast confecciona registros históricos por ciclo, sala o lote: mediciones, alertas, equipos accionados y tareas, a nombre de quien las hizo.',
  },
  cultivoRepSave1: { id: 'sol.cultivo.report.save.1', defaultMessage: 'Encendido y apagado repetitivo de ventilación, extracción, riego y otros equipos.' },
  cultivoRepSave2: { id: 'sol.cultivo.report.save.2', defaultMessage: 'Activar la ventilación o la extracción cuando sube la temperatura de la sala.' },
  cultivoRepSave3: { id: 'sol.cultivo.report.save.3', defaultMessage: 'Iniciar el riego cuando las condiciones del suelo indican necesidad de agua.' },
  cultivoRepSave4: { id: 'sol.cultivo.report.save.4', defaultMessage: 'Recorridas innecesarias para saber qué ocurre en cada espacio.' },
  cultivoRepFrameTitle: { id: 'sol.cultivo.report.frame.title', defaultMessage: 'Sala 2 · Ciclo 07' },
  cultivoRepFrameSub: { id: 'sol.cultivo.report.frame.sub', defaultMessage: 'DÍA 46 · SALA 2' },
  cultivoRepStat1: { id: 'sol.cultivo.report.stat1', defaultMessage: 'CONSUMO · PRODUCTO A' },
  cultivoRepStat2: { id: 'sol.cultivo.report.stat2', defaultMessage: 'AGUA' },
  cultivoRepT1: { id: 'sol.cultivo.report.t.1', defaultMessage: 'HOY 06:00' },
  cultivoRepE1: { id: 'sol.cultivo.report.e.1', defaultMessage: 'Riego por humedad de sustrato · armada con el agente y aplicada al equipo · agrónomo' },
  cultivoRepT2: { id: 'sol.cultivo.report.t.2', defaultMessage: 'HOY 02:10' },
  cultivoRepE2: { id: 'sol.cultivo.report.e.2', defaultMessage: 'Extracción encendida de forma remota · sala 2 · turno de noche' },
  cultivoRepT3: { id: 'sol.cultivo.report.t.3', defaultMessage: 'AYER 17:40' },
  cultivoRepE3: { id: 'sol.cultivo.report.e.3', defaultMessage: 'Aplicación fitosanitaria · completada por el operario' },
  cultivoRepT4: { id: 'sol.cultivo.report.t.4', defaultMessage: '12 SEP 02:05' },
  cultivoRepE4: { id: 'sol.cultivo.report.e.4', defaultMessage: 'Humedad fuera de rango durante 38 min · reconocida por el turno de noche' },
  cultivoRepT5: { id: 'sol.cultivo.report.t.5', defaultMessage: '06 SEP 10:00' },
  cultivoRepE5: { id: 'sol.cultivo.report.e.5', defaultMessage: 'Carga de insumos · producto A 12 kg · completada por el operario' },
  cultivoRepT6: { id: 'sol.cultivo.report.t.6', defaultMessage: '01 AGO 08:00' },
  cultivoRepE6: { id: 'sol.cultivo.report.e.6', defaultMessage: 'Trasplante · sala 2 · lote C-2026#07 · inicio de ciclo' },

  maduracionRepTitle: { id: 'sol.maduracion.report.title', defaultMessage: 'Cada lote, con su evidencia.' },
  maduracionRepLede: {
    id: 'sol.maduracion.report.lede',
    defaultMessage:
      'Growcast registra la evolución de las condiciones de cada lote, las alertas y los equipos que actuaron, para documentar el proceso y comparar ciclos de maduración o secado.',
  },
  maduracionRepSave1: { id: 'sol.maduracion.report.save.1', defaultMessage: 'El control manual de la sala, turno a turno.' },
  maduracionRepSave2: { id: 'sol.maduracion.report.save.2', defaultMessage: 'Avisar y anotar el evento cuando la cámara se aleja del rango esperado.' },
  maduracionRepSave3: { id: 'sol.maduracion.report.save.3', defaultMessage: 'Accionar refrigeración, humidificación y deshumidificación, cuando la instalación lo permite.' },
  maduracionRepSave4: { id: 'sol.maduracion.report.save.4', defaultMessage: 'Depender de la experiencia de una sola persona para saber qué pasó.' },
  maduracionRepFrameTitle: { id: 'sol.maduracion.report.frame.title', defaultMessage: 'Cámara 1 · Lote L-2026#03' },
  maduracionRepFrameSub: { id: 'sol.maduracion.report.frame.sub', defaultMessage: 'DÍA 46 · MADURACIÓN' },
  maduracionRepStat1: { id: 'sol.maduracion.report.stat1', defaultMessage: 'CONSUMO · CÁMARA' },
  maduracionRepStat2: { id: 'sol.maduracion.report.stat2', defaultMessage: 'HORAS DE EQUIPOS' },
  maduracionRepT1: { id: 'sol.maduracion.report.t.1', defaultMessage: 'HOY 09:12' },
  maduracionRepE1: { id: 'sol.maduracion.report.e.1', defaultMessage: 'Deshumidificación por humedad de la cámara · armada con el agente y aplicada al equipo · administrador' },
  maduracionRepT2: { id: 'sol.maduracion.report.t.2', defaultMessage: 'HOY 08:30' },
  maduracionRepE2: { id: 'sol.maduracion.report.e.2', defaultMessage: 'Desinfección · completada por el operario' },
  maduracionRepT3: { id: 'sol.maduracion.report.t.3', defaultMessage: 'AYER 02:05' },
  maduracionRepE3: { id: 'sol.maduracion.report.e.3', defaultMessage: 'Humedad fuera de rango durante 38 min · reconocida por el turno de noche' },
  maduracionRepT4: { id: 'sol.maduracion.report.t.4', defaultMessage: '10 SEP 15:20' },
  maduracionRepE4: { id: 'sol.maduracion.report.e.4', defaultMessage: 'Refrigeración encendida de forma remota · administrador' },
  maduracionRepT5: { id: 'sol.maduracion.report.t.5', defaultMessage: '05 SEP 09:00' },
  maduracionRepE5: { id: 'sol.maduracion.report.e.5', defaultMessage: 'Volteo de piezas · completado por el operario' },
  maduracionRepT6: { id: 'sol.maduracion.report.t.6', defaultMessage: '01 AGO 08:00' },
  maduracionRepE6: { id: 'sol.maduracion.report.e.6', defaultMessage: 'Ingreso a cámara · cámara 1 · lote L-2026#03 · inicio de ciclo' },

  // ── /hardware: the Growcast + device page (manual §2–§4 + labels printed on the device)
  hwNav: { id: 'hw.nav', defaultMessage: 'HARDWARE' },
  // the software page's own strings live in src/software/i18n; only the nav label is shared
  swNav: { id: 'sw.nav', defaultMessage: 'SOFTWARE' },
  hwDocTitle: { id: 'hw.docTitle', defaultMessage: 'Hardware — Growcast' },
  hwKicker: { id: 'hw.kicker', defaultMessage: '01 — DISPOSITIVOS' },
  hwTitle: { id: 'hw.title', defaultMessage: 'Growcast<accent>+</accent>' },
  hwLede: {
    id: 'hw.lede',
    defaultMessage:
      'El equipo de control de la plataforma. Recibe los sensores y dispositivos por sus puertos, acciona hasta tres salidas eléctricas y envía todo a la nube por Wi‑Fi. Aluminio, acrílico y acero; 277 × 144 × 147 mm; 2 kg.',
  },
  hwChipOutputs: { id: 'hw.chip.outputs', defaultMessage: '3 salidas' },
  hwChipSensors: { id: 'hw.chip.sensors', defaultMessage: 'Sensores' },
  hwChipDevices: { id: 'hw.chip.devices', defaultMessage: 'Dispositivos' },
  hwChipWifi: { id: 'hw.chip.wifi', defaultMessage: 'Wi‑Fi' },
  hwChipExtender: { id: 'hw.chip.extender', defaultMessage: 'Extensor' },
  hwChipAntenna: { id: 'hw.chip.antenna', defaultMessage: 'Antena externa' },
  hwSeeEquipment: { id: 'hw.seeEquipment', defaultMessage: 'Ver los equipos' },
  hwLoading: { id: 'hw.loading', defaultMessage: 'CARGANDO MODELO 3D' },

  // the pinned story: one beat per part of the device — the labels printed on
  // it, the client's spec table, and the manual's stages for what each part does
  hwStep1Title: { id: 'hw.step.1.title', defaultMessage: 'Puertos SENSORES y DISPOSITIVOS' },
  hwStep1Body: {
    id: 'hw.step.1.body',
    defaultMessage:
      'Dos puertos RJ45 en el frente reciben los sensores y los dispositivos Growcast: temperatura, humedad, CO₂, humedad del suelo, conductividad, pH, presión, estado de equipos.',
  },
  hwStep2Title: { id: 'hw.step.2.title', defaultMessage: 'Antena Wi‑Fi' },
  hwStep2Body: {
    id: 'hw.step.2.body',
    defaultMessage:
      'La antena externa conecta el equipo a la plataforma Growcast por Wi‑Fi. Mediciones y estados de equipos llegan a la nube de forma continua, y desde allí se ven en tiempo real, se reciben alertas y se revisa el histórico.',
  },
  hwStep3Title: { id: 'hw.step.3.title', defaultMessage: 'Tres salidas' },
  hwStep3Body: {
    id: 'hw.step.3.body',
    defaultMessage:
      'SALIDA 1, 2 y 3 en la parte trasera: tomas de 3 patas o Schuko, hasta 10 A en total. Cuando la instalación lo permite, Growcast acciona los equipos conectados automáticamente o de forma remota.',
  },
  hwStep4Title: { id: 'hw.step.4.title', defaultMessage: 'Cuatro indicadores' },
  hwStep4Body: {
    id: 'hw.step.4.body',
    defaultMessage:
      'ON, ESTADO, NUBE y ERROR: cuatro LED en el frente muestran a simple vista si el equipo está encendido, funcionando, conectado a la nube o con un error.',
  },
  hwStep5Title: { id: 'hw.step.5.title', defaultMessage: 'Ampliable' },
  hwStep5Body: {
    id: 'hw.step.5.body',
    defaultMessage:
      'Growcast + crece con la instalación: por sus puertos RJ45 se suman extensores y módulos, sensores y de control, en la cantidad que haga falta.',
  },


  // the sensor, scrubbed by scroll
  // the second family: one body for every variable, the client's turntable scrubbed by scroll
  hwSensorKicker: { id: 'hw.sensor.kicker', defaultMessage: '02 — MÓDULOS SENSORES' },
  hwSensorTitle: { id: 'hw.sensor.title', defaultMessage: 'Módulos sensores' },
  hwSensor1: { id: 'hw.sensor.1', defaultMessage: 'Un mismo cuerpo para todas las variables: cambia lo que mide cada módulo. Se instalan en los puntos relevantes de la operación.' },
  hwSensor2: { id: 'hw.sensor.2', defaultMessage: 'Se conectan a Growcast + por RJ45 y la información se envía de forma continua a la plataforma.' },
  hwSensor3: { id: 'hw.sensor.3', defaultMessage: 'El sistema alerta cuando una variable alcanza una condición definida o cuando se detecta un desvío relevante.' },
  hwVarSoil: { id: 'hw.var.soil', defaultMessage: 'Humedad del suelo' },
  hwVarPressure: { id: 'hw.var.pressure', defaultMessage: 'Presión' },
  hwVarEc: { id: 'hw.var.ec', defaultMessage: 'Conductividad (EC)' },
  // the third family: the control module, the SALIDAS turntable scrubbed by scroll
  hwCtrlKicker: { id: 'hw.ctrl.kicker', defaultMessage: '03 — MÓDULOS DE CONTROL' },
  hwCtrlTitle: { id: 'hw.ctrl.title', defaultMessage: 'Módulos de control' },
  hwCtrl1: { id: 'hw.ctrl.1', defaultMessage: 'Cada módulo de control suma salidas al sistema: tres tomas para equipos eléctricos, un LED por salida y su puerto ENTRADA por RJ45.' },
  hwCtrl2: { id: 'hw.ctrl.2', defaultMessage: 'Cuando la instalación lo permite, Growcast acciona los equipos conectados automáticamente o de forma remota desde su dispositivo.' },
  hwCtrl3: { id: 'hw.ctrl.3', defaultMessage: 'El estado de cada equipo queda registrado junto con las mediciones, para revisar qué pasó y comparar períodos.' },
  hwCtrlChipOutputs: { id: 'hw.ctrl.chip.outputs', defaultMessage: 'SALIDA 1 · 2 · 3' },
  hwCtrlChipLeds: { id: 'hw.ctrl.chip.leds', defaultMessage: 'LED S1 · S2 · S3' },
  hwCtrlChipInput: { id: 'hw.ctrl.chip.input', defaultMessage: 'ENTRADA RJ45' },
  hwCtrlChipReadings: { id: 'hw.ctrl.chip.readings', defaultMessage: 'Por mediciones' },
  hwCtrlChipSchedules: { id: 'hw.ctrl.chip.schedules', defaultMessage: 'Por horarios' },
  hwCtrlChipIntervals: { id: 'hw.ctrl.chip.intervals', defaultMessage: 'Por intervalos' },
  hwCtrlChipState: { id: 'hw.ctrl.chip.state', defaultMessage: 'Estado de equipos' },
  hwCtrlChipHistory: { id: 'hw.ctrl.chip.history', defaultMessage: 'Histórico' },
  hwCtrlChipPeriods: { id: 'hw.ctrl.chip.periods', defaultMessage: 'Comparar períodos' },

  // the installation: how the families connect (RJ45 in, Wi‑Fi out), and
  // the industrial case — the manual's "sensores, tableros y plataforma" (§6) and
  // the equipment it names (aireadores §5.1, bombas y electroválvulas §5.3)
  hwInstKicker: { id: 'hw.inst.kicker', defaultMessage: '04 — INSTALACIONES' },
  hwInstTitle: { id: 'hw.inst.title', defaultMessage: 'Del módulo a la planta.' },
  hwInstBody: {
    id: 'hw.inst.body',
    defaultMessage:
      'Los módulos se conectan a Growcast + por RJ45 y Growcast + envía todo a la plataforma por Wi‑Fi. La misma base tecnológica sirve para una sala o para una instalación industrial.',
  },
  hwSysSensors: { id: 'hw.sys.sensors', defaultMessage: 'Miden en los puntos relevantes de la operación.' },
  hwSysHub: { id: 'hw.sys.hub', defaultMessage: 'Recibe los módulos, acciona hasta tres salidas y envía todo a la nube.' },
  hwSysControl: { id: 'hw.sys.control', defaultMessage: 'Accionan equipos eléctricos, de forma automática o remota.' },
  hwSysCloud: { id: 'hw.sys.cloud', defaultMessage: 'Plataforma Growcast' },
  hwSysCloudBody: { id: 'hw.sys.cloud.body', defaultMessage: 'Tiempo real, históricos, alertas y automatizaciones.' },
  hwSysRj45: { id: 'hw.sys.rj45', defaultMessage: 'RJ45' },
  hwSysNet: { id: 'hw.sys.net', defaultMessage: 'Wi‑Fi' },
  hwIndTitle: { id: 'hw.ind.title', defaultMessage: 'Instalaciones industriales' },
  hwIndBody: {
    id: 'hw.ind.body',
    defaultMessage:
      'En plantas, acopios y tambos, Growcast se implementa con sensores, tableros y plataforma. Cuando la infraestructura lo permite, acciona aireadores, bombas, electroválvulas y otros equipos eléctricos de la instalación, de forma automática o remota.',
  },
  hwIndChip1: { id: 'hw.ind.chip.1', defaultMessage: 'Acopios y silos' },
  hwIndChip2: { id: 'hw.ind.chip.2', defaultMessage: 'Tambos e industria láctea' },
  hwIndChip3: { id: 'hw.ind.chip.3', defaultMessage: 'Quesos y chacinados' },
  hwIndChip4: { id: 'hw.ind.chip.4', defaultMessage: 'Riego' },
  hwIndLede: {
    id: 'hw.ind.lede',
    defaultMessage: 'Donde hay una planta, un acopio o un tambo, el equipo y sus módulos van en un tablero eléctrico, y el tablero acciona los equipos de la instalación.',
  },
  // labels inside the two figures (short — rendered in the SVG)
  hwFigExtender: { id: 'hw.fig.extender', defaultMessage: 'EXTENSOR' },
  hwFigDevice: { id: 'hw.fig.device', defaultMessage: 'GROWCAST +' },
  hwFigControl: { id: 'hw.fig.control', defaultMessage: 'MÓDULO DE CONTROL' },
  hwFigSensors: { id: 'hw.fig.sensors', defaultMessage: 'MÓDULOS SENSORES' },
  hwFigCloud: { id: 'hw.fig.cloud', defaultMessage: 'NUBE · PLATAFORMA' },
  hwFigFan: { id: 'hw.fig.fan', defaultMessage: 'VENTILADOR' },
  hwFigLamp: { id: 'hw.fig.lamp', defaultMessage: 'LUZ' },
  hwFigPump: { id: 'hw.fig.pump', defaultMessage: 'BOMBA' },
  hwFigRj45: { id: 'hw.fig.rj45', defaultMessage: 'RJ45' },
  hwFigWifi: { id: 'hw.fig.wifi', defaultMessage: 'WI‑FI' },
  hwFigAria: {
    id: 'hw.fig.aria',
    defaultMessage: 'Esquema: módulos sensores y un extensor alimentan a Growcast + por RJ45; un módulo de control acciona un ventilador, una luz y una bomba; Growcast + envía todo a la nube por Wi‑Fi.',
  },
  hwIndFigSilo: { id: 'hw.ind.fig.silo', defaultMessage: 'ACOPIO' },
  hwIndFigPlant: { id: 'hw.ind.fig.plant', defaultMessage: 'PLANTA' },
  hwIndFigBoard: { id: 'hw.ind.fig.board', defaultMessage: 'TABLERO ELÉCTRICO' },
  hwIndFigIrrigation: { id: 'hw.ind.fig.irrigation', defaultMessage: 'RIEGO' },
  hwIndFigAerator: { id: 'hw.ind.fig.aerator', defaultMessage: 'AIREADOR' },
  hwIndFigAria: {
    id: 'hw.ind.fig.aria',
    defaultMessage: 'Esquema de una instalación industrial: los sensores del silo, la planta y la línea de riego reportan al tablero eléctrico Growcast, que acciona el aireador y la bomba y envía todo a la nube.',
  },
  hwSensorChipNow: { id: 'hw.sensor.chip.now', defaultMessage: 'Condiciones actuales' },
  hwSensorChipHistory: { id: 'hw.sensor.chip.history', defaultMessage: 'Gráficos históricos' },
  hwSensorChipTrends: { id: 'hw.sensor.chip.trends', defaultMessage: 'Tendencias' },
  hwSensorChipAlerts: { id: 'hw.sensor.chip.alerts', defaultMessage: 'Alertas tempranas' },
  hwSensorChipDeviations: { id: 'hw.sensor.chip.deviations', defaultMessage: 'Desvíos relevantes' },
  hwSensorChipCompare: { id: 'hw.sensor.chip.compare', defaultMessage: 'Comparar sectores' },

  // the equipment

  // spec sheet + FAQ — from the Claude Design mock and the labels printed on the device; every value is a draft until engineering confirms it
  // the spec sheet closes the Growcast + story (the client's "características generales" table)
  hwSpecTitle: { id: 'hw.spec.title', defaultMessage: "Ficha técnica" },
  hwSpecLede: { id: 'hw.spec.lede', defaultMessage: "Equipo de control con tres salidas integradas, puertos para sensores y dispositivos, y conexión a la plataforma." },
  // the spec sheet: the client's "características generales" table, verbatim
  hwSpec1K: { id: 'hw.spec.1.k', defaultMessage: "Dimensiones" },
  hwSpec1V: { id: 'hw.spec.1.v', defaultMessage: "Largo 277 mm × Ancho 144 mm × Alto 147 mm" },
  hwSpec2K: { id: 'hw.spec.2.k', defaultMessage: "Peso neto" },
  hwSpec2V: { id: 'hw.spec.2.v', defaultMessage: "2 kg" },
  hwSpec3K: { id: 'hw.spec.3.k', defaultMessage: "Materiales" },
  hwSpec3V: { id: 'hw.spec.3.v', defaultMessage: "Aluminio, acrílico, acero" },
  hwSpec4K: { id: 'hw.spec.4.k', defaultMessage: "Alimentación eléctrica" },
  hwSpec4V: { id: 'hw.spec.4.v', defaultMessage: "100–240 VAC · 50/60 Hz" },
  hwSpec5K: { id: 'hw.spec.5.k', defaultMessage: "Consumo sin dispositivos conectados" },
  hwSpec5V: { id: 'hw.spec.5.v', defaultMessage: "0,2 A" },
  hwSpec6K: { id: 'hw.spec.6.k', defaultMessage: "Consumo máximo total" },
  hwSpec6V: { id: 'hw.spec.6.v', defaultMessage: "10 A" },
  hwSpec7K: { id: 'hw.spec.7.k', defaultMessage: "Protección" },
  hwSpec7V: { id: 'hw.spec.7.v', defaultMessage: "Fusibles cerámicos" },
  hwSpec8K: { id: 'hw.spec.8.k', defaultMessage: "Conectividad" },
  hwSpec8V: { id: 'hw.spec.8.v', defaultMessage: "Wi‑Fi" },
  hwSpec9K: { id: 'hw.spec.9.k', defaultMessage: "Puertos de expansión" },
  hwSpec9V: { id: 'hw.spec.9.v', defaultMessage: "RJ45" },
  hwSpec10K: { id: 'hw.spec.10.k', defaultMessage: "Puertos de potencia" },
  hwSpec10V: { id: 'hw.spec.10.v', defaultMessage: "3 patas o Schuko" },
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

  // ── the site: the nav groups, the footer, and the pages that tie the
  //    designs together (solutions, FAQ, resources, blog, contact) ──────
  siteSolutions: { id: 'site.solutions', defaultMessage: 'SOLUCIONES' },
  siteProduct: { id: 'site.product', defaultMessage: 'PRODUCTO' },
  siteResources: { id: 'site.resources', defaultMessage: 'RECURSOS' },
  siteDesigner: { id: 'site.designer', defaultMessage: 'DISEÑADOR 3D' },
  siteFaq: { id: 'site.faq', defaultMessage: 'PREGUNTAS FRECUENTES' },
  siteBlog: { id: 'site.blog', defaultMessage: 'BLOG' },
  siteToTop: { id: 'site.toTop', defaultMessage: 'Arriba' },
  // the footer's one line about the company (manual §2) and where it is
  siteFooterTagline: { id: 'site.footer.tagline', defaultMessage: 'Monitoreo, control y trazabilidad para operaciones agroindustriales.' },
  siteFooterCompany: { id: 'site.footer.company', defaultMessage: 'Empresa tecnológica argentina' },

  // home: the hooks after the story — one card per solution, the two product pages, the resources
  homeSolMore: { id: 'home.sol.more', defaultMessage: 'Ver la solución' },
  homeProductTitle: { id: 'home.product.title', defaultMessage: 'Una plataforma propia.' },
  homeProductBody: {
    id: 'home.product.body',
    defaultMessage:
      'Sensores, equipos electrónicos de control, conectividad, datos en la nube, automatizaciones, análisis de información e inteligencia artificial.',
  },
  homeHwKicker: { id: 'home.hw.kicker', defaultMessage: '01 — HARDWARE' },
  // generic families, no product names and no counts (Joaquín 2026-09-16): processing, diverse sensors, expanders to scale
  homeHwTitle: { id: 'home.hw.title', defaultMessage: 'Controladores, sensores y expansores.' },
  homeHwBody: {
    id: 'home.hw.body',
    defaultMessage:
      'Controladores que procesan la información y accionan equipos, sensores para distintas variables y expansores para escalar la instalación. Todo se conecta por RJ45 y sube a la nube por Wi‑Fi.',
  },
  homeHwChip1: { id: 'home.hw.chip.1', defaultMessage: 'Controladores' },
  homeHwChip2: { id: 'home.hw.chip.2', defaultMessage: 'Sensores' },
  homeHwChip3: { id: 'home.hw.chip.3', defaultMessage: 'Expansores' },
  homeHwChip4: { id: 'home.hw.chip.4', defaultMessage: 'Wi‑Fi' },
  homeHwCta: { id: 'home.hw.cta', defaultMessage: 'Ver el hardware' },
  homeSwKicker: { id: 'home.sw.kicker', defaultMessage: '02 — SOFTWARE' },
  homeSwTitle: { id: 'home.sw.title', defaultMessage: 'Toda la operación, donde usted esté.' },
  homeSwBody: {
    id: 'home.sw.body',
    defaultMessage:
      'Monitoreo en tiempo real, gráficos históricos, alertas, automatizaciones y trazabilidad en una misma plataforma, desde su teléfono, tablet o PC.',
  },
  homeSwCta: { id: 'home.sw.cta', defaultMessage: 'Ver el software' },
  homeSwChip1: { id: 'home.sw.chip.1', defaultMessage: 'Monitoreo' },
  homeSwChip2: { id: 'home.sw.chip.2', defaultMessage: 'Automatizaciones' },
  homeSwChip3: { id: 'home.sw.chip.3', defaultMessage: 'Alarmas' },
  homeSwChip4: { id: 'home.sw.chip.4', defaultMessage: 'Trazabilidad' },
  homeSwChip5: { id: 'home.sw.chip.5', defaultMessage: 'Asistentes de IA' },
  homeResTitle: { id: 'home.res.title', defaultMessage: 'Para ir más a fondo.' },
  homeResBody: {
    id: 'home.res.body',
    defaultMessage: 'Herramientas para diseñar su instalación, respuestas a lo que nos preguntan y notas sobre cómo funciona Growcast.',
  },

  // resources: the cards (home and /resources) and the hub page
  resDocTitle: { id: 'res.docTitle', defaultMessage: 'Recursos — Growcast' },
  resTitle: { id: 'res.title', defaultMessage: 'Herramientas, respuestas y lecturas.' },
  resLede: {
    id: 'res.lede',
    defaultMessage: 'Todo lo que acompaña a la plataforma: los diseñadores 3D, las preguntas frecuentes, el blog y, pronto, los videos.',
  },
  resDesignersTitle: { id: 'res.designers.title', defaultMessage: 'Diseñadores 3D' },
  resDesignersBody: { id: 'res.designers.body', defaultMessage: 'Arme su sala, silo o cámara en 3D y pida su cotización. Gratis, sin registro.' },
  resFaqTitle: { id: 'res.faq.title', defaultMessage: 'Preguntas frecuentes' },
  resFaqBody: { id: 'res.faq.body', defaultMessage: 'Sobre el equipo, los módulos y la plataforma, en una sola página.' },
  resBlogTitle: { id: 'res.blog.title', defaultMessage: 'Blog' },
  resBlogBody: { id: 'res.blog.body', defaultMessage: 'Cómo está construida la plataforma y cómo se usa: hardware, automatizaciones y paneles, con más detalle.' },
  resDemosTitle: { id: 'res.demos.title', defaultMessage: 'Demos y tutoriales' },
  resDemosBody: {
    id: 'res.demos.body',
    defaultMessage: 'Estamos preparando videos del equipo y de la plataforma. Mientras tanto, se la mostramos en una reunión.',
  },
  resSoon: { id: 'res.soon', defaultMessage: 'PRÓXIMAMENTE' },
  resToolsKicker: { id: 'res.tools.kicker', defaultMessage: 'HERRAMIENTAS' },
  resToolsTitle: { id: 'res.tools.title', defaultMessage: 'Diseñe su instalación en 3D.' },
  resToolsBody: {
    id: 'res.tools.body',
    defaultMessage: 'Cada diseño es una zona, como una sala en la app: una sala de cultivo, un silo o una cámara. Al terminar, pida su cotización.',
  },
  resToolGrow: { id: 'res.tool.grow', defaultMessage: 'Sala de cultivo' },
  resToolSilo: { id: 'res.tool.silo', defaultMessage: 'Silo' },
  resToolCuring: { id: 'res.tool.curing', defaultMessage: 'Cámara de maduración' },
  resToolOpen: { id: 'res.tool.open', defaultMessage: 'Abrir el diseñador' },
  resAnswersKicker: { id: 'res.answers.kicker', defaultMessage: 'RESPUESTAS' },
  resReadKicker: { id: 'res.read.kicker', defaultMessage: 'LECTURAS' },
  resReadTitle: { id: 'res.read.title', defaultMessage: 'Últimas notas del blog' },
  resReadAll: { id: 'res.read.all', defaultMessage: 'Ver todo el blog' },
  resVideosKicker: { id: 'res.videos.kicker', defaultMessage: 'VIDEOS' },

  // the solutions page
  solDocTitle: { id: 'sol.docTitle', defaultMessage: 'Soluciones — Growcast' },
  solJump: { id: 'sol.jump', defaultMessage: 'IR A' },

  // the FAQ page and the hook that points to it from the product pages
  faqDocTitle: { id: 'faq.docTitle', defaultMessage: 'Preguntas frecuentes — Growcast' },
  faqTitle: { id: 'faq.title', defaultMessage: 'Lo que nos preguntan.' },
  faqLede: {
    id: 'faq.lede',
    defaultMessage: 'Sobre el equipo Growcast +, sus módulos y la plataforma. Si su pregunta no está, coordinemos una reunión.',
  },
  faqHardware: { id: 'faq.hardware', defaultMessage: 'Hardware' },
  faqSoftware: { id: 'faq.software', defaultMessage: 'Software' },
  faqOn: { id: 'faq.on', defaultMessage: 'SOBRE' },
  faqHookTitle: { id: 'faq.hook.title', defaultMessage: '¿Preguntas?' },
  faqHookBody: { id: 'faq.hook.body', defaultMessage: 'Las respuestas sobre hardware y software están juntas en una página.' },
  faqHookCta: { id: 'faq.hook.cta', defaultMessage: 'Ver preguntas frecuentes' },

  // the contact page: the form, the lines out, and how an implementation starts (manual §6)
  contactDocTitle: { id: 'contact.docTitle', defaultMessage: 'Contacto — Growcast' },
  contactLinesTitle: { id: 'contact.linesTitle', defaultMessage: 'LÍNEAS DIRECTAS' },
  contactWhere: { id: 'contact.where', defaultMessage: 'DÓNDE ESTAMOS' },
  contactHowTitle: { id: 'contact.howTitle', defaultMessage: 'CÓMO EMPIEZA UNA IMPLEMENTACIÓN' },
  contactHowLede: { id: 'contact.howLede', defaultMessage: 'Cada implementación comienza entendiendo la operación. A partir de ahí, Growcast puede:' },
  // the manual's eight actions (§6) folded into five stages, nothing dropped
  contactHow1: { id: 'contact.how.1', defaultMessage: 'Relevar el proceso e identificar las variables críticas.' },
  contactHow2: { id: 'contact.how.2', defaultMessage: 'Definir los puntos de medición y evaluar qué equipos pueden controlarse.' },
  contactHow3: { id: 'contact.how.3', defaultMessage: 'Diseñar una solución modular.' },
  contactHow4: { id: 'contact.how.4', defaultMessage: 'Implementar sensores, tableros y plataforma, y configurar alertas e históricos.' },
  contactHow5: { id: 'contact.how.5', defaultMessage: 'Acompañar la lectura de datos y la mejora continua.' },

  // the blog
  blogDocTitle: { id: 'blog.docTitle', defaultMessage: 'Blog — Growcast' },
  blogTitle: { id: 'blog.title', defaultMessage: 'Para ir más a fondo.' },
  blogLede: {
    id: 'blog.lede',
    defaultMessage:
      'Notas sobre cómo está construida la plataforma y cómo se usa: el hardware que mide, el constructor de automatizaciones y los paneles de un equipo.',
  },
  blogRead: { id: 'blog.read', defaultMessage: 'Leer la nota' },
  blogBack: { id: 'blog.back', defaultMessage: 'Todas las notas' },
  blogMinutes: { id: 'blog.minutes', defaultMessage: '{n} MIN DE LECTURA' },
  blogNext: { id: 'blog.next', defaultMessage: 'SEGUIR LEYENDO' },
  blogPrevious: { id: 'blog.previous', defaultMessage: 'Nota anterior' },
  blogFollowing: { id: 'blog.following', defaultMessage: 'Nota siguiente' },
  blogLevel: { id: 'blog.level', defaultMessage: '{level, select, basic {Básico} intermediate {Intermedio} other {Avanzado}}' },
  blogLevelAll: { id: 'blog.levelAll', defaultMessage: 'Todas' },
  blogLevelFilter: { id: 'blog.levelFilter', defaultMessage: 'Filtrar por nivel' },
  blogBefore: {
    id: 'blog.before',
    defaultMessage: 'Nota avanzada. Da por conocidas las piezas de una automatización; para una primera lectura, conviene empezar por:',
  },
  blogSource: { id: 'blog.source', defaultMessage: 'A partir del manual de usuario de la plataforma Growcast. Los valores de las figuras son ilustrativos.' },
})
