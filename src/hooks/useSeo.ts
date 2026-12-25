import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SITE_URL, notFoundSeo, seo } from '@/data/seo'

const set = (selector: string, attr: string, value: string) =>
  document.head.querySelector(selector)?.setAttribute(attr, value)

/** Keeps title, description, canonical and social tags in step with the route. */
export function useSeo() {
  const { pathname } = useLocation()
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    const known = seo[path]
    const { title, description } = known ?? notFoundSeo
    document.title = title
    set('meta[name="description"]', 'content', description)
    for (const p of ['meta[property="og:', 'meta[name="twitter:']) {
      set(`${p}title"]`, 'content', title)
      set(`${p}description"]`, 'content', description)
    }
    set('meta[property="og:url"]', 'content', SITE_URL + path)
    set('link[rel="canonical"]', 'href', SITE_URL + path)

    let robots = document.head.querySelector('meta[name="robots"]')
    if (known) robots?.remove()
    else if (!robots) {
      robots = document.createElement('meta')
      robots.setAttribute('name', 'robots')
      robots.setAttribute('content', 'noindex')
      document.head.append(robots)
    }
  }, [pathname])
}
