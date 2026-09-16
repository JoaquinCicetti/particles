import { useIntl } from 'react-intl'
import { M } from '../i18n/messages'
import { HOME, NAV, onAnchorClick } from './nav'
import { useActiveSection } from './useActiveSection'
import { Glass } from './glass'

/**
 * Section index pinned left of the progress rail: the home's menu on a
 * desktop (a phone hides it and shows the menu button instead). Home is its
 * own chip above the list, since it is the 3D story rather than a section;
 * it reads like the items (label, line) so it never looks like a collapser. The active item follows the section in view, published by the
 * hooks — which publish `null` for the whole story, and that is exactly when
 * home is the one we are looking at. Chip and list are each a liquid-glass
 * pane (ui/glass) over the moving scene; on iOS, the previous frosted boxes.
 */
export default function SideNav() {
  const intl = useIntl()
  const active = useActiveSection()
  const atHome = active === null

  return (
    <nav className="sidenav" aria-label={intl.formatMessage(M.navMenu)}>
      <Glass className="sidenav-glass" radius={8}>
        <a
          href={`#${HOME.id}`}
          onClick={onAnchorClick}
          className={`sidenav-home${atHome ? ' is-active' : ''}`}
          aria-current={atHome ? 'location' : undefined}
        >
          <span>{intl.formatMessage(HOME.msg)}</span>
          <i aria-hidden />
        </a>
      </Glass>
      <Glass className="sidenav-glass sidenav-panel" radius={8}>
        {NAV.map((n) => {
          const isActive = active === n.id
          return (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={onAnchorClick}
              className={`sidenav-item${isActive ? ' is-active' : ''}`}
              aria-current={isActive ? 'location' : undefined}
            >
              <span>{intl.formatMessage(n.msg)}</span>
              <i aria-hidden />
            </a>
          )
        })}
      </Glass>
    </nav>
  )
}
