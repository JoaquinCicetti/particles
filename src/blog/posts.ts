import type { Locale } from '../i18n/I18nProvider'
import { DESIGNER_PATHS } from '../lib/route'

/**
 * The blog: notes distilled from the client's manual (docs/manual-growcast.md).
 * Every sentence traces to a section of it — nothing is claimed here that the
 * manual does not say. Spanish is the source; en and pt are literal.
 */
export type Block = { h: string } | { p: string } | { ul: string[] } | { quote: string } | { cta: { to: string; label: string } }

export type Post = {
  slug: string
  /** ISO date */
  date: string
  minutes: number
  title: string
  lede: string
  body: Block[]
}

const ES: Post[] = [
  {
    slug: 'how-growcast-works',
    date: '2026-09-01',
    minutes: 4,
    title: 'Cinco etapas: medimos, conectamos, analizamos, controlamos, registramos',
    lede: 'El funcionamiento general de Growcast puede resumirse en cinco etapas. Qué pasa en cada una y qué significa para una operación.',
    body: [
      {
        p: 'Growcast conecta una operación física con su teléfono, tablet o PC. Instalamos sensores en puntos críticos y obtenemos información de manera continua; esa información se envía a la plataforma, donde el usuario ve lo que ocurre en tiempo real, consulta históricos, recibe alertas y analiza el comportamiento de su operación. El recorrido tiene cinco etapas.',
      },
      { h: '1. Medimos' },
      {
        p: 'Instalamos sensores en los puntos relevantes de la operación. Según la aplicación, las variables pueden ser temperatura, humedad, CO₂, humedad del suelo, contenido volumétrico de agua, conductividad eléctrica, temperatura y pH del agua, presión, volumen, estado de equipos y horas de funcionamiento.',
      },
      { p: 'Cada rubro requiere medir variables distintas. Lo importante es identificar cuáles son críticas para el proceso y convertirlas en información disponible.' },
      { h: '2. Conectamos' },
      {
        p: 'Los sensores y equipos se conectan al sistema Growcast. La información se recopila y se envía continuamente a la plataforma, lo que permite centralizar datos de distintos sectores, salas, silos, lotes, tanques, máquinas o establecimientos. Una operación que antes estaba dividida en controles manuales o datos aislados pasa a verse desde un mismo lugar y en un dispositivo.',
      },
      { h: '3. Analizamos' },
      {
        p: 'Desde su dispositivo, el usuario puede ver las condiciones actuales, comparar sectores o instalaciones, consultar gráficos históricos, recibir alertas, analizar tendencias, consultar indicadores y detectar comportamientos anormales. La información deja de ser un dato puntual y se convierte en una herramienta para entender la evolución de la operación.',
      },
      { h: '4. Controlamos' },
      { p: 'Cuando la instalación lo permite, Growcast puede accionar equipos automáticamente o de forma remota desde su dispositivo. Por ejemplo:' },
      {
        ul: [
          'Si las condiciones interiores y exteriores de un silo son adecuadas, puede encender los aireadores.',
          'Si las condiciones del suelo indican necesidad de agua, puede iniciar un ciclo de riego.',
          'Si aumenta la temperatura dentro de un invernadero o sala, puede activar ventilación o extracción.',
          'Si una cámara o sala se aleja del rango esperado, puede generar una alerta y registrar el evento.',
        ],
      },
      { p: 'El objetivo es transformar una medición en información y, cuando sea posible, transformar esa información en una acción.' },
      { h: '5. Registramos' },
      {
        p: 'Todo lo que ocurre queda registrado. Las mediciones, alertas, estados de equipos y eventos históricos permiten comparar períodos, analizar fallas, revisar decisiones y construir trazabilidad operativa. Esto es especialmente valioso en procesos donde la calidad final depende de condiciones acumuladas durante horas, días, semanas o campañas completas.',
      },
      { quote: 'El registro constante es una oportunidad de mejora.' },
    ],
  },
  {
    slug: 'signs-of-opportunity',
    date: '2026-09-08',
    minutes: 3,
    title: 'Cinco frases que indican una oportunidad',
    lede: 'La pregunta central es si existe un proceso importante que hoy se resuelve «a ojo», sin datos, y que debería poder medirse, registrarse o controlarse.',
    body: [
      {
        p: 'En muchos establecimientos todavía existen procesos críticos que se controlan de forma manual: recorridas, planillas, la experiencia del encargado, revisiones periódicas. Esa forma de trabajo puede alcanzar durante un tiempo, pero genera limitaciones: los problemas se detectan tarde, la información queda dispersa, las decisiones no siempre se registran y la operación depende demasiado de personas específicas.',
      },
      { p: 'Algunas frases suelen indicar que Growcast puede aportar valor.' },
      { h: '«Lo controlamos manualmente.»' },
      { p: 'Hay un proceso que puede medirse o automatizarse.' },
      { h: '«Tenemos que ir a revisar.»' },
      { p: 'Hay una recorrida que podría reemplazarse por una alerta.' },
      { h: '«No tenemos histórico de eso.»' },
      { p: 'Hay datos que se están perdiendo y podrían usarse para decidir mejor.' },
      { h: '«Eso lo sabe solo Fulano.»' },
      { p: 'Hay una dependencia de una persona que la tecnología puede sostener.' },
      { h: '«Nos enteramos cuando ya es tarde.»' },
      { p: 'Hay un problema que podría anticiparse con monitoreo en tiempo real.' },
      { h: 'Qué hace Growcast cuando aparece una oportunidad' },
      {
        p: 'Cada implementación comienza entendiendo la operación. A partir de ahí, Growcast puede relevar el proceso, identificar variables críticas, definir puntos de medición, evaluar equipos que pueden controlarse, diseñar una solución modular, implementar sensores, tableros y plataforma, configurar alertas e históricos, y acompañar la lectura de datos y la mejora continua.',
      },
      { p: 'No todas las soluciones son iguales. La fortaleza de Growcast está en adaptar una misma base tecnológica a diferentes operaciones agroindustriales.' },
    ],
  },
  {
    slug: 'grain-storage-aeration',
    date: '2026-09-12',
    minutes: 4,
    title: 'Aireación de silos con información',
    lede: 'En acopios, fábricas de balanceados, semilleros, molinos y malterías, la conservación del grano depende de variables que cambian a lo largo del tiempo. Qué mide Growcast en un silo, qué controla y qué queda registrado.',
    body: [
      {
        p: 'La temperatura, la humedad, el CO₂, las condiciones exteriores y el uso de la aireación influyen directamente en la calidad del producto almacenado, el consumo energético y la capacidad de anticipar problemas. Growcast permite pasar de un control periódico generalizado a un seguimiento continuo de cada espacio de almacenamiento.',
      },
      { h: 'Situaciones que podemos resolver' },
      {
        ul: [
          'Falta de monitoreo continuo dentro de los silos.',
          'Dependencia de recorridas permanentes o controles manuales.',
          'Dificultad para comparar lecturas de silos o plantas.',
          'Aireación operada manualmente o sin registros.',
          'Encendido de aireadores en exceso o en momentos poco convenientes.',
          'Consumo energético innecesario por falta de información.',
          'Detección tardía de condiciones críticas o extremas.',
          'Falta de historial por silo, lote o campaña.',
        ],
      },
      { h: 'Qué mide' },
      { p: 'Temperatura y humedad relativa interiores, CO₂, temperatura y humedad relativa exteriores, estado de los aireadores y horas de funcionamiento de los equipos.' },
      { h: 'Qué controla' },
      { p: 'Aireadores y extractores. Cuando el sistema se integra a la aireación, los aireadores pueden accionarse de forma remota o automática según la estrategia operativa definida.' },
      { h: 'Cómo actúa Growcast' },
      {
        p: 'Growcast centraliza la información de cada silo en una plataforma. El usuario puede ver las condiciones actuales, consultar históricos, recibir alertas, comparar silos y registrar el funcionamiento de los equipos. Esto permite usar la aireación con más información y registrar cuándo, cuánto y bajo qué condiciones se utilizó.',
      },
      { h: 'Indicadores posibles' },
      {
        ul: [
          'Ventana de aireación.',
          'Riesgo de pérdida de calidad.',
          'Evolución térmica.',
          'Detección de condiciones críticas.',
          'Riesgo asociado a actividad biológica.',
          'Uso y eficiencia de aireación.',
          'Horas efectivas de aireación.',
          'Nivel de criticidad por silo.',
          'Historial operativo.',
        ],
      },
      { p: 'Para ver cómo se arma la instalación de un silo, el diseñador 3D permite ubicar los sensores y los aireadores y pedir una cotización.' },
      { cta: { to: DESIGNER_PATHS.silo, label: 'Diseñe su silo' } },
    ],
  },
]

const EN: Post[] = [
  {
    slug: 'how-growcast-works',
    date: '2026-09-01',
    minutes: 4,
    title: 'Five stages: we measure, connect, analyse, control, record',
    lede: 'How Growcast works can be summed up in five stages. What happens in each one and what it means for an operation.',
    body: [
      {
        p: 'Growcast connects a physical operation to your phone, tablet or PC. We install sensors at critical points and get information continuously; that information goes to the platform, where the user sees what is happening in real time, looks up history, receives alerts and analyses how the operation behaves. The path has five stages.',
      },
      { h: '1. We measure' },
      {
        p: 'We install sensors at the relevant points of the operation. Depending on the application, the variables can be temperature, humidity, CO₂, soil moisture, volumetric water content, electrical conductivity, water temperature and pH, pressure, volume, equipment state and hours of operation.',
      },
      { p: 'Each sector needs different variables measured. What matters is identifying which ones are critical to the process and turning them into available information.' },
      { h: '2. We connect' },
      {
        p: 'Sensors and equipment connect to the Growcast system. The information is collected and sent continuously to the platform, which centralises data from different sectors, rooms, silos, lots, tanks, machines or sites. An operation that used to be split into manual checks or isolated data can be seen from one place and on one device.',
      },
      { h: '3. We analyse' },
      {
        p: 'From their device, the user can see current conditions, compare sectors or installations, look up history charts, receive alerts, analyse trends, consult indicators and detect abnormal behaviour. The information stops being a single reading and becomes a tool for understanding how the operation evolves.',
      },
      { h: '4. We control' },
      { p: 'When the installation allows it, Growcast can operate equipment automatically or remotely from your device. For example:' },
      {
        ul: [
          'If the inside and outside conditions of a silo are right, it can switch the aerators on.',
          'If soil conditions call for water, it can start an irrigation cycle.',
          'If the temperature rises inside a greenhouse or room, it can activate ventilation or extraction.',
          'If a chamber or room drifts from the expected range, it can raise an alert and record the event.',
        ],
      },
      { p: 'The goal is to turn a measurement into information and, when possible, turn that information into an action.' },
      { h: '5. We record' },
      {
        p: 'Everything that happens is recorded. Measurements, alerts, equipment states and historical events let you compare periods, analyse failures, review decisions and build operational traceability. This is especially valuable in processes where final quality depends on conditions accumulated over hours, days, weeks or whole seasons.',
      },
      { quote: 'Constant recording is an opportunity to improve.' },
    ],
  },
  {
    slug: 'signs-of-opportunity',
    date: '2026-09-08',
    minutes: 3,
    title: 'Five phrases that signal an opportunity',
    lede: 'The central question is whether there is an important process that today is handled "by eye", without data, and that should be measurable, recordable or controllable.',
    body: [
      {
        p: 'In many sites there are still critical processes controlled by hand: rounds, spreadsheets, the manager’s experience, periodic checks. That way of working can be enough for a while, but it creates limits: problems are detected late, information is scattered, decisions are not always recorded and the operation depends too much on specific people.',
      },
      { p: 'Some phrases usually mean Growcast can add value.' },
      { h: '"We control it manually."' },
      { p: 'There is a process that can be measured or automated.' },
      { h: '"We have to go and check."' },
      { p: 'There is a round that an alert could replace.' },
      { h: '"We have no history of that."' },
      { p: 'There is data being lost that could be used to decide better.' },
      { h: '"Only so-and-so knows that."' },
      { p: 'There is a dependence on one person that technology can support.' },
      { h: '"We find out when it is already too late."' },
      { p: 'There is a problem that real-time monitoring could anticipate.' },
      { h: 'What Growcast does when an opportunity appears' },
      {
        p: 'Every implementation starts by understanding the operation. From there, Growcast can survey the process, identify critical variables, define measuring points, assess which equipment can be controlled, design a modular solution, install sensors, boards and platform, set up alerts and history, and support the reading of the data and continuous improvement.',
      },
      { p: 'Not all solutions are the same. Growcast’s strength is adapting one technological base to different agro-industrial operations.' },
    ],
  },
  {
    slug: 'grain-storage-aeration',
    date: '2026-09-12',
    minutes: 4,
    title: 'Silo aeration with information',
    lede: 'In grain storage, feed mills, seed plants, flour mills and malt houses, keeping grain in condition depends on variables that change over time. What Growcast measures in a silo, what it controls and what is recorded.',
    body: [
      {
        p: 'Temperature, humidity, CO₂, outside conditions and the use of aeration directly affect the quality of the stored product, energy consumption and the ability to anticipate problems. Growcast lets you move from general periodic checks to continuous monitoring of every storage space.',
      },
      { h: 'Situations we can solve' },
      {
        ul: [
          'No continuous monitoring inside the silos.',
          'Dependence on constant rounds or manual checks.',
          'Difficulty comparing readings across silos or plants.',
          'Aeration run by hand or without records.',
          'Aerators switched on too much or at the wrong moments.',
          'Unnecessary energy consumption for lack of information.',
          'Late detection of critical or extreme conditions.',
          'No history per silo, lot or season.',
        ],
      },
      { h: 'What it measures' },
      { p: 'Inside temperature and relative humidity, CO₂, outside temperature and relative humidity, aerator state and hours of equipment operation.' },
      { h: 'What it controls' },
      { p: 'Aerators and extractors. When the system is integrated with the aeration, the aerators can be operated remotely or automatically according to the defined operating strategy.' },
      { h: 'How Growcast acts' },
      {
        p: 'Growcast centralises each silo’s information on one platform. The user can see current conditions, look up history, receive alerts, compare silos and record how the equipment ran. That makes it possible to use aeration with more information and to record when, how much and under what conditions it was used.',
      },
      { h: 'Possible indicators' },
      {
        ul: [
          'Aeration window.',
          'Risk of quality loss.',
          'Thermal evolution.',
          'Detection of critical conditions.',
          'Risk linked to biological activity.',
          'Aeration use and efficiency.',
          'Effective aeration hours.',
          'Criticality level per silo.',
          'Operating history.',
        ],
      },
      { p: 'To see how a silo installation is put together, the 3D designer lets you place the sensors and the aerators and ask for a quote.' },
      { cta: { to: DESIGNER_PATHS.silo, label: 'Design your silo' } },
    ],
  },
]

const PT: Post[] = [
  {
    slug: 'how-growcast-works',
    date: '2026-09-01',
    minutes: 4,
    title: 'Cinco etapas: medimos, conectamos, analisamos, controlamos, registramos',
    lede: 'O funcionamento geral do Growcast pode ser resumido em cinco etapas. O que acontece em cada uma e o que significa para uma operação.',
    body: [
      {
        p: 'O Growcast conecta uma operação física ao seu telefone, tablet ou PC. Instalamos sensores em pontos críticos e obtemos informação de forma contínua; essa informação é enviada à plataforma, onde o usuário vê o que acontece em tempo real, consulta históricos, recebe alertas e analisa o comportamento da sua operação. O percurso tem cinco etapas.',
      },
      { h: '1. Medimos' },
      {
        p: 'Instalamos sensores nos pontos relevantes da operação. Conforme a aplicação, as variáveis podem ser temperatura, umidade, CO₂, umidade do solo, conteúdo volumétrico de água, condutividade elétrica, temperatura e pH da água, pressão, volume, estado de equipamentos e horas de funcionamento.',
      },
      { p: 'Cada setor exige medir variáveis diferentes. O importante é identificar quais são críticas para o processo e transformá-las em informação disponível.' },
      { h: '2. Conectamos' },
      {
        p: 'Os sensores e equipamentos se conectam ao sistema Growcast. A informação é coletada e enviada continuamente à plataforma, o que permite centralizar dados de diferentes setores, salas, silos, lotes, tanques, máquinas ou estabelecimentos. Uma operação que antes estava dividida em controles manuais ou dados isolados passa a ser vista de um mesmo lugar e em um dispositivo.',
      },
      { h: '3. Analisamos' },
      {
        p: 'Do seu dispositivo, o usuário pode ver as condições atuais, comparar setores ou instalações, consultar gráficos históricos, receber alertas, analisar tendências, consultar indicadores e detectar comportamentos anormais. A informação deixa de ser um dado pontual e se torna uma ferramenta para entender a evolução da operação.',
      },
      { h: '4. Controlamos' },
      { p: 'Quando a instalação permite, o Growcast pode acionar equipamentos automaticamente ou de forma remota a partir do seu dispositivo. Por exemplo:' },
      {
        ul: [
          'Se as condições internas e externas de um silo forem adequadas, pode ligar os aeradores.',
          'Se as condições do solo indicarem necessidade de água, pode iniciar um ciclo de irrigação.',
          'Se a temperatura subir dentro de uma estufa ou sala, pode ativar ventilação ou exaustão.',
          'Se uma câmara ou sala se afastar da faixa esperada, pode gerar um alerta e registrar o evento.',
        ],
      },
      { p: 'O objetivo é transformar uma medição em informação e, quando possível, transformar essa informação em uma ação.' },
      { h: '5. Registramos' },
      {
        p: 'Tudo o que acontece fica registrado. As medições, alertas, estados de equipamentos e eventos históricos permitem comparar períodos, analisar falhas, revisar decisões e construir rastreabilidade operacional. Isso é especialmente valioso em processos em que a qualidade final depende de condições acumuladas durante horas, dias, semanas ou safras inteiras.',
      },
      { quote: 'O registro constante é uma oportunidade de melhoria.' },
    ],
  },
  {
    slug: 'signs-of-opportunity',
    date: '2026-09-08',
    minutes: 3,
    title: 'Cinco frases que indicam uma oportunidade',
    lede: 'A pergunta central é se existe um processo importante que hoje se resolve "no olho", sem dados, e que deveria poder ser medido, registrado ou controlado.',
    body: [
      {
        p: 'Em muitos estabelecimentos ainda existem processos críticos controlados manualmente: rondas, planilhas, a experiência do encarregado, revisões periódicas. Essa forma de trabalho pode bastar por um tempo, mas gera limitações: os problemas são detectados tarde, a informação fica dispersa, as decisões nem sempre são registradas e a operação depende demais de pessoas específicas.',
      },
      { p: 'Algumas frases costumam indicar que o Growcast pode agregar valor.' },
      { h: '"Controlamos manualmente."' },
      { p: 'Há um processo que pode ser medido ou automatizado.' },
      { h: '"Temos que ir conferir."' },
      { p: 'Há uma ronda que poderia ser substituída por um alerta.' },
      { h: '"Não temos histórico disso."' },
      { p: 'Há dados sendo perdidos que poderiam ser usados para decidir melhor.' },
      { h: '"Isso só o fulano sabe."' },
      { p: 'Há uma dependência de uma pessoa que a tecnologia pode sustentar.' },
      { h: '"Ficamos sabendo quando já é tarde."' },
      { p: 'Há um problema que poderia ser antecipado com monitoramento em tempo real.' },
      { h: 'O que o Growcast faz quando surge uma oportunidade' },
      {
        p: 'Toda implementação começa por entender a operação. A partir daí, o Growcast pode levantar o processo, identificar variáveis críticas, definir pontos de medição, avaliar equipamentos que podem ser controlados, projetar uma solução modular, implementar sensores, quadros e plataforma, configurar alertas e históricos, e acompanhar a leitura dos dados e a melhoria contínua.',
      },
      { p: 'Nem todas as soluções são iguais. A força do Growcast está em adaptar uma mesma base tecnológica a diferentes operações agroindustriais.' },
    ],
  },
  {
    slug: 'grain-storage-aeration',
    date: '2026-09-12',
    minutes: 4,
    title: 'Aeração de silos com informação',
    lede: 'Em armazéns de grãos, fábricas de ração, sementeiras, moinhos e maltarias, a conservação do grão depende de variáveis que mudam ao longo do tempo. O que o Growcast mede em um silo, o que controla e o que fica registrado.',
    body: [
      {
        p: 'A temperatura, a umidade, o CO₂, as condições externas e o uso da aeração influenciam diretamente a qualidade do produto armazenado, o consumo de energia e a capacidade de antecipar problemas. O Growcast permite passar de um controle periódico generalizado a um acompanhamento contínuo de cada espaço de armazenamento.',
      },
      { h: 'Situações que podemos resolver' },
      {
        ul: [
          'Falta de monitoramento contínuo dentro dos silos.',
          'Dependência de rondas permanentes ou controles manuais.',
          'Dificuldade para comparar leituras de silos ou plantas.',
          'Aeração operada manualmente ou sem registros.',
          'Aeradores ligados em excesso ou em momentos pouco convenientes.',
          'Consumo de energia desnecessário por falta de informação.',
          'Detecção tardia de condições críticas ou extremas.',
          'Falta de histórico por silo, lote ou safra.',
        ],
      },
      { h: 'O que mede' },
      { p: 'Temperatura e umidade relativa internas, CO₂, temperatura e umidade relativa externas, estado dos aeradores e horas de funcionamento dos equipamentos.' },
      { h: 'O que controla' },
      { p: 'Aeradores e exaustores. Quando o sistema é integrado à aeração, os aeradores podem ser acionados de forma remota ou automática conforme a estratégia operacional definida.' },
      { h: 'Como o Growcast atua' },
      {
        p: 'O Growcast centraliza a informação de cada silo em uma plataforma. O usuário pode ver as condições atuais, consultar históricos, receber alertas, comparar silos e registrar o funcionamento dos equipamentos. Isso permite usar a aeração com mais informação e registrar quando, quanto e sob quais condições ela foi utilizada.',
      },
      { h: 'Indicadores possíveis' },
      {
        ul: [
          'Janela de aeração.',
          'Risco de perda de qualidade.',
          'Evolução térmica.',
          'Detecção de condições críticas.',
          'Risco associado a atividade biológica.',
          'Uso e eficiência da aeração.',
          'Horas efetivas de aeração.',
          'Nível de criticidade por silo.',
          'Histórico operacional.',
        ],
      },
      { p: 'Para ver como se monta a instalação de um silo, o projetista 3D permite posicionar os sensores e os aeradores e pedir uma cotação.' },
      { cta: { to: DESIGNER_PATHS.silo, label: 'Projete seu silo' } },
    ],
  },
]

const POSTS: Record<Locale, Post[]> = { es: ES, en: EN, pt: PT }

/** The posts in a language, newest first. */
export const postsFor = (locale: Locale): Post[] => [...POSTS[locale]].sort((a, b) => (a.date < b.date ? 1 : -1))

export const postBySlug = (locale: Locale, slug: string): Post | undefined => POSTS[locale].find((p) => p.slug === slug)

/** Every slug, for the sitemap and the 404 check. */
export const POST_SLUGS = ES.map((p) => p.slug)
