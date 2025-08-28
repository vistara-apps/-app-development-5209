import React from 'react'
import { cn } from '../../lib/utils'

export function Table({ className, ...props }) {
  return (
    <div className="overflow-x-auto">
      <table
        className={cn('w-full border-collapse', className)}
        {...props}
      />
    </div>
  )
}

export function TableHeader({ className, ...props }) {
  return (
    <thead className={cn('border-b border-gray-200', className)} {...props} />
  )
}

export function TableBody({ className, ...props }) {
  return (
    <tbody className={cn('divide-y divide-gray-200', className)} {...props} />
  )
}

export function TableRow({ className, ...props }) {
  return (
    <tr className={cn('hover:bg-bg/50 transition-colors', className)} {...props} />
  )
}

export function TableHead({ className, ...props }) {
  return (
    <th
      className={cn(
        'h-12 px-4 text-left align-middle font-medium text-text-secondary',
        'text-sm tracking-wide uppercase',
        className
      )}
      {...props}
    />
  )
}

export function TableCell({ className, ...props }) {
  return (
    <td
      className={cn('p-4 align-middle text-sm', className)}
      {...props}
    />
  )
}