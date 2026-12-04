import { useEffect } from 'react'

interface SEOProps {
  title: string
  description?: string
}

const BASE_TITLE = 'E-Cell GCOEA — Team NEXORA'

/**
 * Sets dynamic document title and meta description per page.
 */
export function usePageSEO({ title, description }: SEOProps) {
  useEffect(() => {
    document.title = `${title} | ${BASE_TITLE}`

    if (description) {
      let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null
      if (meta) {
        meta.content = description
      } else {
        meta = document.createElement('meta')
        meta.name = 'description'
        meta.content = description
        document.head.appendChild(meta)
      }

      // OG description
      let ogDesc = document.querySelector('meta[property="og:description"]') as HTMLMetaElement | null
      if (ogDesc) ogDesc.content = description

      // OG title
      let ogTitle = document.querySelector('meta[property="og:title"]') as HTMLMetaElement | null
      if (ogTitle) ogTitle.content = `${title} | ${BASE_TITLE}`
    }

    return () => {
      document.title = `${BASE_TITLE} | Where Visionaries Rise`
    }
  }, [title, description])
}
