import { useState } from 'react'
import { useIntl } from 'react-intl'
import { useLocale } from '../i18n/I18nProvider'
import { M } from '../i18n/messages'
import PageShell from '../site/PageShell'
import ContactBand from '../site/ContactBand'
import BlogCard, { LevelMark } from './BlogCard'
import { LEVELS, postsFor, type Level } from './posts'

/** /blog — every note, from básico to avanzado, with a filter by level. */
export default function BlogIndex() {
  const t = useIntl().formatMessage
  const { locale } = useLocale()
  const all = postsFor(locale)
  const [level, setLevel] = useState<Level | null>(null)
  const posts = level ? all.filter((p) => p.level === level) : all
  return (
    <PageShell title={t(M.blogDocTitle)} description={t(M.blogLede)}>
      <header className="page-hero">
        <div className="page-hero-inner">
          <span className="kicker">{t(M.siteBlog)}</span>
          <h1 className="hw-h1">{t(M.blogTitle)}</h1>
          <p className="hw-lede">{t(M.blogLede)}</p>
        </div>
      </header>
      <section className="hw-section">
        <div className="hw-wrap">
          <div className="blog-levels" role="group" aria-label={t(M.blogLevelFilter)}>
            <button type="button" aria-pressed={level === null} onClick={() => setLevel(null)}>
              {t(M.blogLevelAll)}
            </button>
            {LEVELS.filter((l) => all.some((p) => p.level === l)).map((l) => (
              <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)}>
                <LevelMark level={l} />
              </button>
            ))}
          </div>
          <div className="blog-list">
            {posts.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
      <ContactBand />
    </PageShell>
  )
}
