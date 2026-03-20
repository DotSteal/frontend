'use client'

import { useParams } from 'next/navigation'
import { formatEther } from 'viem'
import { useAccount, useReadContract, useWriteContract } from 'wagmi'
import { CONTRACT_ADDRESS, DOTSTEAL_ABI } from '@/lib/contract'
import { CommitForm } from '@/components/CommitForm'
import { RevealForm } from '@/components/RevealForm'
import { GamePhaseTimer } from '@/components/GamePhaseTimer'
import { PlayerList } from '@/components/PlayerList'
import { WinnerAnnouncement } from '@/components/WinnerAnnouncement'
import { JoinGame } from '@/components/JoinGame'

const PHASE_LABELS = ['WAITING', 'COMMIT', 'REVEAL', 'ENDED', 'CANCELLED'] as const
const PHASE_COLORS: Record<number, string> = {
  0: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  1: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  2: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  3: 'bg-green-500/20 text-green-400 border-green-500/30',
  4: 'bg-red-500/20 text-red-400 border-red-500/30',
}

export default function GamePage() {
  const params = useParams()
  const gameId = BigInt(params.id as string)
  const { address } = useAccount()
  const { writeContract } = useWriteContract()

  const { data: game, isLoading: gameLoading } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: DOTSTEAL_ABI,
    functionName: 'getGame',
    args: [gameId],
    query: { refetchInterval: 5000 },
  })

  const { data: players } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: DOTSTEAL_ABI,
    functionName: 'getPlayers',
    args: [gameId],
    query: { refetchInterval: 5000 },
  })

  if (gameLoading || !game) {
    return (
      <div className="text-center py-20">
        <div className="inline-block w-8 h-8 border-2 border-dot-pink border-t-transparent rounded-full animate-spin" />
        <p className="text-zinc-500 mt-4">Loading game...</p>
      </div>
    )
  }

  const phase = Number(game.phase)
  const isCreator = address?.toLowerCase() === game.creator.toLowerCase()
  const isPlayer = players?.some(
    (p) => p.addr.toLowerCase() === address?.toLowerCase()
  )
  const currentPlayer = players?.find(
    (p) => p.addr.toLowerCase() === address?.toLowerCase()
  )
  const now = Math.floor(Date.now() / 1000)
  const commitDeadlinePassed = Number(game.commitDeadline) > 0 && now > Number(game.commitDeadline)
  const revealDeadlinePassed = Number(game.revealDeadline) > 0 && now > Number(game.revealDeadline)

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-3xl font-bold text-white">Game #{Number(params.id) + 1}</h1>
            <span
              className={`phase-badge border ${PHASE_COLORS[phase] ?? ''}`}
            >
              {PHASE_LABELS[phase] ?? 'UNKNOWN'}
            </span>
          </div>
          <p className="text-zinc-500 text-sm">
            Created by{' '}
            <span className="text-zinc-300 font-mono">
              {game.creator.slice(0, 6)}...{game.creator.slice(-4)}
            </span>
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className={`grid grid-cols-2 ${phase >= 1 && phase <= 2 ? 'sm:grid-cols-4' : 'sm:grid-cols-3'} gap-4 mb-8`}>
        <div className="card text-center">
          <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">
            Deposit
          </p>
          <p className="text-white font-bold text-lg">
            {formatEther(game.depositAmount)} PAS
          </p>
        </div>
        <div className="card text-center">
          <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">
            Players
          </p>
          <p className="text-white font-bold text-lg">
            {Number(game.playerCount)}/{Number(game.maxPlayers)}
          </p>
        </div>
        <div className="card text-center">
          <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">
            Pot
          </p>
          <p className="text-dot-pink font-bold text-lg">
            {formatEther(game.pot)} PAS
          </p>
        </div>
        {phase >= 1 && phase <= 2 && (
          <div className="card text-center">
            <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">
              {phase === 1 ? 'Committed' : 'Revealed'}
            </p>
            <p className="text-white font-bold text-lg">
              {phase === 1
                ? `${Number(game.commitCount)}/${Number(game.playerCount)}`
                : `${Number(game.revealCount)}/${Number(game.commitCount)}`}
            </p>
          </div>
        )}
      </div>

      {/* Timer */}
      {(phase === 1 || phase === 2) && (
        <div className="mb-8">
          <GamePhaseTimer
            phase={phase}
            commitDeadline={Number(game.commitDeadline)}
            revealDeadline={Number(game.revealDeadline)}
          />
        </div>
      )}

      {/* Phase-specific actions */}
      <div className="mb-8">
        {phase === 0 && (
          <div className="card space-y-4">
            <h2 className="text-xl font-bold text-white">Waiting for Players</h2>
            <p className="text-zinc-400">
              {Number(game.playerCount) < 2
                ? 'Need at least 2 players to start.'
                : 'Waiting for more players or the creator to start the commit phase.'}
            </p>

            {!isPlayer && address && (
              <JoinGame
                gameId={gameId}
                depositAmount={game.depositAmount}
              />
            )}

            {isCreator && Number(game.playerCount) >= 2 && (
              <button
                onClick={() =>
                  writeContract({
                    address: CONTRACT_ADDRESS,
                    abi: DOTSTEAL_ABI,
                    functionName: 'startCommitPhase',
                    args: [gameId],
                  })
                }
                className="btn-primary w-full"
              >
                Start Commit Phase
              </button>
            )}
          </div>
        )}

        {phase === 1 && isPlayer && !currentPlayer?.committed && (
          <CommitForm gameId={gameId} />
        )}

        {phase === 1 && isPlayer && currentPlayer?.committed && (
          <div className="card text-center">
            <p className="text-green-400 font-medium">
              You have committed your number. Wait for the reveal phase.
            </p>
          </div>
        )}

        {phase === 1 && commitDeadlinePassed && (
          <button
            onClick={() =>
              writeContract({
                address: CONTRACT_ADDRESS,
                abi: DOTSTEAL_ABI,
                functionName: 'forceRevealPhase',
                args: [gameId],
              })
            }
            className="btn-secondary w-full mt-4"
          >
            Force Reveal Phase (deadline passed)
          </button>
        )}

        {phase === 2 && isPlayer && currentPlayer?.committed && !currentPlayer?.revealed && (
          <RevealForm gameId={gameId} />
        )}

        {phase === 2 && isPlayer && currentPlayer?.revealed && (
          <div className="card text-center">
            <p className="text-green-400 font-medium">
              You have revealed your number. Wait for the game to settle.
            </p>
          </div>
        )}

        {phase === 2 && revealDeadlinePassed && (
          <button
            onClick={() =>
              writeContract({
                address: CONTRACT_ADDRESS,
                abi: DOTSTEAL_ABI,
                functionName: 'forceSettle',
                args: [gameId],
              })
            }
            className="btn-secondary w-full mt-4"
          >
            Force Settle (deadline passed)
          </button>
        )}

        {phase === 3 && (
          <WinnerAnnouncement
            game={game}
            players={players ?? []}
          />
        )}

        {phase === 4 && (
          <div className="card text-center">
            <p className="text-red-400 font-bold text-lg">Game Cancelled</p>
            <p className="text-zinc-400 mt-2">
              This game was cancelled. Deposits have been refunded.
            </p>
          </div>
        )}

        {!address && phase < 3 && (
          <div className="card text-center">
            <p className="text-zinc-400">Connect your wallet to participate.</p>
          </div>
        )}
      </div>

      {/* Player list */}
      <PlayerList players={players ?? []} phase={phase} />
    </div>
  )
}
