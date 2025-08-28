import React from 'react'
import { cn } from '../../lib/utils'

const cardVariants = {
  default: 'bg-surface border border-gray-200',
  elevated: 'bg-surface shadow-card border-0'
}

export function Card({ children, variant = 'default', className, ...props }) {
  return (
    <div
      className={cn(
        'rounded-lg p-6',
        cardVariants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children, className, ...props }) {
  return (
    <div className={cn('mb-4', className)} {...props}>
      {children}
    </div>
  )
}

export function CardTitle({ children, className, ...props }) {
  return (
    <h3 className={cn('text-2xl font-semibold', className)} {...props}>
      {children}
    </h3>
  )
}

export function CardContent({ children, className, ...props }) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  )
}