import React from 'react'
import { Link } from 'react-router-dom'

// A single reusable button that can render as a <button> or a <Link>
// depending on whether a `to` prop is supplied.
export default function Button({
  children,
  to,
  variant = 'primary',
  className = '',
  icon: Icon,
  ...props
}) {
  const base =
    variant === 'primary' ? 'btn-primary' : variant === 'secondary' ? 'btn-secondary' : 'btn-ghost'
  const classes = `${base} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes}>
        {Icon && <Icon size={18} />}
        {children}
      </Link>
    )
  }

  return (
    <button className={classes} {...props}>
      {Icon && <Icon size={18} />}
      {children}
    </button>
  )
}
