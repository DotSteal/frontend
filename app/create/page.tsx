'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { parseEther } from 'viem'
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { CONTRACT_ADDRESS, DOTSTEAL_ABI } from '@/lib/contract'

export default function CreateGamePage() {
  const router = useRouter()
  const { isConnected } = useAccount()
  const [deposit, setDeposit] = useState('1')
  const [maxPlayers, setMaxPlayers] = useState(4)
  const [step, setStep] = useState<'idle' | 'creating' | 'done'>('idle')

  const { writeContract, data: createTx } = useWriteContract()

  const { isSuccess: createConfirmed } = useWaitForTransactionReceipt({
    hash: createTx,
  })

  const depositWei = deposit ? parseEther(deposit) : BigInt(0)

  function handleCreate() {
    if (!deposit || parseFloat(deposit) <= 0) return

    setStep('creating')
    writeContract(
      {
        address: CONTRACT_ADDRESS,
        abi: DOTSTEAL_ABI,
        functionName: 'createGame',
        args: [depositWei, maxPlayers],
      },
      {
        onSuccess: () => {
          setStep('done')
          setTimeout(() => router.push('/'), 2000)
        },
        onError: () => setStep('idle'),
      }
    )
  }

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-3xl font-bold text-white mb-2">Create New Game</h1>
      <p className="text-zinc-400 mb-8">
        Set the deposit amount and max players to start a new DotSteal game.
      </p>

      <div className="card space-y-6">
        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Deposit Amount (PAS)
          </label>
          <input
            type="number"
            min="0.001"
            step="0.1"
            value={deposit}
            onChange={(e) => setDeposit(e.target.value)}
            className="input-field"
            placeholder="1.0"
          />
          <p className="text-xs text-zinc-500 mt-1">
            Each player must deposit this amount to join the game.
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Max Players: <span className="text-dot-pink">{maxPlayers}</span>
          </label>
          <input
            type="range"
            min={2}
            max={10}
            value={maxPlayers}
            onChange={(e) => setMaxPlayers(Number(e.target.value))}
            className="w-full accent-dot-pink"
          />
          <div className="flex justify-between text-xs text-zinc-500 mt-1">
            <span>2</span>
            <span>10</span>
          </div>
        </div>

        <div className="card bg-dot-bg border-dot-border">
          <div className="flex justify-between text-sm">
            <span className="text-zinc-400">Deposit per player</span>
            <span className="text-white font-medium">{deposit || '0'} PAS</span>
          </div>
          <div className="flex justify-between text-sm mt-2">
            <span className="text-zinc-400">Max pot size</span>
            <span className="text-white font-medium">
              {deposit ? (parseFloat(deposit) * maxPlayers).toFixed(2) : '0'} PAS
            </span>
          </div>
          <div className="flex justify-between text-sm mt-2">
            <span className="text-zinc-400">Winner receives (98%)</span>
            <span className="text-dot-pink font-medium">
              {deposit
                ? (parseFloat(deposit) * maxPlayers * 0.98).toFixed(2)
                : '0'}{' '}
              PAS
            </span>
          </div>
        </div>

        {!isConnected ? (
          <p className="text-center text-zinc-400 text-sm">
            Connect your wallet to create a game.
          </p>
        ) : (
          <button
            onClick={handleCreate}
            disabled={step !== 'idle' || !deposit || parseFloat(deposit) <= 0}
            className="btn-primary w-full"
          >
            {step === 'idle' && 'Create Game'}
            {step === 'creating' && 'Creating Game...'}
            {step === 'done' && 'Game Created! Redirecting...'}
          </button>
        )}
      </div>
    </div>
  )
}
