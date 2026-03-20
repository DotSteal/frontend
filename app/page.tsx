'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useReadContract } from 'wagmi'
import { CONTRACT_ADDRESS, DOTSTEAL_ABI } from '@/lib/contract'
import { GameCard } from '@/components/GameCard'

export default function HomePage() {
  const { data: gameCount, isLoading } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: DOTSTEAL_ABI,
    functionName: 'gameCount',
    query: {
      refetchInterval: 10000,
    },
  })

  const count = gameCount ? Number(gameCount) : 0
  // Game IDs are 0-indexed: gameCount=3 means games [0, 1, 2]
  const gameIds = Array.from({ length: Math.min(count, 20) }, (_, i) => count - 1 - i)

  return (
    <div>
      <div className="text-center mb-12">
        <Image
          src="/logo.png"
          alt="DotSteal Logo"
          width={120}
          height={120}
          className="mx-auto mb-6 drop-shadow-[0_0_30px_rgba(236,72,153,0.4)]"
        />
        <h1 className="text-5xl font-bold mb-4">
          Dot<span className="text-dot-pink">Steal</span>
        </h1>
        <p className="text-zinc-400 text-lg max-w-2xl mx-auto mb-8">
          A provably fair number guessing game on Polkadot. Pick a number,
          commit blind, and steal the pot if you are closest to the VRF target.
        </p>
        <Link href="/create" className="btn-primary inline-block">
          Create New Game
        </Link>
      </div>

      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Active Games</h2>
        <span className="text-zinc-500 text-sm">
          {count} game{count !== 1 ? 's' : ''} total
        </span>
      </div>

      {isLoading ? (
        <div className="text-center py-20">
          <div className="inline-block w-8 h-8 border-2 border-dot-pink border-t-transparent rounded-full animate-spin" />
          <p className="text-zinc-500 mt-4">Loading games...</p>
        </div>
      ) : count === 0 ? (
        <div className="card text-center py-16">
          <p className="text-zinc-400 text-lg mb-2">No games yet</p>
          <p className="text-zinc-600">
            Be the first to create a game and challenge others!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {gameIds.map((id) => (
            <GameCard key={id} gameId={BigInt(id)} />
          ))}
        </div>
      )}
    </div>
  )
}
