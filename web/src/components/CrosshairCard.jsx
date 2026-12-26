export default function CrosshairCard({ className = '', children }) {
  return (
    <div className={`relative rounded-xl border border-line bg-panel p-6 ${className}`}>
      {['-top-[5px] -left-[5px]', '-top-[5px] -right-[5px]', '-bottom-[5px] -left-[5px]', '-bottom-[5px] -right-[5px]'].map((pos, i) => (
        <div key={i} className={`absolute w-2.5 h-2.5 ${pos} pointer-events-none`}>
          <div className="absolute w-full h-[1px] bg-volt/40 top-1/2" />
          <div className="absolute h-full w-[1px] bg-volt/40 left-1/2" />
        </div>
      ))}
      {children}
    </div>
  )
}