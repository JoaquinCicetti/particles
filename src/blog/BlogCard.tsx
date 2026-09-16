import { useIntl } from 'react-intl'
import { Link } from 'react-router'
import { M } from '../i18n/messages'
import { blogPostPath } from '../lib/route'
import { LEVELS, type Level, type Post } from './posts'

/** A note's level: three steps, as many lit as it demands, and its name. */
export function LevelMark({ level }: { level: Level }) {
  const t = useIntl().formatMessage
  const rank = LEVELS.indexOf(level)
  return (
    <span className={`blog-level is-${level}`}>
      <span className="blog-level-steps" aria-hidden>
        {LEVELS.map((l, i) => (
          <i key={l} className={i <= rank ? 'is-on' : undefined} />
        ))}
      </span>
      {t(M.blogLevel, { level })}
    </span>
  )
}

/** The level, date and reading time of a post, in the page's language. */
export function PostMeta({ post }: { post: Post }) {
  const intl = useIntl()
  return (
    <span className="blog-meta">
      <LevelMark level={post.level} />
      <time dateTime={post.date}>{intl.formatDate(new Date(`${post.date}T12:00:00`), { day: 'numeric', month: 'short', year: 'numeric' })}</time>
      <span>{intl.formatMessage(M.blogMinutes, { n: post.minutes })}</span>
    </span>
  )
}

/** A post in a list: an optional eyebrow (previous / next), meta, title, lede, the way in. The whole card is the link. */
export default function BlogCard({ post, eyebrow }: { post: Post; eyebrow?: string }) {
  const t = useIntl().formatMessage
  return (
    <Link className="panel blog-card" to={blogPostPath(post.slug)} data-reveal>
      {eyebrow && <span className="blog-card-eyebrow">{eyebrow}</span>}
      <PostMeta post={post} />
      <h3>{post.title}</h3>
      <p>{post.lede}</p>
      <span className="more">
        <span>{t(M.blogRead)}</span>
        <span aria-hidden>→</span>
      </span>
    </Link>
  )
}
