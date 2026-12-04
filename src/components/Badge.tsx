import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'glow' | 'primary' | 'success'
  icon?: ReactNode
  className?: string
}

export default function Badge({
  children,
  variant = 'glow',
  icon,
  className = '',
}: BadgeProps) {
  return (
    <span className={`badge badge-${variant} ${className}`}>
      {icon}
      {children}
    </span>
  )
}
