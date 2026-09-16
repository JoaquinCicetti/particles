import { useIntl } from 'react-intl'
import type { Qa } from './faq'

/** One list of questions, each folding open. */
export default function FaqList({ items }: { items: Qa[] }) {
  const t = useIntl().formatMessage
  return (
    <div className="hw-faq">
      {items.map((f) => (
        <details key={f.q.id}>
          <summary>
            <span>{t(f.q)}</span>
            <i aria-hidden>+</i>
          </summary>
          <p>{t(f.a)}</p>
        </details>
      ))}
    </div>
  )
}
