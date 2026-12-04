import type { ReactNode } from 'react'

interface SectionHeaderProps {
  badge?: ReactNode
  title: string | ReactNode
  subtitle?: string
  watermark?: string
}

export default function SectionHeader({ badge, title, subtitle, watermark }: SectionHeaderProps) {
  return (
    <div className="section-header">
      {watermark && <span className="section-watermark" aria-hidden="true">{watermark}</span>}
      {badge}
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  )
}
