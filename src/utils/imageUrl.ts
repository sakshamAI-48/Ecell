/**
 * Optimizes external ImageKit CDN URLs cleanly with responsive width,
 * automatic modern format negotiation (WebP/AVIF, converts HEIF), and q-82 compression.
 */
export function optimizeImageUrl(url?: string, width = 640): string {
  if (!url) return ''
  if (!url.includes('ik.imagekit.io') || url.includes('tr=')) return url
  const base = url.split('?')[0]
  return `${base}?tr=w-${width},f-auto,q-82`
}
