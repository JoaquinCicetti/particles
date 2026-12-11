import { FormattedMessage, useIntl } from 'react-intl'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { S } from '../i18n/messages'

/**
 * 13 — an illustrative MCP session: two questions, the assistant's answers
 * with the reads it made as badges, and the confirmation the manual says it
 * asks for before touching the hardware.
 */
export default function McpChat() {
  const t = useIntl().formatMessage
  return (
    <Card className="sw-chat">
      <header className="sw-chat-head">
        <i className="sw-live-dot" aria-hidden />
        <span>{t(S.mcpSession)}</span>
      </header>
      <div className="sw-chat-body">
        <div className="sw-msg sw-msg-user">{t(S.mcpU1)}</div>
        <div className="sw-msg sw-msg-agent">
          {t(S.mcpA1)}
          <div className="sw-chat-tools">
            <Badge variant="outline" className="sw-tool">
              {t(S.mcpTool1)}
            </Badge>
            <Badge variant="outline" className="sw-tool">
              {t(S.mcpTool2)}
            </Badge>
            <Badge variant="outline" className="sw-tool">
              {t(S.mcpTool3)}
            </Badge>
          </div>
        </div>
        <div className="sw-msg sw-msg-user">{t(S.mcpU2)}</div>
        <div className="sw-msg sw-msg-agent">
          <FormattedMessage {...S.mcpA2} values={{ accent: (c) => <span className="sw-accent">{c}</span> }} />
          <div className="sw-chat-actions sw-dz">
            <Button size="sm" className="sw-btn sw-btn-primary" tabIndex={-1}>
              {t(S.mcpReview)}
            </Button>
            <Button variant="outline" size="sm" className="sw-btn" tabIndex={-1}>
              {t(S.mcpDiscard)}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
