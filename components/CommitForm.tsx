'use client'

import { useState } from 'react'
import { keccak256, encodePacked, toHex } from 'viem'
import { useWriteContract } from 'wagmi'
import { CONTRACT_ADDRESS, DOTSTEAL_ABI } from '@/lib/contract'

interface CommitFormProps {
  gameId: bigint
}

export function CommitForm({ gameId }: CommitFormProps) {
  const [number, setNumber] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [committed, setCommitted] = useState(false)
  const { writeContract } = useWriteContract()

  function handleCommit() {
    const num = parseInt(number)
    if (isNaN(num) || num < 1 || num > 100) return

    setSubmitting(true)

    // Generate random salt
    const saltBytes = new Uint8Array(32)
    crypto.getRandomValues(saltBytes)
    const salt = toHex(saltBytes)

    // Compute commitment hash: keccak256(abi.encodePacked(uint8, bytes32))
    const commitHash = keccak256(
      encodePacked(['uint8', 'bytes32'], [num, salt])
    )

    // Save to localStorage before submitting
    const key = `dotsteal-commit-${gameId.toString()}`
    localStorage.setItem(key, JSON.stringify({ number: num, salt }))

    writeContract(
      {
        address: CONTRACT_ADDRESS,
        abi: DOTSTEAL_ABI,
        functionName: 'commit',
        args: [gameId, commitHash],
      },
      {
        onSuccess: () => {
          setCommitted(true)
          setSubmitting(false)
        },
        onError: () => {
          setSubmitting(false)
        },
      }
    )
  }

  if (committed) {
    return (
      <div className="card text-center">
        <p className="text-green-400 font-medium">
          Commitment submitted! Your number ({number}) and salt have been saved
          locally.
        </p>
        <p className="text-zinc-500 text-sm mt-2">
          Do not clear your browser data -- you will need this to reveal.
        </p>
      </div>
    )
  }

  return (
    <div className="card">
      <h2 className="text-xl font-bold text-white mb-2">Commit Your Number</h2>
      <p className="text-zinc-400 text-sm mb-6">
        Choose a number between 1 and 100. Your choice is kept secret until the
        reveal phase. The player closest to the VRF target wins the pot.
      </p>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Your Number (1-100)
          </label>
          <input
            type="number"
            min={1}
            max={100}
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            className="input-field"
            placeholder="Pick a number between 1 and 100"
          />
        </div>

        <button
          onClick={handleCommit}
          disabled={
            submitting ||
            !number ||
            parseInt(number) < 1 ||
            parseInt(number) > 100
          }
          className="btn-primary w-full"
        >
          {submitting ? 'Submitting Commitment...' : 'Commit Number'}
        </button>

        <p className="text-zinc-600 text-xs text-center">
          A random salt is generated and stored in your browser. You will need it
          to reveal your number.
        </p>
      </div>
    </div>
  )
}
