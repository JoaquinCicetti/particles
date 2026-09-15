import { Handle, Position, type Node, type NodeProps } from '@xyflow/react'
import { useIntl, type MessageDescriptor } from 'react-intl'
import { Rating, RatingButton } from '@/components/kibo-ui/rating'
import { S } from '../i18n/messages'

/**
 * The custom nodes of the two canvases. They are our own DOM in the tool
 * register (`.dz` tokens); React Flow only places them and draws the edges.
 * Handles are kept (edges anchor to them) but hidden by software.css.
 */

const Pins = () => (
  <>
    <Handle type="target" position={Position.Left} isConnectable={false} />
    <Handle type="source" position={Position.Right} isConnectable={false} />
  </>
)

// ── rule editor ──

export type ConditionNode = Node<{ label: MessageDescriptor; op: string; sub?: MessageDescriptor }, 'condition'>
export type DelayNode = Node<{ label: MessageDescriptor; sub: MessageDescriptor }, 'delay'>
export type TimeNode = Node<{ range: string; sub: MessageDescriptor }, 'time'>
export type GroupNode = Node<{ kind: 'and' | 'or' }, 'group'>
export type OutputNode = Node<{ label: MessageDescriptor }, 'output'>
export type MemoryNode = Node<Record<string, never>, 'memory'>

export function ConditionNodeView({ data }: NodeProps<ConditionNode>) {
  const t = useIntl().formatMessage
  return (
    <div className="sw-node">
      <Pins />
      <em className="sw-node-title">{t(data.label)}</em>
      <em className="sw-node-op">{data.op}</em>
      {data.sub && <em className="sw-node-sub">{t(data.sub)}</em>}
    </div>
  )
}

export function DelayNodeView({ data }: NodeProps<DelayNode>) {
  const t = useIntl().formatMessage
  return (
    <div className="sw-node sw-node-delay">
      <Pins />
      <em className="sw-node-kicker">{t(data.label)}</em>
      <em className="sw-node-sub">{t(data.sub)}</em>
    </div>
  )
}

export function TimeNodeView({ data }: NodeProps<TimeNode>) {
  const t = useIntl().formatMessage
  return (
    <div className="sw-node">
      <Pins />
      <em className="sw-node-range">{data.range}</em>
      <em className="sw-node-sub">{t(data.sub)}</em>
    </div>
  )
}

export function GroupNodeView({ data }: NodeProps<GroupNode>) {
  const t = useIntl().formatMessage
  const and = data.kind === 'and'
  return (
    <div className={and ? 'sw-node sw-node-and' : 'sw-node sw-node-or'}>
      <Pins />
      <em className="sw-node-gate">{t(and ? S.rulesAnd : S.rulesOr)}</em>
      <em className="sw-node-sub">{t(and ? S.rulesAndSub : S.rulesOrSub)}</em>
    </div>
  )
}

export function MemoryNodeView() {
  const t = useIntl().formatMessage
  return (
    <div className="sw-node sw-node-mem">
      <Pins />
      <em className="sw-node-kicker">{t(S.rulesMem)}</em>
      <em className="sw-node-sub">{t(S.rulesMemSub)}</em>
    </div>
  )
}

export function OutputNodeView({ data }: NodeProps<OutputNode>) {
  const t = useIntl().formatMessage
  return (
    <div className="sw-node sw-node-out">
      <Handle type="target" position={Position.Left} isConnectable={false} />
      <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden>
        <path d="M8 2.5v5M4.8 4.6a4.4 4.4 0 1 0 6.4 0" />
      </svg>
      <em className="sw-node-sub">{t(data.label)}</em>
    </div>
  )
}

// ── genealogy ──

export type LotNode = Node<
  {
    code: string
    variety: string
    qty: number | string
    created?: MessageDescriptor
    quality: number
    archived: boolean
    root?: boolean
  },
  'lot'
>

export function LotNodeView({ data }: NodeProps<LotNode>) {
  const t = useIntl().formatMessage
  return (
    <div className={data.root ? 'sw-lot' : 'sw-lot sw-lot-child'}>
      {!data.root && <Handle type="target" position={Position.Left} isConnectable={false} />}
      {data.root && <Handle type="source" position={Position.Right} isConnectable={false} />}
      <div className="sw-lot-head">
        <em>{data.code}</em>
        <span>
          <i className={data.archived ? 'sw-dot' : 'sw-dot is-on'} aria-hidden />
          {t(data.archived ? S.genArchived : S.genActive)}
        </span>
      </div>
      <div className="sw-lot-row">
        <span>{t(S.genVariety)}</span>
        <em>{data.variety}</em>
      </div>
      <div className="sw-lot-row">
        <span>{t(S.genQty)}</span>
        <em>{typeof data.qty === 'number' ? t(S.genUnits, { n: data.qty }) : data.qty}</em>
      </div>
      {data.created && (
        <div className="sw-lot-row">
          <span>{t(S.genCreated)}</span>
          <em>{t(data.created)}</em>
        </div>
      )}
      <div className="sw-lot-row">
        <span>{t(S.genQuality)}</span>
        <Rating value={data.quality} readOnly className="sw-rating">
          {[0, 1, 2, 3, 4].map((i) => (
            <RatingButton key={i} size={11} />
          ))}
        </Rating>
      </div>
    </div>
  )
}
