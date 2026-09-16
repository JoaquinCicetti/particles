import { useIntl } from 'react-intl'
import { Link } from 'react-router'
import { M } from '../i18n/messages'
import { blogPostPath } from '../lib/route'
import type { Post } from './posts'

/** The date and reading time of a post, in the page's language. */
export function PostMeta({ post }: { post: Post }) {
  const intl = useIntl()
  return (
    <span className="blog-meta">
      <time dateTime={post.date}>{intl.formatDate(new Date(`${post.date}T12:00:00`), { day: 'numeric', month: 'short', year: 'numeric' })}</time>
      <span>{intl.formatMessage(M.blogMinutes, { n: post.minutes })}</span>
    </span>
  )
}

/** A post in a list: meta, title, lede, the way in. The whole card is the link. */
export default function BlogCard({ post }: { post: Post }) {
  const t = useIntl().formatMessage
  return (
    <Link className="panel blog-card" to={blogPostPath(post.slug)} data-reveal>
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
