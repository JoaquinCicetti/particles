import type { MessageDescriptor } from 'react-intl'
import { M } from '../i18n/messages'
import type { SolutionId } from '../lib/route'
import { check, type Bullet } from './solutionsData'
import type { KindLabels, ReportRow, ReportStat, VariableLabels, VariableRow } from './report/Report'

/**
 * Each solution's report: what the platform takes off your hands (the manual's
 * §4.3 and each rubro's «situaciones»), and the record it leaves as the app
 * would show it — the big numbers (what was consumed and what that saved,
 * a second measure of the rubro, the tasks and the alerts), the history as the operation's own actions (tasks,
 * alerts, automations set with the agent, states set by hand — never an
 * automation "running": it lives on the unit), and the variables over the
 * period. Every figure here is an illustrative mock value (the page says so).
 * The same shape for the three, so the pages read alike.
 */
export type SolutionReport = {
  title: MessageDescriptor
  lede: MessageDescriptor
  /** what stops being done by hand — qualitative, from the manual */
  saves: Bullet[]
  frameTitle: MessageDescriptor
  frameSub: MessageDescriptor
  /** what was consumed (its saving as the change) · the rubro's second measure (hours of equipment, water) · tasks · alerts */
  stats: ReportStat[]
  rows: ReportRow[]
  vars: VariableRow[]
}

/** the labels the timeline and the variables share, from the landing's catalog */
export const KIND_LABELS: KindLabels = { task: M.solReportKindTask, alert: M.solReportKindAlert, automation: M.solReportKindAuto, manual: M.solReportKindManual }
export const VAR_LABELS: VariableLabels = { min: M.solReportMin, avg: M.solReportAvg, max: M.solReportMax }

export const REPORTS: Record<SolutionId, SolutionReport> = {
  silos: {
    title: M.silosRepTitle,
    lede: M.silosRepLede,
    saves: [M.silosRepSave1, M.silosRepSave2, M.silosRepSave3, M.silosRepSave4].map(check),
    frameTitle: M.silosRepFrameTitle,
    frameSub: M.silosRepFrameSub,
    stats: [
      { label: M.silosRepStat1, value: '1240 kWh', delta: { text: M.solReportVsPrevCampaign, values: { n: 10 }, tone: 'good' } },
      { label: M.silosRepStat2, value: '38 h', delta: { text: M.solReportVsPrevCampaign, values: { n: 10 }, tone: 'good' } },
      { label: M.solReportStatTasks, value: '6 / 8' },
      { label: M.solReportStatAlerts, value: '2' },
    ],
    rows: [
      { when: M.silosRepT1, what: M.silosRepE1, tone: 'warning', kind: 'alert' },
      { when: M.silosRepT2, what: M.silosRepE2, tone: 'brand', kind: 'task' },
      { when: M.silosRepT3, what: M.silosRepE3, tone: 'info', kind: 'manual' },
      { when: M.silosRepT4, what: M.silosRepE4, tone: 'brand', kind: 'task' },
      { when: M.silosRepT5, what: M.silosRepE5, tone: 'bright', kind: 'automation' },
      { when: M.silosRepT6, what: M.silosRepE6, tone: 'dim', kind: 'task' },
    ],
    vars: [
      { label: M.varTempIn, unit: '°C', decimals: 1, range: [17, 22], series: [19.4, 19.1, 18.8, 18.6, 18.9, 19.6, 20.4, 21.1, 21.5, 21.0, 20.2, 19.6] },
      { label: M.varHumIn, unit: '% HR', range: [55, 68], series: [62, 63, 65, 66, 66, 64, 61, 58, 57, 59, 62, 64] },
      { label: M.varCo2, unit: 'ppm', range: [600, 1000], series: [790, 805, 830, 860, 880, 870, 840, 810, 790, 780, 800, 820] },
    ],
  },
  growing: {
    title: M.cultivoRepTitle,
    lede: M.cultivoRepLede,
    saves: [M.cultivoRepSave1, M.cultivoRepSave2, M.cultivoRepSave3, M.cultivoRepSave4].map(check),
    frameTitle: M.cultivoRepFrameTitle,
    frameSub: M.cultivoRepFrameSub,
    stats: [
      { label: M.cultivoRepStat1, value: '42 kg', delta: { text: M.solReportVsPrev, values: { n: 8 }, tone: 'good' } },
      { label: M.cultivoRepStat2, value: '3200 l', delta: { text: M.solReportVsPrev, values: { n: 6 }, tone: 'good' } },
      { label: M.solReportStatTasks, value: '18 / 21' },
      { label: M.solReportStatAlerts, value: '3' },
    ],
    rows: [
      { when: M.cultivoRepT1, what: M.cultivoRepE1, tone: 'bright', kind: 'automation' },
      { when: M.cultivoRepT2, what: M.cultivoRepE2, tone: 'info', kind: 'manual' },
      { when: M.cultivoRepT3, what: M.cultivoRepE3, tone: 'brand', kind: 'task' },
      { when: M.cultivoRepT4, what: M.cultivoRepE4, tone: 'warning', kind: 'alert' },
      { when: M.cultivoRepT5, what: M.cultivoRepE5, tone: 'brand', kind: 'task' },
      { when: M.cultivoRepT6, what: M.cultivoRepE6, tone: 'dim', kind: 'task' },
    ],
    vars: [
      { label: M.varTemp, unit: '°C', decimals: 1, range: [22, 26], series: [23.8, 23.2, 22.9, 23.1, 24.0, 25.1, 25.8, 26.2, 25.9, 25.2, 24.6, 24.0] },
      { label: M.varHum, unit: '% HR', range: [60, 72], series: [66, 68, 70, 71, 69, 66, 63, 61, 60, 62, 65, 67] },
      { label: M.varCo2, unit: 'ppm', range: [700, 1000], series: [820, 840, 870, 900, 880, 850, 830, 810, 800, 820, 840, 860] },
    ],
  },
  ripening: {
    title: M.maduracionRepTitle,
    lede: M.maduracionRepLede,
    saves: [M.maduracionRepSave1, M.maduracionRepSave2, M.maduracionRepSave3, M.maduracionRepSave4].map(check),
    frameTitle: M.maduracionRepFrameTitle,
    frameSub: M.maduracionRepFrameSub,
    stats: [
      { label: M.maduracionRepStat1, value: '860 kWh', delta: { text: M.solReportVsPrev, values: { n: 9 }, tone: 'good' } },
      { label: M.maduracionRepStat2, value: '96 h', delta: { text: M.solReportVsPrev, values: { n: 9 }, tone: 'good' } },
      { label: M.solReportStatTasks, value: '12 / 14' },
      { label: M.solReportStatAlerts, value: '2' },
    ],
    rows: [
      { when: M.maduracionRepT1, what: M.maduracionRepE1, tone: 'bright', kind: 'automation' },
      { when: M.maduracionRepT2, what: M.maduracionRepE2, tone: 'brand', kind: 'task' },
      { when: M.maduracionRepT3, what: M.maduracionRepE3, tone: 'warning', kind: 'alert' },
      { when: M.maduracionRepT4, what: M.maduracionRepE4, tone: 'info', kind: 'manual' },
      { when: M.maduracionRepT5, what: M.maduracionRepE5, tone: 'brand', kind: 'task' },
      { when: M.maduracionRepT6, what: M.maduracionRepE6, tone: 'dim', kind: 'task' },
    ],
    vars: [
      { label: M.varTemp, unit: '°C', decimals: 1, range: [11.5, 13.5], series: [12.6, 12.4, 12.3, 12.5, 12.8, 12.9, 12.7, 12.4, 12.2, 12.3, 12.5, 12.6] },
      { label: M.varHum, unit: '% HR', range: [80, 88], series: [83, 84, 85, 86, 85, 84, 82, 81, 82, 83, 84, 85] },
    ],
  },
}
