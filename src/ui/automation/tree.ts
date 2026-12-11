import type { Locale } from '../../i18n/I18nProvider'

/**
 * An automation as the advanced editor stores it: a tree whose root is the
 * output. The blog and the software page write their examples in this shape;
 * AutomationFlow.tsx draws it left to right, leaves first, output last.
 * Everything below is data and names only, so a page can hold trees without
 * pulling React Flow into its chunk.
 */

export type NodeKind = 'cond' | 'time' | 'avg' | 'and' | 'or' | 'osc' | 'delay' | 'mem' | 'inv' | 'out'

/**
 * One node. `label` is the node's main line: the variable (a comparison whose
 * operator is written inline, «Humedad < 55 %», is split into variable and
 * condition when drawn), the range, the pulse or the output's name. `op` is
 * the condition when written apart, `sub` the secondary line. A memory takes
 * its signal first and its reset second.
 */
export type TreeNode = { kind: NodeKind; label?: string; op?: string; sub?: string; children?: TreeNode[] }

export type FlowNames = {
  avg: string
  osc: string
  delay: string
  mem: string
  inv: string
  and: string
  or: string
  andSub: string
  orSub: string
  signal: string
  reset: string
  activate: string
}

const NAMES: Record<Locale, FlowNames> = {
  es: {
    avg: 'Promedio',
    osc: 'Oscilador',
    delay: 'Retardo',
    mem: 'Memoria',
    inv: 'Inversor',
    and: 'Y',
    or: 'O',
    andSub: 'Todas las condiciones deben cumplirse',
    orSub: 'Al menos una condición debe cumplirse',
    signal: 'Señal',
    reset: 'Reset',
    activate: 'Activar',
  },
  en: {
    avg: 'Average',
    osc: 'Oscillator',
    delay: 'Delay',
    mem: 'Memory',
    inv: 'Inverter',
    and: 'AND',
    or: 'OR',
    andSub: 'All conditions must be met',
    orSub: 'At least one condition must be met',
    signal: 'Signal',
    reset: 'Reset',
    activate: 'Activate',
  },
  pt: {
    avg: 'Média',
    osc: 'Oscilador',
    delay: 'Retardo',
    mem: 'Memória',
    inv: 'Inversor',
    and: 'E',
    or: 'OU',
    andSub: 'Todas as condições devem ser cumpridas',
    orSub: 'Pelo menos uma condição deve ser cumprida',
    signal: 'Sinal',
    reset: 'Reset',
    activate: 'Ativar',
  },
}

export const flowNames = (locale: Locale): FlowNames => NAMES[locale]
