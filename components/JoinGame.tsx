'use client'

import { useState } from 'react'
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { CONTRACT_ADDRESS, DOTSTEAL_ABI } from '@/lib/contract'

interface JoinGameProps {
  gameId: bigint
  depositAmount: bigint
}

export function JoinGame({ gameId, depositAmount }: JoinGameProps) {
  const { address } = useAccount()
  const [step, setStep] = useState<'idle' | 'joining'>('idle')

  const { writeContract, data: joinTxHash } = useWriteContract()

  const { isSuccess: joinConfirmed } = useWaitForTransactionReceipt({
    hash: joinTxHash,
  })

  if (joinConfirmed && step === 'joining') {
    setStep('idle')
  }

  function handleJoin() {
    if (!address) return
    setStep('joining')
    writeContract(
      {
        address: CONTRACT_ADDRESS,
        abi: DOTSTEAL_ABI,
        functionName: 'joinGame',
        args: [gameId],
        value: depositAmount,
      },
      {
        onError: () => setStep('idle'),
      }
    )
  }

  return (
    <button
      onClick={handleJoin}
      disabled={step !== 'idle'}
      className="btn-primary w-full"
    >
      {step === 'idle' && 'Join Game'}
      {step === 'joining' && 'Joining Game...'}
    </button>
  )
}
