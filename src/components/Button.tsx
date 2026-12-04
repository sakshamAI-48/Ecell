import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface ButtonProps {
  children: ReactNode
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  to?: string
  href?: string
  onClick?: () => void
  className?: string
  icon?: ReactNode
  id?: string
  type?: 'button' | 'submit' | 'reset'
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  className = '',
  icon,
  id,
  type = 'button',
}: ButtonProps) {
  const classes = `btn btn-${variant} ${size !== 'md' ? `btn-${size}` : ''} ${className}`.trim()

  const content = (
    <>
      {icon}
      {children}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} id={id}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        id={id}
      >
        {content}
      </a>
    )
  }

  return (
    <button className={classes} onClick={onClick} id={id} type={type}>
      {content}
    </button>
  )
}
