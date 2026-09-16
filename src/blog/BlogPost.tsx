import { useIntl } from 'react-intl'
import { Link, useParams } from 'react-router'
import { useLocale } from '../i18n/I18nProvider'
import { M } from '../i18n/messages'
import { SITE_PATHS } from '../lib/route'
import PageShell from '../site/PageShell'
import ContactBand from '../site/ContactBand'
import { NotFoundRoute } from '../legal/LegalPage'
import BlogCard, { PostMeta } from './BlogCard'
import { postBySlug, postsFor, type Block } from './posts'

function BlockView({ block }: { block: Block }) {
  if ('h' in block) return <h2>{block.h}</h2>
  if ('p' in block) return <p>{block.p}</p>
  if ('quote' in block)
    return (
      <blockquote>
        <p>{block.quote}</p>
      </blockquote>
    )
  if ('cta' in block)
    return (
      <p>
        <Link className="more" to={block.cta.to}>
          <span>{block.cta.label}</span>
          <span aria-hidden>→</span>
        </Link>
      </p>
    )
  return (
    <ul>
      {block.ul.map((li) => (
        <li key={li}>{li}</li>
      ))}
    </ul>
  )
}

/** /blog/:slug — one note in a reading column, then the other notes. */
export default function BlogPost() {
  const t = useIntl().formatMessage
  const { locale } = useLocale()
  const { slug = '' } = useParams()
  const post = postBySlug(locale, slug)
  if (!post) return <NotFoundRoute />
  const others = postsFor(locale).filter((p) => p.slug !== post.slug)

  return (
    <PageShell title={`${post.title} — Growcast`} description={post.lede}>
      <article className="blog-post">
        <Link className="more" to={SITE_PATHS.blog}>
          <span aria-hidden>←</span>
          <span>{t(M.blogBack)}</span>
        </Link>
        <header style={{ marginTop: '2rem' }}>
          <PostMeta post={post} />
          <h1 className="hw-h1">{post.title}</h1>
          <p className="hw-lede">{post.lede}</p>
        </header>
        <div className="blog-body">
          {post.body.map((b, i) => (
            <BlockView key={i} block={b} />
          ))}
        </div>
        <p className="metric-note blog-source">{t(M.blogSource)}</p>

        {others.length > 0 && (
          <aside className="blog-next">
            <span className="metric-label">{t(M.blogNext)}</span>
            <div className="blog-list">
              {others.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </aside>
        )}
      </article>
      <ContactBand />
    </PageShell>
  )
}
