import type { ReactNode } from 'react'

interface GlassCardProps {
  icon?: ReactNode
  title: string
  children: ReactNode
  className?: string
  onClick?: () => void
  numberWatermark?: string
}

export default function GlassCard({
  icon,
  title,
  children,
  className = '',
  onClick,
  numberWatermark,
}: GlassCardProps) {
  return (
    <div
      className={`glass-card ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
      {numberWatermark && <span className="card-num-watermark">{numberWatermark}</span>}
      {icon && <div className="glass-card-icon">{icon}</div>}
      <h3 className="glass-card-title">{title}</h3>
      <div className="glass-card-text">{children}</div>
    </div>
  )
}
