import { Link } from 'react-router-dom'

export default function VoltButton({ children, to, href, onClick, variant = 'primary', className = '', type = 'button' }) {
  const base = 'inline-flex items-center gap-2 font-mono text-[13px] uppercase tracking-widest rounded-lg px-5 py-2.5 border transition-colors duration-200 cursor-pointer'
  const styles = variant === 'primary'
    ? 'border-volt text-volt bg-transparent hover:bg-volt hover:text-void'
    : 'border-line text-mute hover:text-ink hover:border-dim'
  const classes = `${base} ${styles} ${className} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:ring-offset-void`

  if (to) return <Link to={to} className={classes} aria-label={typeof children === 'string' ? children : 'button'}>{children}</Link>
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={classes} aria-label={typeof children === 'string' ? children : 'button'}>{children}</a>
  return <button type={type} onClick={onClick} className={classes} aria-label={typeof children === 'string' ? children : 'button'}>{children}</button>
}
