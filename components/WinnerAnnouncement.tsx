'use client'

import { formatEther } from 'viem'

interface Player {
  addr: string
  commitment: string
  number: number
  committed: boolean
  revealed: boolean
}

interface Game {
  id: bigint
  creator: string
  depositAmount: bigint
  phase: number
  commitDeadline: bigint
  revealDeadline: bigint
  targetNumber: bigint
  winner: string
  pot: bigint
  playerCount: bigint
  commitCount: bigint
  revealCount: bigint
  maxPlayers: number
}

interface WinnerAnnouncementProps {
  game: Game
  players: readonly Player[]
}

export function WinnerAnnouncement({ game, players }: WinnerAnnouncementProps) {
  const target = Number(game.targetNumber)
  const winnerAddr = game.winner
  const prize = (game.pot * BigInt(98)) / BigInt(100)

  const revealedPlayers = players
    .filter((p) => p.revealed)
    .map((p) => ({
      ...p,
      distance: Math.abs(p.number - target),
      isWinner: p.addr.toLowerCase() === winnerAddr.toLowerCase(),
    }))
    .sort((a, b) => a.distance - b.distance)

  return (
    <div className="card">
      <div className="text-center mb-8">
        <p className="text-zinc-400 text-sm uppercase tracking-wider mb-2">
          VRF Target Number
        </p>
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-dot-pink/20 border-2 border-dot-pink">
          <span className="text-dot-pink font-bold text-3xl">{target}</span>
        </div>
      </div>

      <div className="text-center mb-8">
        <p className="text-zinc-400 text-sm mb-1">Winner</p>
        <p className="text-white font-mono text-lg">
          {winnerAddr.slice(0, 6)}...{winnerAddr.slice(-4)}
        </p>
        <p className="text-dot-pink font-bold text-2xl mt-1">
          {formatEther(prize)} PAS
        </p>
      </div>

      {revealedPlayers.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-zinc-400 mb-3 uppercase tracking-wider">
            Results
          </h3>
          <div className="space-y-2">
            {revealedPlayers.map((p, i) => (
              <div
                key={p.addr}
                className={`flex items-center justify-between py-3 px-4 rounded-lg border ${
                  p.isWinner
                    ? 'bg-dot-pink/10 border-dot-pink/40'
                    : 'bg-dot-bg border-dot-border'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`text-sm font-bold w-6 ${
                      p.isWinner ? 'text-dot-pink' : 'text-zinc-500'
                    }`}
                  >
                    #{i + 1}
                  </span>
                  <span className="text-zinc-200 font-mono text-sm">
                    {p.addr.slice(0, 6)}...{p.addr.slice(-4)}
                  </span>
                  {p.isWinner && (
                    <span className="text-xs bg-dot-pink/20 text-dot-pink px-2 py-0.5 rounded-full font-medium">
                      WINNER
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-zinc-300">
                    Picked: <span className="font-bold">{p.number}</span>
                  </span>
                  <span className="text-zinc-500">
                    Distance: <span className="font-bold">{p.distance}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>

          {players.some((p) => !p.revealed && p.committed) && (
            <p className="text-zinc-600 text-xs mt-4 text-center">
              Some players did not reveal and forfeited their deposit.
            </p>
          )}
        </div>
      )}
    </div>
  )
}
