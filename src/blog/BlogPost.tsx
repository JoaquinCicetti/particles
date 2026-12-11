import { useIntl } from 'react-intl'
import { Link, useParams } from 'react-router'
import { useLocale } from '../i18n/I18nProvider'
import { M } from '../i18n/messages'
import { blogPostPath, SITE_PATHS } from '../lib/route'
import PageShell from '../site/PageShell'
import ContactBand from '../site/ContactBand'
import { NotFoundRoute } from '../legal/LegalPage'
import BlogCard, { PostMeta } from './BlogCard'
import BoardFigure from './Board'
import TemplateFigure from './TemplateFigure'
import { ChartFigure, RuleTree, Steps, TableFigure } from './figures'
import { figureNames, neighbours, postBySlug, type Block, type FigureNames } from './posts'

function BlockView({ block, names }: { block: Block; names: FigureNames }) {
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
  if ('tree' in block) return <RuleTree tree={block.tree} caption={block.caption} />
  if ('template' in block) return <TemplateFigure form={block.template} caption={block.caption} />
  if ('board' in block) return <BoardFigure board={block.board} caption={block.caption} note={names.illustrative} />
  if ('chart' in block) return <ChartFigure kind={block.chart} labels={block.labels} caption={block.caption} />
  if ('table' in block) return <TableFigure head={block.table.head} rows={block.table.rows} />
  if ('steps' in block) return <Steps steps={block.steps} />
  return (
    <ul>
      {block.ul.map((li) => (
        <li key={li}>{li}</li>
      ))}
    </ul>
  )
}

/** /blog/:slug — one note in a reading column, then the notes published before and after it. */
export default function BlogPost() {
  const t = useIntl().formatMessage
  const { locale } = useLocale()
  const { slug = '' } = useParams()
  const post = postBySlug(locale, slug)
  if (!post) return <NotFoundRoute />
  const { prev, next } = neighbours(locale, post.slug)
  const names = figureNames(locale)
  const before = post.before ? postBySlug(locale, post.before) : undefined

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
          {before && (
            <aside className="blog-before">
              <p>{t(M.blogBefore)}</p>
              <Link className="more" to={blogPostPath(before.slug)}>
                <span>{before.title}</span>
                <span aria-hidden>→</span>
              </Link>
            </aside>
          )}
        </header>
        <div className="blog-body">
          {post.body.map((b, i) => (
            <BlockView key={i} block={b} names={names} />
          ))}
        </div>
        <p className="metric-note blog-source">{t(M.blogSource)}</p>

        {(prev || next) && (
          <nav className="blog-next" aria-label={t(M.blogNext)}>
            <span className="metric-label">{t(M.blogNext)}</span>
            <div className="blog-pair">
              {prev && <BlogCard post={prev} eyebrow={`← ${t(M.blogPrevious)}`} />}
              {next && <BlogCard post={next} eyebrow={`${t(M.blogFollowing)} →`} />}
            </div>
          </nav>
        )}
      </article>
      <ContactBand />
    </PageShell>
  )
}
