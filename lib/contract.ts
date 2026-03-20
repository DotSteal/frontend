export const CONTRACT_ADDRESS = (process.env.NEXT_PUBLIC_CONTRACT_ADDRESS ?? '0x0000000000000000000000000000000000000000') as `0x${string}`

export const DOTSTEAL_ABI = [
  {
    type: 'function',
    name: 'createGame',
    inputs: [
      { name: 'depositAmount', type: 'uint256' },
      { name: 'maxPlayers', type: 'uint8' },
    ],
    outputs: [{ name: 'gameId', type: 'uint256' }],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    name: 'joinGame',
    inputs: [{ name: 'gameId', type: 'uint256' }],
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    name: 'startCommitPhase',
    inputs: [{ name: 'gameId', type: 'uint256' }],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    name: 'commit',
    inputs: [
      { name: 'gameId', type: 'uint256' },
      { name: 'commitHash', type: 'bytes32' },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    name: 'reveal',
    inputs: [
      { name: 'gameId', type: 'uint256' },
      { name: 'num', type: 'uint8' },
      { name: 'salt', type: 'bytes32' },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    name: 'forceRevealPhase',
    inputs: [{ name: 'gameId', type: 'uint256' }],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    name: 'forceSettle',
    inputs: [{ name: 'gameId', type: 'uint256' }],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    name: 'cancelGame',
    inputs: [{ name: 'gameId', type: 'uint256' }],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    name: 'hashCommitment',
    inputs: [
      { name: 'num', type: 'uint8' },
      { name: 'salt', type: 'bytes32' },
    ],
    outputs: [{ name: '', type: 'bytes32' }],
    stateMutability: 'pure',
  },
  {
    type: 'function',
    name: 'getGame',
    inputs: [{ name: 'gameId', type: 'uint256' }],
    outputs: [
      {
        name: '',
        type: 'tuple',
        components: [
          { name: 'id', type: 'uint256' },
          { name: 'creator', type: 'address' },
          { name: 'depositAmount', type: 'uint256' },
          { name: 'phase', type: 'uint8' },
          { name: 'commitDeadline', type: 'uint256' },
          { name: 'revealDeadline', type: 'uint256' },
          { name: 'targetNumber', type: 'uint256' },
          { name: 'winner', type: 'address' },
          { name: 'pot', type: 'uint256' },
          { name: 'playerCount', type: 'uint256' },
          { name: 'commitCount', type: 'uint256' },
          { name: 'revealCount', type: 'uint256' },
          { name: 'maxPlayers', type: 'uint8' },
        ],
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'getPlayers',
    inputs: [{ name: 'gameId', type: 'uint256' }],
    outputs: [
      {
        name: '',
        type: 'tuple[]',
        components: [
          { name: 'addr', type: 'address' },
          { name: 'commitment', type: 'bytes32' },
          { name: 'number', type: 'uint8' },
          { name: 'committed', type: 'bool' },
          { name: 'revealed', type: 'bool' },
        ],
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'gameCount',
    inputs: [],
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'event',
    name: 'GameCreated',
    inputs: [
      { name: 'gameId', type: 'uint256', indexed: true },
      { name: 'creator', type: 'address', indexed: true },
      { name: 'depositAmount', type: 'uint256', indexed: false },
      { name: 'maxPlayers', type: 'uint8', indexed: false },
    ],
  },
  {
    type: 'event',
    name: 'PlayerJoined',
    inputs: [
      { name: 'gameId', type: 'uint256', indexed: true },
      { name: 'player', type: 'address', indexed: true },
      { name: 'playerCount', type: 'uint256', indexed: false },
    ],
  },
  {
    type: 'event',
    name: 'CommitPhaseStarted',
    inputs: [
      { name: 'gameId', type: 'uint256', indexed: true },
      { name: 'deadline', type: 'uint256', indexed: false },
    ],
  },
  {
    type: 'event',
    name: 'PlayerCommitted',
    inputs: [
      { name: 'gameId', type: 'uint256', indexed: true },
      { name: 'player', type: 'address', indexed: true },
    ],
  },
  {
    type: 'event',
    name: 'RevealPhaseStarted',
    inputs: [
      { name: 'gameId', type: 'uint256', indexed: true },
      { name: 'deadline', type: 'uint256', indexed: false },
    ],
  },
  {
    type: 'event',
    name: 'PlayerRevealed',
    inputs: [
      { name: 'gameId', type: 'uint256', indexed: true },
      { name: 'player', type: 'address', indexed: true },
      { name: 'number', type: 'uint8', indexed: false },
    ],
  },
  {
    type: 'event',
    name: 'GameSettled',
    inputs: [
      { name: 'gameId', type: 'uint256', indexed: true },
      { name: 'winner', type: 'address', indexed: true },
      { name: 'targetNumber', type: 'uint256', indexed: false },
      { name: 'prize', type: 'uint256', indexed: false },
    ],
  },
  {
    type: 'event',
    name: 'GameCancelled',
    inputs: [
      { name: 'gameId', type: 'uint256', indexed: true },
    ],
  },
  {
    type: 'event',
    name: 'ProtocolFeeCollected',
    inputs: [
      { name: 'gameId', type: 'uint256', indexed: true },
      { name: 'amount', type: 'uint256', indexed: false },
    ],
  },
  {
    type: 'function',
    name: 'verifyWithRust',
    inputs: [
      { name: 'nums', type: 'uint8[]' },
      { name: 'target', type: 'uint8' },
    ],
    outputs: [{ name: '', type: 'uint8' }],
    stateMutability: 'view',
  },
] as const
