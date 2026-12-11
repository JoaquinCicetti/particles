import { useEffect, useRef, useState } from 'react'
import {
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  useNodesInitialized,
  useNodesState,
  useReactFlow,
  useUpdateNodeInternals,
  type EdgeTypes,
  type Node,
  type NodeTypes,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { Graph, layout as dagreLayout } from '@dagrejs/dagre'
import { useLocale } from '../../i18n/I18nProvider'
import { cn } from '@/lib/utils'
import { AutomationNodeView, OutputNodeView, type AutomationData } from './nodes'
import { routeWires, type Wire } from './route'
import { WireEdge } from './wires'
import { flowNames, type FlowNames, type NodeKind, type TreeNode } from './tree'

/**
 * An automation tree drawn as the editor draws it: left to right, leaves
 * first, the output last. Lazy-load this module; it is what pulls React Flow
 * and dagre in. Nodes size to their text, so the layout runs in two passes:
 * React Flow measures the nodes, then dagre places them and the view fits.
 *
 * - `figure`: a reading-column figure. The whole tree shows and the height
 *   follows it; a tree too wide to read at that size also gets zoom
 *   controls and a minimap, and a mouse can drag it. The wheel always
 *   scrolls the page.
 * - `stage`: a fixed-size static picture (the software page's mock), with
 *   compact nodes: icon and a short value, the full text in a tooltip.
 */

// at module scope: React Flow re-renders every node if this object is recreated
const NODE_TYPES: NodeTypes = { automationNode: AutomationNodeView, outputNode: OutputNodeView }
const EDGE_TYPES: EdgeTypes = { wire: WireEdge }

const EDGE_STYLE = { strokeWidth: 2 }

/** Child → parent edges and each node's depth; ids are positional, so a repeated label never collides. */
function toFlow(tree: TreeNode, names: FlowNames, compact: boolean) {
  const nodes: Node<AutomationData>[] = []
  const edges: Wire[] = []
  const depth = new Map<string, number>()
  let next = 0
  // children are pushed before their parent, so the DOM runs leaves → output (the order the mock reveals them in)
  const walk = (node: TreeNode, level: number, parent?: string, targetHandle?: string) => {
    const id = `n${next++}`
    depth.set(id, level)
    const children = node.children ?? []
    children.forEach((c, i) => {
      const handle = node.kind === 'and' || node.kind === 'or' ? `child-${i}` : node.kind === 'mem' ? (i === 0 ? 'signal' : 'reset') : undefined
      walk(c, level + 1, id, handle)
    })
    nodes.push({
      id,
      type: node.kind === 'out' ? 'outputNode' : 'automationNode',
      position: { x: 0, y: 0 },
      data: { kind: node.kind, label: node.label, op: node.op, sub: node.sub, childCount: children.length, names, compact },
    })
    if (parent) edges.push({ id: `${id}-${parent}`, source: id, target: parent, targetHandle, type: 'wire', style: EDGE_STYLE })
  }
  walk(tree, 0)
  return { nodes, edges, depth }
}

/**
 * dagre over the measured sizes, one column per depth (longest-path ranks a
 * tree by its distance to the output), then the wires routed in the gaps.
 * Returns the placed nodes, the routed wires and the graph's extent.
 */
function place(nodes: Node<AutomationData>[], edges: Wire[], depth: Map<string, number>, compact: boolean) {
  const g = new Graph()
  g.setGraph({ rankdir: 'LR', nodesep: compact ? 20 : 40, ranksep: compact ? 56 : 100, ranker: 'longest-path' })
  g.setDefaultEdgeLabel(() => ({}))
  const size = (n: Node) => ({ width: n.measured?.width ?? 220, height: n.measured?.height ?? 50 })
  nodes.forEach((n) => g.setNode(n.id, size(n)))
  edges.forEach((e) => g.setEdge(e.source, e.target))
  dagreLayout(g)
  const boxes = new Map(
    nodes.map((n) => {
      const p = g.node(n.id)
      const { width, height } = size(n)
      return [n.id, { x: p.x - width / 2, y: p.y - height / 2, w: width, h: height }]
    }),
  )
  const { wires, flipped } = routeWires(nodes, edges, boxes, depth)
  const placed = nodes.map((n) => {
    const b = boxes.get(n.id)!
    return { ...n, position: { x: b.x, y: b.y }, data: flipped.has(n.id) ? { ...n.data, flip: true } : n.data }
  })
  const graph = g.graph()
  return { placed, wires, width: graph.width ?? 0, height: graph.height ?? 0 }
}

type Variant = 'figure' | 'stage'

// below `readable`, the whole tree still shows, and the figure adds zoom controls and a minimap
const FIT: Record<Variant, { padding: number; readable: number }> = {
  figure: { padding: 0.1, readable: 0.6 },
  stage: { padding: 0.12, readable: 0 },
}
// the figure's height follows the tree at its fitted zoom, inside these bounds
const MIN_H = 220
const MAX_H = 560

// the minimap keeps each node's identity color (a style value, so tokens work)
const MINI_COLOR: Record<NodeKind, string> = {
  cond: 'chart-7',
  time: 'chart-9',
  avg: 'chart-9',
  and: 'chart-4',
  or: 'chart-6',
  osc: 'chart-3',
  delay: 'chart-2',
  mem: 'chart-8',
  inv: 'chart-10',
  out: 'primary',
}
const miniColor = (n: Node) => `hsl(var(--${MINI_COLOR[(n.data as AutomationData).kind]}))`

const STATIC = {
  nodesDraggable: false,
  nodesConnectable: false,
  elementsSelectable: false,
  nodesFocusable: false,
  edgesFocusable: false,
  zoomOnScroll: false,
  zoomOnDoubleClick: false,
  preventScrolling: false,
  minZoom: 0.1,
  maxZoom: 2,
  colorMode: 'dark',
  proOptions: { hideAttribution: true },
} as const

const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches

function Flow({ tree, variant, names }: { tree: TreeNode; variant: Variant; names: FlowNames }) {
  // built once: a new tree or language remounts Flow (see the key below) and lays it out again
  const [initial] = useState(() => toFlow(tree, names, variant === 'stage'))
  const [nodes, setNodes, onNodesChange] = useNodesState(initial.nodes)
  const updateInternals = useUpdateNodeInternals()
  const measured = useNodesInitialized()
  const { getNodes, fitView } = useReactFlow<Node<AutomationData>>()
  const frame = useRef<HTMLDivElement>(null)
  const [extent, setExtent] = useState<{ width: number; height: number; wires: Wire[] } | null>(null)
  const [frameWidth, setFrameWidth] = useState(0)
  const [mouse] = useState(finePointer)
  // a touch drag scrolls the page until the reader zooms in; then it pans the tree
  const [zoomedIn, setZoomedIn] = useState(false)
  const fitted = useRef(1)

  useEffect(() => {
    if (!measured || extent) return
    const { placed, wires, width, height } = place(getNodes(), initial.edges, initial.depth, variant === 'stage')
    setNodes(placed)
    // the layout needs React Flow's DOM measurements, so it can only run after they land
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setExtent({ width, height, wires })
  }, [measured, extent, getNodes, setNodes, initial, variant])

  // the frame's width drives the figure's zoom and height
  useEffect(() => {
    const el = frame.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setFrameWidth(Math.round(e.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const { padding, readable } = FIT[variant]
  const zoom = extent && frameWidth ? Math.min(1.2, frameWidth / (1 + 2 * padding) / Math.max(1, extent.width)) : 1
  const crowded = variant === 'figure' && zoom < readable
  const height = extent ? Math.round(Math.min(MAX_H, Math.max(MIN_H, extent.height * zoom * (1 + 2 * padding)))) : MIN_H

  // a memory that swapped its pins moved its handles: React Flow re-reads them before the wires are drawn
  useEffect(() => {
    if (extent) updateInternals(nodes.filter((n) => n.data.flip).map((n) => n.id))
  }, [extent, nodes, updateInternals])

  // fit once laid out, and again whenever the frame changes size
  useEffect(() => {
    if (!extent) return
    const raf = requestAnimationFrame(() => {
      fitView({ padding, maxZoom: 1.2, minZoom: 0.1 }).then(() => setZoomedIn(false))
    })
    return () => cancelAnimationFrame(raf)
  }, [extent, frameWidth, height, fitView, padding])

  const flow = (
    <ReactFlow
      nodes={nodes}
      edges={extent?.wires ?? initial.edges}
      edgeTypes={EDGE_TYPES}
      onNodesChange={onNodesChange}
      nodeTypes={NODE_TYPES}
      panOnDrag={crowded && (mouse || zoomedIn)}
      onMoveEnd={(event, viewport) => {
        if (!event) fitted.current = viewport.zoom
        else setZoomedIn(viewport.zoom > fitted.current * 1.05)
      }}
      panOnScroll={false}
      zoomOnPinch={variant === 'figure'}
      className={cn('transition-opacity duration-200', extent ? 'opacity-100' : 'opacity-0')}
      style={variant === 'figure' ? { background: 'hsl(var(--background))' } : undefined}
      {...STATIC}
    >
      <Background variant={BackgroundVariant.Dots} gap={16} size={1} />
      {crowded && (
        <>
          <Controls
            showInteractive={false}
            className="!shadow-md [&>button>svg]:!fill-foreground [&>button]:!border-border [&>button]:!bg-background"
          />
          <MiniMap nodeColor={miniColor} nodeStrokeWidth={3} zoomable pannable className="!h-16 !w-24 !bg-muted/50 max-sm:!hidden [&>svg]:!h-16 [&>svg]:!w-24" />
        </>
      )}
    </ReactFlow>
  )

  if (variant === 'stage')
    return (
      <div ref={frame} className="h-full w-full">
        {flow}
      </div>
    )
  return (
    <div ref={frame} className="relative w-full" style={{ height }}>
      <div className="absolute inset-0 overflow-hidden rounded-lg border border-border">{flow}</div>
    </div>
  )
}

// a stable key per tree object, so a new tree remounts the flow
const treeKeys = new WeakMap<TreeNode, number>()
let treeCount = 0
const keyOf = (tree: TreeNode) => {
  if (!treeKeys.has(tree)) treeKeys.set(tree, treeCount++)
  return treeKeys.get(tree)
}

export default function AutomationFlow({ tree, variant = 'figure' }: { tree: TreeNode; variant?: Variant }) {
  const { locale } = useLocale()
  return (
    <ReactFlowProvider>
      <Flow key={`${locale}-${keyOf(tree)}`} tree={tree} variant={variant} names={flowNames(locale)} />
    </ReactFlowProvider>
  )
}
