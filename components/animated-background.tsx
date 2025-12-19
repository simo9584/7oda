"use client"

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Static Gradient Orbs */}
      <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -left-20 bottom-20 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      <div className="absolute right-1/3 top-1/3 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" />
    </div>
  )
}
