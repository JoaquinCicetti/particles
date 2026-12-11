import { memo, type ReactNode } from 'react'
import { Handle, Position, type Node, type NodeProps } from '@xyflow/react'
import {
  Activity,
  AudioWaveform,
  Ban,
  ChartColumn,
  CircleAlert,
  Clock,
  Cloud,
  CloudRain,
  Droplet,
  Droplets,
  Gauge,
  MemoryStick,
  Power,
  Thermometer,
  Timer,
  ToggleRight,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { FlowNames, NodeKind } from './tree'
import { inputAt } from './route'

/**
 * The automation editor's nodes, read-only. Color is the node's identity and
 * repeats on its handles, so an edge's end tells which kind it plugs into;
 * lime (primary) is only ever the output. Gates and output are the loud
 * nodes (rounded-xl, 2px accent border, tinted fill); the rest are quiet
 * cards with color in the chip, the eyebrow and the handles. Tokens only:
 * no hard-coded colors, so light and dark both work.
 */

export type AutomationData = {
  kind: NodeKind
  label?: string
  op?: string
  sub?: string
  childCount: number
  names: FlowNames
  /** icon plus one short value; the full text goes to the tooltip */
  compact?: boolean
  /** a memory whose reset source stands above its signal source: reset pin on top */
  flip?: boolean
}
export type AutomationNode = Node<AutomationData, 'automationNode'>
export type OutputNode = Node<AutomationData, 'outputNode'>

// full class strings, so Tailwind finds them
const ACCENT = {
  cond: { handle: '!bg-chart-7', chip: 'bg-chart-7/15', text: 'text-chart-7' },
  time: { handle: '!bg-chart-9', chip: 'bg-chart-9/15', text: 'text-chart-9' },
  avg: { handle: '!bg-chart-9', chip: 'bg-chart-9/15', text: 'text-chart-9' },
  osc: { handle: '!bg-chart-3', chip: 'bg-chart-3/15', text: 'text-chart-3' },
  delay: { handle: '!bg-chart-2', chip: 'bg-chart-2/15', text: 'text-chart-2' },
  mem: { handle: '!bg-chart-8', chip: 'bg-chart-8/15', text: 'text-chart-8' },
  inv: { handle: '!bg-chart-10', chip: 'bg-chart-10/15', text: 'text-chart-10' },
  other: { handle: '!bg-muted-foreground', chip: 'bg-muted', text: 'text-muted-foreground' },
} as const

// the variable decides a comparison's icon; the pattern covers es, en and pt
const SENSOR_ICONS: [RegExp, LucideIcon][] = [
  [/sustrato|substrat|vwc/i, CloudRain],
  [/humedad|humidity|umidade/i, Droplets],
  [/temperat/i, Thermometer],
  [/presi[oó]n|pressure|press[aã]o/i, Gauge],
  [/co2|co₂/i, Cloud],
  [/vpd|dpv/i, Droplet],
  [/luz|light|bomba|pump|salida|output|sa[ií]da/i, ToggleRight],
]
const sensorIcon = (label = '') => SENSOR_ICONS.find(([re]) => re.test(label))?.[1] ?? CircleAlert

/** «Humedad < 55 % HR» → «Humedad», «< 55 % HR»; a label with no operator stays whole. */
const splitComparison = (label = '', op?: string): [string, string | undefined] => {
  if (op) return [label, op]
  const m = /^(.*?)\s*([<>≤≥=].*)$/.exec(label)
  return m && m[1] ? [m[1], m[2]] : [label, undefined]
}

// spans stack inside a flex column: the site has its own `.block` class, so never Tailwind's `block`
const LINE = 'max-w-[280px] truncate'
const TEXT = 'flex min-w-0 flex-col'

function In({ className, id, top }: { className: string; id?: string; top?: string }) {
  return (
    <Handle
      type="target"
      position={Position.Left}
      id={id}
      isConnectable={false}
      className={cn('!h-2 !w-2 !min-w-0 !border-0', className)}
      style={top ? { top } : undefined}
    />
  )
}

function Out({ className }: { className: string }) {
  return <Handle type="source" position={Position.Right} isConnectable={false} className={cn('!h-2 !w-2 !min-w-0 !border-0', className)} />
}

/** The quiet card every leaf and modifier shares: chip, text lines, a handle each side. */
function Card({ accent, icon: Icon, strong, children }: { accent: (typeof ACCENT)[keyof typeof ACCENT]; icon: LucideIcon; strong?: string; children: ReactNode }) {
  return (
    <>
      <In className={accent.handle} />
      <div className={cn('af-node relative flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-2.5 text-foreground', strong)}>
        <div className={cn('shrink-0 rounded-md p-1.5', accent.chip)}>
          <Icon className={cn('h-4 w-4', accent.text)} />
        </div>
        <div className={TEXT}>{children}</div>
      </div>
      <Out className={accent.handle} />
    </>
  )
}

const Eyebrow = ({ className, children }: { className: string; children: ReactNode }) => (
  <span className={cn(LINE, 'text-[10px] font-semibold uppercase tracking-wide', className)}>{children}</span>
)
const Sub = ({ children }: { children?: ReactNode }) => (children ? <span className={cn(LINE, 'text-[10px] text-muted-foreground')}>{children}</span> : null)

function Gate({ data }: { data: AutomationData }) {
  const and = data.kind === 'and'
  const n = Math.max(1, data.childCount)
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <In
          key={i}
          id={`child-${i}`}
          className={and ? '!bg-chart-4' : '!bg-chart-6'}
          top={`${inputAt(data.kind, i, n) * 100}%`}
        />
      ))}
      <div
        className={cn(
          'af-node relative flex flex-col items-center gap-0.5 rounded-xl border-2 px-6 py-4 text-center',
          and ? 'border-chart-4 bg-chart-4/10' : 'border-chart-6 bg-chart-6/10',
        )}
      >
        <span className={cn('text-sm font-black tracking-tight', and ? 'text-chart-4' : 'text-chart-6')}>{and ? data.names.and : data.names.or}</span>
        <span className={cn('max-w-[220px] text-[10px] leading-snug', and ? 'text-chart-4/70' : 'text-chart-6/70')}>
          {data.label ?? (and ? data.names.andSub : data.names.orSub)}
        </span>
      </div>
      <Handle
        type="source"
        position={Position.Right}
        isConnectable={false}
        className={cn('!h-2.5 !w-2.5 !min-w-0 !border-0', and ? '!bg-chart-4' : '!bg-chart-6')}
      />
    </>
  )
}

function MemoryPins({ flip }: { flip?: boolean }) {
  return (
    <>
      <In id="signal" top={`${inputAt('mem', 0, 2, flip) * 100}%`} className="!h-2.5 !w-2.5 !bg-chart-8" />
      <In id="reset" top={`${inputAt('mem', 1, 2, flip) * 100}%`} className="!h-2.5 !w-2.5 !bg-chart-5" />
    </>
  )
}

function Memory({ data }: { data: AutomationData }) {
  return (
    <>
      <MemoryPins flip={data.flip} />
      <div className="af-node relative rounded-lg border border-border bg-card px-3 py-2.5 text-foreground">
        <div className="flex items-center gap-3">
          <div className="shrink-0 rounded-md bg-chart-8/15 p-1.5">
            <MemoryStick className="h-4 w-4 text-chart-8" />
          </div>
          <div className={TEXT}>
            <span className={cn(LINE, 'text-xs font-semibold')}>{data.names.mem}</span>
            <Sub>{data.label}</Sub>
          </div>
        </div>
        <div className={cn('ml-9 mt-1.5 flex gap-0.5', data.flip ? 'flex-col-reverse' : 'flex-col')}>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-chart-8" />
            <span className="text-[10px] text-muted-foreground">{data.names.signal}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-chart-5" />
            <span className="text-[10px] text-muted-foreground">{data.names.reset}</span>
          </div>
        </div>
      </div>
      <Out className="!h-2 !w-2 !bg-chart-8" />
    </>
  )
}

/** The full text of a node, for the compact form's tooltip. */
const fullText = (data: AutomationData, kind: string) => [kind, data.label, data.op, data.sub].filter(Boolean).join(' · ')

/** Compact leaf or modifier: the chip and, when there is one, a short value (the condition, the range, the duration). */
function Chip({ accent, icon: Icon, value, title, strong }: { accent: (typeof ACCENT)[keyof typeof ACCENT]; icon: LucideIcon; value?: string; title: string; strong?: string }) {
  return (
    <>
      <In className={accent.handle} />
      <div title={title} className={cn('af-node relative flex items-center gap-2 rounded-lg border border-border bg-card p-1.5 text-foreground', value && 'pr-2.5', strong)}>
        <div className={cn('shrink-0 rounded-md p-1.5', accent.chip)}>
          <Icon className={cn('h-4 w-4', accent.text)} />
        </div>
        {value && <span className="whitespace-nowrap font-mono text-xs font-semibold">{value}</span>}
      </div>
      <Out className={accent.handle} />
    </>
  )
}

function CompactNode({ data }: { data: AutomationData }) {
  const { names } = data
  switch (data.kind) {
    case 'and':
    case 'or': {
      const and = data.kind === 'and'
      const n = Math.max(1, data.childCount)
      return (
        <>
          {Array.from({ length: n }, (_, i) => (
            <In key={i} id={`child-${i}`} className={and ? '!bg-chart-4' : '!bg-chart-6'} top={`${inputAt(data.kind, i, n) * 100}%`} />
          ))}
          <div
            title={and ? names.andSub : names.orSub}
            className={cn('af-node relative rounded-xl border-2 px-4 py-3', and ? 'border-chart-4 bg-chart-4/10' : 'border-chart-6 bg-chart-6/10')}
          >
            <span className={cn('text-sm font-black tracking-tight', and ? 'text-chart-4' : 'text-chart-6')}>{and ? names.and : names.or}</span>
          </div>
          <Handle type="source" position={Position.Right} isConnectable={false} className={cn('!h-2.5 !w-2.5 !min-w-0 !border-0', and ? '!bg-chart-4' : '!bg-chart-6')} />
        </>
      )
    }
    case 'mem':
      return (
        <>
          <MemoryPins flip={data.flip} />
          <div title={`${names.mem} · ${names.signal} / ${names.reset}`} className="af-node relative flex items-center gap-2 rounded-lg border border-border bg-card p-1.5 pr-2.5">
            <div className="shrink-0 rounded-md bg-chart-8/15 p-1.5">
              <MemoryStick className="h-4 w-4 text-chart-8" />
            </div>
            <div className={cn('flex gap-1', data.flip ? 'flex-col-reverse' : 'flex-col')}>
              <span className="h-2 w-2 rounded-full bg-chart-8" />
              <span className="h-2 w-2 rounded-full bg-chart-5" />
            </div>
          </div>
          <Out className="!h-2 !w-2 !bg-chart-8" />
        </>
      )
    case 'inv':
      return (
        <>
          <In className="!bg-chart-10" />
          <div title={names.inv} className="af-node relative rounded-full border-2 border-chart-10 bg-card p-2">
            <Ban className="h-4 w-4 text-chart-10" />
          </div>
          <Out className="!bg-chart-10" />
        </>
      )
    case 'cond': {
      const [name, op] = splitComparison(data.label, data.op)
      return <Chip accent={ACCENT.cond} icon={sensorIcon(data.label)} value={op} title={fullText(data, name)} />
    }
    case 'time':
      return <Chip accent={ACCENT.time} icon={Clock} value={data.label} title={fullText(data, '')} />
    case 'avg':
      return <Chip accent={ACCENT.avg} icon={ChartColumn} value={data.op} title={fullText(data, names.avg)} />
    case 'osc':
      return <Chip accent={ACCENT.osc} icon={AudioWaveform} value={data.op} title={fullText(data, names.osc)} strong="border-2 border-chart-3" />
    case 'delay':
      return <Chip accent={ACCENT.delay} icon={Timer} value={data.op} title={fullText(data, names.delay)} />
    default:
      return <Chip accent={ACCENT.other} icon={Activity} title={fullText(data, '')} />
  }
}

export const AutomationNodeView = memo(function AutomationNodeView({ data }: NodeProps<AutomationNode>) {
  if (data.compact) return <CompactNode data={data} />
  switch (data.kind) {
    case 'and':
    case 'or':
      return <Gate data={data} />
    case 'mem':
      return <Memory data={data} />
    case 'cond': {
      const [name, op] = splitComparison(data.label, data.op)
      return (
        <Card accent={ACCENT.cond} icon={sensorIcon(data.label)}>
          <span className={cn(LINE, 'max-w-[200px] text-xs font-semibold')}>{name}</span>
          {op && <span className={cn(LINE, 'text-xs')}>{op}</span>}
          <Sub>{data.sub}</Sub>
        </Card>
      )
    }
    case 'time':
      return (
        <Card accent={ACCENT.time} icon={Clock}>
          <span className={cn(LINE, 'font-mono text-xs font-semibold')}>{data.label}</span>
          <Sub>{data.sub}</Sub>
        </Card>
      )
    case 'avg':
      return (
        <Card accent={ACCENT.avg} icon={ChartColumn}>
          <Eyebrow className="text-chart-9">{data.names.avg}</Eyebrow>
          <span className={cn(LINE, 'font-mono text-xs font-bold')}>{data.label}</span>
          <Sub>{data.sub}</Sub>
        </Card>
      )
    case 'osc':
      return (
        <Card accent={ACCENT.osc} icon={AudioWaveform} strong="border-2 border-chart-3">
          <Eyebrow className="text-chart-3">{data.names.osc}</Eyebrow>
          <span className={cn(LINE, 'text-[10px]')}>{data.label}</span>
          <Sub>{data.sub}</Sub>
        </Card>
      )
    case 'delay':
      return (
        <Card accent={ACCENT.delay} icon={Timer}>
          <Eyebrow className="text-chart-2">{data.names.delay}</Eyebrow>
          <span className={cn(LINE, 'text-xs')}>{data.label}</span>
          <Sub>{data.sub}</Sub>
        </Card>
      )
    case 'inv':
      return (
        <>
          <In className="!bg-chart-10" />
          <div className="af-node relative flex items-center gap-2 rounded-full border-2 border-chart-10 bg-card px-4 py-2">
            <Ban className="h-4 w-4 text-chart-10" />
            <span className="text-xs font-bold text-chart-10">{data.names.inv}</span>
          </div>
          <Out className="!bg-chart-10" />
        </>
      )
    default:
      return (
        <Card accent={ACCENT.other} icon={Activity}>
          <span className={cn(LINE, 'text-xs')}>{data.label}</span>
        </Card>
      )
  }
})

/** The terminal node: no source handle; the output's name under «Activar» (compact: the power mark alone). */
export const OutputNodeView = memo(function OutputNodeView({ data }: NodeProps<OutputNode>) {
  if (data.compact)
    return (
      <>
        <Handle type="target" position={Position.Left} isConnectable={false} className="!h-2.5 !w-2.5 !min-w-0 !border-0 !bg-primary" />
        <div title={[data.names.activate, data.label].filter(Boolean).join(' · ')} className="af-node relative rounded-xl border-2 border-primary bg-primary/10 p-2">
          <div className="rounded-full bg-primary p-1.5">
            <Power className="h-4 w-4 text-primary-foreground" strokeWidth={2.5} />
          </div>
        </div>
      </>
    )
  return (
    <>
      <Handle type="target" position={Position.Left} isConnectable={false} className="!h-2.5 !w-2.5 !min-w-0 !border-0 !bg-primary" />
      <div className="af-node relative flex items-center gap-3 rounded-xl border-2 border-primary bg-primary/10 px-5 py-3 text-foreground">
        <div className="shrink-0 rounded-full bg-primary p-2">
          <Power className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
        </div>
        <div className={TEXT}>
          <span className={cn(LINE, 'text-sm font-bold')}>{data.names.activate}</span>
          {data.label && <span className={cn(LINE, 'text-xs font-medium text-foreground/70')}>{data.label}</span>}
        </div>
      </div>
    </>
  )
})
