import React from 'react'

export function Blueprint({ children, className = '', ...props }) {
  return (
    <div
      className={`relative bg-panel/60 border border-line rounded overflow-hidden ${className}`}
      style={{ backgroundImage: 'radial-gradient(var(--dot) 1px, transparent 1px)', backgroundSize: '24px 24px' }}
      {...props}
    >
      {children}
    </div>
  )
}
export default Blueprint
