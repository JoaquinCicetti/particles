import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useIntl } from 'react-intl'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { prefersReducedMotion } from '../../hardware/scroll'
import { S } from '../i18n/messages'
import { useNear } from '../useNear'

const RuleCanvas = lazy(() => import('../flow').then((m) => ({ default: m.RuleCanvas })))

type Phase = 'typing' | 'thinking' | 'reply' | 'editor'

const TYPE_MS = 34
const THINK_MS = 1600
const REPLY_MS = 2000
const HOLD_MS = 8000

/**
 * 11 — the advanced automation editor, played as the manual describes it:
 * the rule is dictated to the Agente in plain language, the agent thinks
 * and answers, the Editor tab opens and the tree it built appears node by
 * node. Loops while the section is in view; static on the Editor under
 * reduced motion.
 */
export default function RuleEditorMock() {
  const t = useIntl().formatMessage
  const ref = useRef<HTMLDivElement>(null)
  const near = useNear(ref)
  const [reduced] = useState(prefersReducedMotion)
  const prompt = t(S.rulesPrompt)
  const [phase, setPhase] = useState<Phase>(reduced ? 'editor' : 'typing')
  const [typed, setTyped] = useState(reduced ? prompt.length : 0)

  useEffect(() => {
    if (!near || reduced) return
    let timer = 0
    let alive = true
    const run = () => {
      if (!alive) return
      setPhase('typing')
      setTyped(0)
      let i = 0
      const tick = () => {
        if (!alive) return
        i += 1
        setTyped(i)
        if (i < prompt.length) timer = window.setTimeout(tick, TYPE_MS)
        else {
          timer = window.setTimeout(() => {
            setPhase('thinking')
            timer = window.setTimeout(() => {
              setPhase('reply')
              timer = window.setTimeout(() => {
                setPhase('editor')
                timer = window.setTimeout(run, HOLD_MS)
              }, REPLY_MS)
            }, THINK_MS)
          }, 500)
        }
      }
      timer = window.setTimeout(tick, 600)
    }
    run()
    return () => {
      alive = false
      window.clearTimeout(timer)
    }
  }, [near, reduced, prompt])

  const editor = phase === 'editor'

  return (
    <div className="sw-dz sw-app sw-app-col" ref={ref}>
      <Tabs value={editor ? 'editor' : 'agent'} className="sw-tabs">
        <TabsList className="sw-tabs-list">
          <TabsTrigger value="agent" tabIndex={-1}>
            {t(S.rulesTabAgent)}
          </TabsTrigger>
          <TabsTrigger value="editor" tabIndex={-1}>
            {t(S.rulesTabEditor)}
          </TabsTrigger>
          <TabsTrigger value="sim" tabIndex={-1}>
            {t(S.rulesTabSim)}
          </TabsTrigger>
        </TabsList>
      </Tabs>
      <div className="sw-flow-frame sw-flow-frame-fixed">
        {editor ? (
          <>
            {near ? (
              <Suspense fallback={<div className="sw-flow sw-flow-rules" />}>
                <RuleCanvas />
              </Suspense>
            ) : (
              <div className="sw-flow sw-flow-rules" />
            )}
            <div className="sw-memory">
              <small>{t(S.rulesMemory)}</small>
              <Progress value={23} className="sw-progress" />
            </div>
          </>
        ) : (
          <div className="sw-agent">
            <div className="sw-msg sw-msg-user sw-agent-user">
              {prompt.slice(0, typed)}
              {phase === 'typing' && <i className="sw-caret" aria-hidden />}
            </div>
            {phase === 'thinking' && (
              <div className="sw-msg sw-msg-agent sw-agent-think" aria-label="…">
                <i />
                <i />
                <i />
              </div>
            )}
            {phase === 'reply' && <div className="sw-msg sw-msg-agent sw-agent-reply">{t(S.rulesReply)}</div>}
          </div>
        )}
      </div>
      <footer className="sw-bar sw-bar-foot">
        <Button size="sm" className="sw-btn sw-btn-primary" tabIndex={-1}>
          {t(S.rulesPublish)}
        </Button>
        <Button variant="outline" size="sm" className="sw-btn" tabIndex={-1}>
          {t(S.rulesSimulate)}
        </Button>
      </footer>
    </div>
  )
}
