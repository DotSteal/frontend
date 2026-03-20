'use client'

import { useState, useEffect } from 'react'

interface GamePhaseTimerProps {
  phase: number
  commitDeadline: number
  revealDeadline: number
}

export function GamePhaseTimer({
  phase,
  commitDeadline,
  revealDeadline,
}: GamePhaseTimerProps) {
  const [now, setNow] = useState(Math.floor(Date.now() / 1000))

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Math.floor(Date.now() / 1000))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const deadline = phase === 1 ? commitDeadline : revealDeadline
  const remaining = deadline - now
  const expired = remaining <= 0

  const minutes = Math.floor(Math.abs(remaining) / 60)
  const seconds = Math.abs(remaining) % 60

  const label = phase === 1 ? 'Commit' : 'Reveal'
  const color = phase === 1 ? 'text-blue-400' : 'text-purple-400'
  const bgColor = phase === 1 ? 'border-blue-500/30' : 'border-purple-500/30'

  return (
    <div className={`card border ${bgColor} text-center`}>
      <p className="text-zinc-400 text-sm mb-2">
        {label} Phase {expired ? 'Ended' : 'Deadline'}
      </p>
      {expired ? (
        <div>
          <p className="text-red-400 font-bold text-xl">Deadline Passed!</p>
          <p className="text-zinc-500 text-sm mt-1">
            {minutes}m {seconds.toString().padStart(2, '0')}s ago
          </p>
        </div>
      ) : (
        <div>
          <p className={`${color} font-bold text-3xl font-mono`}>
            {minutes}:{seconds.toString().padStart(2, '0')}
          </p>
          <p className="text-zinc-500 text-sm mt-1">remaining</p>
        </div>
      )}
    </div>
  )
}
