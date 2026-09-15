import { useEffect } from 'react'
import { useIntl } from 'react-intl'
import {
  Background,
  BackgroundVariant,
  MarkerType,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type Edge,
  type Node,
  type NodeTypes,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { S } from '../i18n/messages'
import {
  ConditionNodeView,
  DelayNodeView,
  GroupNodeView,
  LotNodeView,
  MemoryNodeView,
  OutputNodeView,
  TimeNodeView,
  type ConditionNode,
  type DelayNode,
  type GroupNode,
  type LotNode,
  type MemoryNode,
  type OutputNode,
  type TimeNode,
} from './nodes'

/**
 * The two React Flow canvases of the software page, in their own lazy chunk
 * (this is the only importer of @xyflow/react and its stylesheet). Both are
 * read-only pictures: nothing drags, connects or zooms, and the wheel goes
 * to the page (`preventScrolling={false}`), so the reader scrolls past them
 * like any other figure.
 */

// at module scope: React Flow re-renders every node if this object is recreated
const NODE_TYPES: NodeTypes = {
  condition: ConditionNodeView,
  delay: DelayNodeView,
  time: TimeNodeView,
  group: GroupNodeView,
  output: OutputNodeView,
  memory: MemoryNodeView,
  lot: LotNodeView,
}

const STATIC = {
  nodesDraggable: false,
  nodesConnectable: false,
  elementsSelectable: false,
  nodesFocusable: false,
  edgesFocusable: false,
  panOnDrag: false,
  panOnScroll: false,
  zoomOnScroll: false,
  zoomOnPinch: false,
  zoomOnDoubleClick: false,
  preventScrolling: false,
  minZoom: 0.2,
  colorMode: 'dark',
  proOptions: { hideAttribution: false },
} as const

/** Re-fits the picture when the frame changes size (breakpoints, orientation). */
function FitOnResize() {
  const { fitView } = useReactFlow()
  useEffect(() => {
    const on = () => fitView({ duration: 0, padding: 0.1 })
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [fitView])
  return null
}

// ── rule editor: the automation the agent built — humidity high for 10 min inside the night range sets a
// memory that holds the dehumidifier on until the low condition resets it ──

const RULE_NODES: (ConditionNode | DelayNode | TimeNode | GroupNode | MemoryNode | OutputNode)[] = [
  { id: 'c1', type: 'condition', position: { x: 0, y: 30 }, data: { label: S.rulesHum, op: '> 65 % HR', sub: S.rulesHumSub } },
  { id: 'd1', type: 'delay', position: { x: 160, y: 30 }, data: { label: S.rulesDelay, sub: S.rulesDelaySub } },
  { id: 't1', type: 'time', position: { x: 160, y: 104 }, data: { range: '21:00 – 09:00', sub: S.rulesDaily } },
  { id: 'g1', type: 'group', position: { x: 320, y: 56 }, data: { kind: 'and' } },
  { id: 'c2', type: 'condition', position: { x: 160, y: 196 }, data: { label: S.rulesHum, op: '< 60 % HR', sub: S.rulesHumSub } },
  { id: 'mem', type: 'memory', position: { x: 470, y: 118 }, data: {} },
  { id: 'out', type: 'output', position: { x: 610, y: 122 }, data: { label: S.rulesOut } },
]

const RULE_EDGES: Edge[] = [
  ['c1', 'd1'], ['d1', 'g1'], ['t1', 'g1'], ['g1', 'mem'], ['c2', 'mem'], ['mem', 'out'],
].map(([source, target]) => ({ id: `${source}-${target}`, source, target, type: 'smoothstep' }))

export function RuleCanvas() {
  const t = useIntl().formatMessage
  const edges = RULE_EDGES.map((e) =>
    e.id === 'c2-mem'
      ? { ...e, label: t(S.rulesReset), labelStyle: { fill: 'var(--dz-text-2)', fontSize: 9 }, labelBgStyle: { fill: 'var(--dz-stage)' }, labelBgPadding: [4, 2] as [number, number] }
      : e,
  )
  return (
    <div className="sw-flow sw-flow-rules">
      <ReactFlowProvider>
        <ReactFlow nodes={RULE_NODES as Node[]} edges={edges} nodeTypes={NODE_TYPES} fitView fitViewOptions={{ padding: 0.12 }} {...STATIC}>
          <Background variant={BackgroundVariant.Dots} gap={20} size={1} />
          <FitOnResize />
        </ReactFlow>
      </ReactFlowProvider>
    </div>
  )
}

// ── genealogy: a mother lot cloned into three, each with its quantity and quality ──

const LOT_NODES: LotNode[] = [
  {
    id: 'root',
    type: 'lot',
    position: { x: 0, y: 150 },
    data: { code: 'M-202605#001', variety: 'V-12', qty: '10 → 9', created: S.genCreatedVal, quality: 4, archived: true, root: true },
  },
  { id: 'a', type: 'lot', position: { x: 380, y: 0 }, data: { code: 'L-202606#001', variety: 'V-12', qty: 150, quality: 4, archived: true } },
  { id: 'b', type: 'lot', position: { x: 380, y: 150 }, data: { code: 'L-202606#002', variety: 'V-12', qty: 30, quality: 3, archived: true } },
  { id: 'c', type: 'lot', position: { x: 380, y: 300 }, data: { code: 'L-202606#003', variety: 'V-12', qty: 120, quality: 5, archived: false } },
]

export function LotGraph() {
  const t = useIntl().formatMessage
  const edges: Edge[] = ['a', 'b', 'c'].map((target) => ({
    id: `root-${target}`,
    source: 'root',
    target,
    label: t(S.genOp1),
    labelBgPadding: [6, 3],
    labelBgBorderRadius: 3,
    labelStyle: { fill: 'var(--dz-text-2)', fontSize: 10 },
    labelBgStyle: { fill: 'var(--dz-stage)' },
    style: { stroke: 'var(--brand)', strokeDasharray: '6 6', strokeWidth: 1.4 },
    markerEnd: { type: MarkerType.ArrowClosed, color: 'var(--brand)', width: 14, height: 14 },
  }))
  return (
    <div className="sw-flow sw-flow-lots">
      <ReactFlowProvider>
        <ReactFlow nodes={LOT_NODES as Node[]} edges={edges} nodeTypes={NODE_TYPES} fitView fitViewOptions={{ padding: 0.08 }} {...STATIC}>
          <Background variant={BackgroundVariant.Dots} gap={22} size={1} />
          <FitOnResize />
        </ReactFlow>
      </ReactFlowProvider>
    </div>
  )
}
