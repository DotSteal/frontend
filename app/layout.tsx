import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Image from 'next/image'
import './globals.css'
import { Providers } from './providers'
import { ConnectBtn } from '@/components/ConnectBtn'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'DotSteal - Provably Fair Number Game on Polkadot',
  description:
    'A fully on-chain number guessing game built on Polkadot Hub using PolkaVM. Commit-reveal mechanics with native VRF randomness.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen flex flex-col">
            <header className="border-b border-dot-border">
              <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                <a href="/" className="flex items-center gap-3">
                  <Image
                    src="/logo.png"
                    alt="DotSteal Logo"
                    width={36}
                    height={36}
                    className="rounded-full"
                  />
                  <span className="text-xl font-bold text-white">
                    Dot<span className="text-dot-pink">Steal</span>
                  </span>
                </a>
                <div className="flex items-center gap-4">
                  <span className="hidden sm:inline text-xs text-zinc-500 bg-dot-card px-3 py-1 rounded-full border border-dot-border">
                    Polkadot Hub Testnet
                  </span>
                  <ConnectBtn />
                </div>
              </div>
            </header>
            <main className="flex-1 max-w-6xl mx-auto px-4 py-8 w-full">
              {children}
            </main>
            <footer className="border-t border-dot-border py-6">
              <div className="max-w-6xl mx-auto px-4 text-center text-zinc-600 text-sm">
                DotSteal — Built on Polkadot PVM for Polkadot Solidity Hackathon
                2026
              </div>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  )
}
