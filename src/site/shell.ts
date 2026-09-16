import { createContext, useContext, useEffect } from 'react'

/** Provided by PageShell: opens the page's contact dialog. */
export const ContactCtx = createContext<() => void>(() => {})

/** Opens the page's contact dialog; every ContactCta inside a PageShell uses it. */
export const useContact = () => useContext(ContactCtx)

/** The tab title and the description search engines show, restored on leave. */
export function useDocMeta(title: string, description?: string) {
  useEffect(() => {
    const prev = document.title
    document.title = title
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const prevDesc = meta?.content
    if (meta && description) meta.content = description
    return () => {
      document.title = prev
      if (meta && prevDesc !== undefined) meta.content = prevDesc
    }
  }, [title, description])
}
