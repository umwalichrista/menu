function AnimatedBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="pulse-dot absolute left-[10%] top-[20%] h-56 w-56 rounded-full bg-white/10 blur-3xl" />
      <div
        className="pulse-dot absolute right-[8%] top-[55%] h-72 w-72 rounded-full bg-white/10 blur-3xl"
        style={{ animationDelay: '0.7s' }}
      />
      <div
        className="pulse-dot absolute left-[40%] top-[70%] h-48 w-48 rounded-full bg-white/10 blur-3xl"
        style={{ animationDelay: '1.2s' }}
      />
    </div>
  )
}

export default AnimatedBackground
