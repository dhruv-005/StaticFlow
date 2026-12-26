export default function Blueprint() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <div className="absolute inset-0" style={{
        backgroundImage: 'linear-gradient(rgba(27,36,41,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(27,36,41,0.5) 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }} />
      <div className="absolute w-[600px] h-[600px] top-[20%] left-[70%] rounded-full" style={{
        background: 'radial-gradient(circle, rgba(0,229,199,0.06) 0%, transparent 70%)'
      }} />
    </div>
  )
}