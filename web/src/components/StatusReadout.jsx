export default function StatusReadout() {
  return (
    <div className="inline-flex items-center gap-2 font-mono text-xs">
      <span className="w-2 h-2 rounded-full bg-volt animate-pulse" />
      <span className="text-dim">ENGINE</span>
      <span className="text-ink">● NEMOTRON-70B</span>
      <span className="text-dim">·</span>
      <span className="text-mute">$0/FOREVER</span>
    </div>
  )
}