'use client'

interface Player {
  addr: string
  commitment: string
  number: number
  committed: boolean
  revealed: boolean
}

interface PlayerListProps {
  players: readonly Player[]
  phase: number
}

export function PlayerList({ players, phase }: PlayerListProps) {
  if (players.length === 0) {
    return (
      <div className="card">
        <h2 className="text-xl font-bold text-white mb-4">Players</h2>
        <p className="text-zinc-500">No players yet.</p>
      </div>
    )
  }

  return (
    <div className="card">
      <h2 className="text-xl font-bold text-white mb-4">
        Players ({players.length})
      </h2>
      <div className="space-y-3">
        {players.map((player, i) => (
          <div
            key={player.addr}
            className="flex items-center justify-between py-3 px-4 bg-dot-bg rounded-lg border border-dot-border"
          >
            <div className="flex items-center gap-3">
              <span className="text-zinc-600 text-sm font-mono w-6">
                #{i + 1}
              </span>
              <span className="text-zinc-200 font-mono text-sm">
                {player.addr.slice(0, 6)}...{player.addr.slice(-4)}
              </span>
            </div>

            <div className="flex items-center gap-4">
              {/* Committed status */}
              <div className="flex items-center gap-1.5">
                <span className="text-zinc-500 text-xs">Committed</span>
                {player.committed ? (
                  <span className="text-green-400 text-sm">&#10003;</span>
                ) : (
                  <span className="text-zinc-600 text-sm">&#8212;</span>
                )}
              </div>

              {/* Revealed status */}
              <div className="flex items-center gap-1.5">
                <span className="text-zinc-500 text-xs">Revealed</span>
                {player.revealed ? (
                  <span className="text-green-400 text-sm">&#10003;</span>
                ) : (
                  <span className="text-zinc-600 text-sm">&#8212;</span>
                )}
              </div>

              {/* Show number only after game ends */}
              {phase >= 3 && player.revealed && (
                <div className="flex items-center gap-1.5">
                  <span className="text-zinc-500 text-xs">Number</span>
                  <span className="text-dot-pink font-bold">
                    {player.number}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
