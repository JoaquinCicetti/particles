import type { MessageDescriptor } from 'react-intl'
import { M } from '../i18n/messages'
import { DESIGNER_PATHS, type SolutionId } from '../lib/route'
import SiloFigure from './SiloFigure'
import GrowRoomFigure from './GrowRoomFigure'
import CuringRoomFigure from './CuringRoomFigure'

/**
 * The three solutions: one entry each, cut from the manual (§5.1, §5.2, §5.5).
 * Each has its own page (/solutions/:id) that shows the entry in full — the
 * context, every situation, every application; the home and the /solutions
 * index show one card per entry. `figure` (connection schema) and the
 * per-bullet `icon` keys are content slots — meant to be replaced by the
 * client's diagrams and sensor icons.
 */

export type Bullet = { icon: string; msg: MessageDescriptor }

export type Solution = {
  id: SolutionId
  n: string
  kicker: MessageDescriptor
  /** the short name, as the nav says it */
  nav: MessageDescriptor
  /** the rubro's name, as the manual titles it */
  name: MessageDescriptor
  title: MessageDescriptor
  lede: MessageDescriptor
  /** the applications, as one sentence */
  who: MessageDescriptor
  /** the manual's «Contexto», two paragraphs */
  context: [MessageDescriptor, MessageDescriptor]
  measures: MessageDescriptor[]
  steps: [MessageDescriptor, MessageDescriptor, MessageDescriptor]
  implement: Bullet[]
  solve: Bullet[]
  /** the applications, one by one */
  apps: MessageDescriptor[]
  /** the manual's «Indicadores posibles», where it lists them */
  indicators?: MessageDescriptor[]
  figure: MessageDescriptor
  /** this solution's 3D designer */
  design: { path: string; cta: MessageDescriptor; note: MessageDescriptor }
}

export const STEP_TITLES = [M.step1Title, M.step2Title, M.step3Title] as const

export const check = (msg: MessageDescriptor): Bullet => ({ icon: 'check', msg })

export const SOLUTIONS: Solution[] = [
  {
    id: 'silos',
    n: '01',
    kicker: M.silosKicker,
    nav: M.navSilos,
    name: M.silosName,
    title: M.silosTitle,
    lede: M.silosLede,
    who: M.silosWho,
    context: [M.silosContext1, M.silosContext2],
    measures: [M.varTempIn, M.varHumIn, M.varCo2, M.varTempOut, M.varHumOut, M.varFans, M.varHours],
    steps: [M.silosStep1, M.silosStep2, M.silosStep3],
    implement: [
      { icon: 'fan', msg: M.silosImpl1 },
      { icon: 'fan', msg: M.silosImpl2 },
      { icon: 'phone', msg: M.silosImpl3 },
      { icon: 'log', msg: M.silosImpl4 },
    ],
    solve: [M.silosSolve1, M.silosSolve5, M.silosSolve6, M.silosSolve2, M.silosSolve7, M.silosSolve3, M.silosSolve4, M.silosSolve8, M.silosSolve9].map(check),
    apps: [M.silosApp1, M.silosApp2, M.silosApp3, M.silosApp4, M.silosApp5, M.silosApp6],
    indicators: [M.silosInd1, M.silosInd2, M.silosInd3, M.silosInd4, M.silosInd5, M.silosInd6, M.silosInd7, M.silosInd8, M.silosInd9],
    figure: M.silosFigure,
    design: { path: DESIGNER_PATHS.silo, cta: M.silosDesignCta, note: M.silosDesignNote },
  },
  {
    id: 'growing',
    n: '02',
    kicker: M.cultivoKicker,
    nav: M.navCultivo,
    name: M.cultivoName,
    title: M.cultivoTitle,
    lede: M.cultivoLede,
    who: M.cultivoWho,
    context: [M.cultivoContext1, M.cultivoContext2],
    measures: [M.varTemp, M.varHum, M.varCo2, M.varVpd, M.varSubstrate, M.varEc, M.varLiquidTemp, M.varPh, M.varIrrigation, M.varEquip],
    steps: [M.cultivoStep1, M.cultivoStep2, M.cultivoStep3],
    implement: [
      { icon: 'fan', msg: M.cultivoImpl1 },
      { icon: 'snow', msg: M.cultivoImpl2 },
      { icon: 'valve', msg: M.cultivoImpl3 },
      { icon: 'co2', msg: M.cultivoImpl4 },
    ],
    solve: [M.cultivoSolve1, M.cultivoSolve2, M.cultivoSolve5, M.cultivoSolve6, M.cultivoSolve7, M.cultivoSolve8, M.cultivoSolve3, M.cultivoSolve4, M.cultivoSolve9].map(check),
    apps: [M.cultivoApp1, M.cultivoApp2, M.cultivoApp3, M.cultivoApp4, M.cultivoApp5, M.cultivoApp6, M.cultivoApp7, M.cultivoApp8],
    figure: M.cultivoFigure,
    design: { path: DESIGNER_PATHS.grow, cta: M.cultivoDesignCta, note: M.designNote },
  },
  {
    id: 'ripening',
    n: '03',
    kicker: M.maduracionKicker,
    nav: M.navMaduracion,
    name: M.maduracionName,
    title: M.maduracionTitle,
    lede: M.maduracionLede,
    who: M.maduracionWho,
    context: [M.maduracionContext1, M.maduracionContext2],
    measures: [M.varTemp, M.varHum, M.varCo2IfApplies, M.varEquip, M.varHours, M.varPerRoom],
    steps: [M.maduracionStep1, M.maduracionStep2, M.maduracionStep3],
    implement: [
      { icon: 'fan', msg: M.maduracionImpl1 },
      { icon: 'snow', msg: M.maduracionImpl2 },
      { icon: 'node', msg: M.maduracionImpl3 },
      { icon: 'log', msg: M.maduracionImpl4 },
    ],
    solve: [M.maduracionSolve1, M.maduracionSolve2, M.maduracionSolve5, M.maduracionSolve6, M.maduracionSolve3, M.maduracionSolve7, M.maduracionSolve4, M.maduracionSolve8].map(check),
    apps: [M.maduracionApp1, M.maduracionApp2, M.maduracionApp3, M.maduracionApp4, M.maduracionApp5],
    figure: M.maduracionFigure,
    design: { path: DESIGNER_PATHS.curing, cta: M.maduracionDesignCta, note: M.designNote },
  },
]

export const solutionById = (id: SolutionId) => SOLUTIONS.find((s) => s.id === id)!

/** the full schematics, by rubro (the resources page's tool cards); `SolutionFigure` draws them with options */
export const FIGURES: Record<SolutionId, React.ReactNode> = {
  growing: <GrowRoomFigure />,
  silos: <SiloFigure />,
  ripening: <CuringRoomFigure />,
}
