export default function TerminalWindow({ title = 'staticflow', children, className = '' }) {
  return (
    <div className={`rounded-xl border border-line bg-panel overflow-hidden ${className}`}>
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
        <div className="w-3 h-3 rounded-full bg-[#FF5F57]/60" />
        <div className="w-3 h-3 rounded-full bg-[#FEBC2E]/60" />
        <div className="w-3 h-3 rounded-full bg-[#28C840]/60" />
        <span className="ml-2 font-mono text-xs text-dim">{title}</span>
      </div>
      <div className="font-mono text-sm text-ink/90 p-4 overflow-x-auto">
        {children}
        <span className="cursor-blink text-volt ml-1">▊</span>
      </div>
    </div>
  )
}