'use client'

import { useState, useEffect } from 'react'
import { useWriteContract } from 'wagmi'
import { CONTRACT_ADDRESS, DOTSTEAL_ABI } from '@/lib/contract'

interface RevealFormProps {
  gameId: bigint
}

interface StoredCommit {
  number: number
  salt: string
}

export function RevealForm({ gameId }: RevealFormProps) {
  const [stored, setStored] = useState<StoredCommit | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const { writeContract } = useWriteContract()

  useEffect(() => {
    const key = `dotsteal-commit-${gameId.toString()}`
    const raw = localStorage.getItem(key)
    if (raw) {
      try {
        setStored(JSON.parse(raw))
      } catch {
        setStored(null)
      }
    }
  }, [gameId])

  function handleReveal() {
    if (!stored) return

    setSubmitting(true)
    writeContract(
      {
        address: CONTRACT_ADDRESS,
        abi: DOTSTEAL_ABI,
        functionName: 'reveal',
        args: [gameId, stored.number, stored.salt as `0x${string}`],
      },
      {
        onSuccess: () => {
          setRevealed(true)
          setSubmitting(false)
        },
        onError: () => {
          setSubmitting(false)
        },
      }
    )
  }

  if (revealed) {
    return (
      <div className="card text-center">
        <p className="text-green-400 font-medium">
          Number revealed successfully! Waiting for game to settle.
        </p>
      </div>
    )
  }

  if (!stored) {
    return (
      <div className="card">
        <h2 className="text-xl font-bold text-red-400 mb-2">
          Commitment Data Missing
        </h2>
        <p className="text-zinc-400">
          Could not find your commitment data in localStorage. If you committed
          from a different browser or cleared your data, you will not be able to
          reveal. Your deposit may be forfeited.
        </p>
      </div>
    )
  }

  return (
    <div className="card">
      <h2 className="text-xl font-bold text-white mb-2">Reveal Your Number</h2>
      <p className="text-zinc-400 text-sm mb-6">
        Your stored commitment will be revealed on-chain. Make sure this matches
        what you committed.
      </p>

      <div className="card bg-dot-bg border-dot-border mb-6">
        <div className="flex justify-between">
          <span className="text-zinc-400">Your Number</span>
          <span className="text-dot-pink font-bold text-2xl">
            {stored.number}
          </span>
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-zinc-400">Salt</span>
          <span className="text-zinc-500 font-mono text-xs truncate max-w-[200px]">
            {stored.salt}
          </span>
        </div>
      </div>

      <button
        onClick={handleReveal}
        disabled={submitting}
        className="btn-primary w-full"
      >
        {submitting ? 'Revealing...' : 'Reveal Number'}
      </button>
    </div>
  )
}
