import { useIntl } from 'react-intl'
import { useLocale } from '../i18n/I18nProvider'
import { M } from '../i18n/messages'
import PageShell from '../site/PageShell'
import ContactBand from '../site/ContactBand'
import BlogCard from './BlogCard'
import { postsFor } from './posts'

/** /blog — every note, newest first. */
export default function BlogIndex() {
  const t = useIntl().formatMessage
  const { locale } = useLocale()
  const posts = postsFor(locale)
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
