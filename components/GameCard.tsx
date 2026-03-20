'use client'

import Link from 'next/link'
import { formatEther } from 'viem'
import { useReadContract } from 'wagmi'
import { CONTRACT_ADDRESS, DOTSTEAL_ABI } from '@/lib/contract'

const PHASE_LABELS = ['WAITING', 'COMMIT', 'REVEAL', 'ENDED', 'CANCELLED'] as const
const PHASE_COLORS: Record<number, string> = {
  0: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  1: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  2: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  3: 'bg-green-500/20 text-green-400 border-green-500/30',
  4: 'bg-red-500/20 text-red-400 border-red-500/30',
}

export function GameCard({ gameId }: { gameId: bigint }) {
  const { data: game } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: DOTSTEAL_ABI,
    functionName: 'getGame',
    args: [gameId],
    query: { refetchInterval: 10000 },
  })

  if (!game) {
    return (
      <div className="card-hover animate-pulse">
        <div className="h-4 bg-dot-border rounded w-1/3 mb-4" />
        <div className="h-6 bg-dot-border rounded w-1/2 mb-2" />
        <div className="h-4 bg-dot-border rounded w-2/3" />
      </div>
    )
  }

  // Skip empty/uninitialized games
  if (game.creator === '0x0000000000000000000000000000000000000000') {
    return null
  }

  const phase = Number(game.phase)
  const displayId = Number(gameId) + 1 // Human-friendly: Game #1, #2, etc.

  return (
    <Link href={`/game/${gameId.toString()}`}>
      <div className="card-hover cursor-pointer">
        <div className="flex items-center justify-between mb-4">
          <span className="text-zinc-400 text-sm font-medium">
            Game #{displayId}
          </span>
          <span
            className={`phase-badge border ${PHASE_COLORS[phase] ?? ''}`}
          >
            {PHASE_LABELS[phase] ?? 'UNKNOWN'}
          </span>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-zinc-500 text-sm">Deposit</span>
            <span className="text-white font-medium text-sm">
              {formatEther(game.depositAmount)} PAS
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500 text-sm">Players</span>
            <span className="text-white font-medium text-sm">
              {Number(game.playerCount)}/{Number(game.maxPlayers)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500 text-sm">Pot</span>
            <span className="text-dot-pink font-bold text-sm">
              {formatEther(game.pot)} PAS
            </span>
          </div>
          <div className="pt-2 border-t border-dot-border">
            <span className="text-zinc-600 text-xs font-mono">
              by {game.creator.slice(0, 6)}...{game.creator.slice(-4)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
