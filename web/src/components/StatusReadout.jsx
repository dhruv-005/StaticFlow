import React, { useState, useEffect } from 'react'

export default function StatusReadout() {
  const [status, setStatus] = useState('CHECKING')

  useEffect(() => {
    const timer = setTimeout(() => {
      setStatus('LIVE // ZeroGPU')
    }, 800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="hidden md:flex items-center gap-2 px-2.5 py-1 rounded-full border border-line bg-panel text-[11px] font-mono">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-volt opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-volt"></span>
      </span>
      <span className="text-dim">ENGINE:</span>
      <span className="text-volt font-semibold">{status}</span>
    </div>
  )
}
