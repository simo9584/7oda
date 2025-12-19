"use client"

import { useState } from "react"

interface LiveCounterProps {
  initialCount: number
  label: string
}

export function LiveCounter({ initialCount, label }: LiveCounterProps) {
  const [displayValue, setDisplayValue] = useState(initialCount)

  // Simulate live updates
  const interval = setInterval(() => {
    const randomIncrease = Math.floor(Math.random() * 3) + 1
    setDisplayValue(displayValue + randomIncrease)
  }, 3000)

  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
        {displayValue.toLocaleString("ar-EG")}
      </div>
      <div className="text-sm text-muted-foreground mt-1">{label}</div>
    </div>
  )
}
