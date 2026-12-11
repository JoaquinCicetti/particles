import { Handle, Position, type Node, type NodeProps } from '@xyflow/react'
import { useIntl, type MessageDescriptor } from 'react-intl'
import { Rating, RatingButton } from '@/components/kibo-ui/rating'
import { S } from '../i18n/messages'

/**
 * The genealogy canvas's lot node (the rule editor draws ui/automation's
 * nodes). It is our own DOM in the tool register (`.dz` tokens); React Flow
 * only places it and draws the edges. Its handles are kept (edges anchor to
 * them) but hidden by software.css.
 */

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
