# DotSteal — Frontend

Next.js 14 web application for interacting with the DotSteal smart contract on Polkadot Hub.

## Tech Stack

- **Next.js 14** — React framework with App Router
- **wagmi v2** — React hooks for Ethereum/EVM
- **viem** — TypeScript interface for EVM chains
- **RainbowKit** — Wallet connection UI
- **Tailwind CSS** — Styling

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — list of active games + create game button |
| `/create` | Create new game — set deposit amount and max players |
| `/game/[id]` | Game room — interact based on current phase |

## Components

| Component | Description |
|-----------|-------------|
| `GameCard` | Shows game state, players, pot size |
| `JoinGame` | Join button with native token deposit |
| `CommitForm` | Number input (1–100) + salt generation + blind commit |
| `RevealForm` | Reveal number (reads from localStorage) |
| `GamePhaseTimer` | Countdown timer for commit/reveal deadlines |
| `PlayerList` | All players + committed/revealed status |
| `WinnerAnnouncement` | Winner display + target number after game ends |
| `ConnectBtn` | RainbowKit wallet connect button |

## Setup

### Prerequisites

- Node.js 18+
- A [WalletConnect](https://cloud.walletconnect.com/) project ID

### Install & Run

```bash
npm install
cp .env.example .env.local
# Edit .env.local:
#   NEXT_PUBLIC_CONTRACT_ADDRESS=0x3f04eB3a337D83A1Db0056C951f5129eB33C4509
#   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id

npm run dev
# Open http://localhost:3000
```

### Deploy to Vercel

```bash
npx vercel
```

## Network

The app connects to **Polkadot Hub Testnet**:

```
Chain ID : 420420417
Symbol   : PAS
RPC      : https://services.polkadothub-rpc.com/testnet
Explorer : https://blockscout-asset-hub.parity-chains-scw.parity.io
```

Get testnet tokens from the [Polkadot Faucet](https://faucet.polkadot.io/?parachain=1111).

## How to Play

1. **Connect** your MetaMask wallet (add Polkadot Hub Testnet network)
2. **Create** a game or **Join** an existing one by depositing PAS tokens
3. **Commit** — pick a number (1–100), a random salt is generated automatically. Your number + salt are saved to localStorage
4. **Reveal** — submit your number + salt to prove your commitment
5. **Win** — if your number is closest to the VRF-generated target, you win 98% of the pot!

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_CONTRACT_ADDRESS` | Deployed DotSteal contract address |
| `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` | WalletConnect Cloud project ID |
