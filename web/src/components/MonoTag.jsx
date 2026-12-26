export default function MonoTag({ children, variant = 'default', className = '' }) {
  const styles = variant === 'live'
    ? 'border-volt/40 text-volt'
    : 'border-line text-mute'
  return (
    <span className={`inline-flex items-center font-mono text-[11px] uppercase tracking-widest border rounded-sm px-2 py-0.5 ${styles} ${className}`}>
      {children}
    </span>
  )
}