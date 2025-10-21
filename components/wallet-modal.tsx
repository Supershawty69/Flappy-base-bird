"use client"

import { useState } from "react"

interface WalletModalProps {
  onConnect: (address: string) => void
  onClose: () => void
}

const WALLET_OPTIONS = [
  {
    name: "Farcaster Wallet",
    icon: "🎭",
    id: "farcaster",
  },
  {
    name: "MetaMask",
    icon: "🦊",
    id: "metamask",
  },
  {
    name: "Coinbase Wallet",
    icon: "💙",
    id: "coinbase",
  },
  {
    name: "WalletConnect",
    icon: "🔗",
    id: "walletconnect",
  },
]

export default function WalletModal({ onConnect, onClose }: WalletModalProps) {
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null)
  const [isConnecting, setIsConnecting] = useState(false)

  const handleConnect = async (walletId: string) => {
    setSelectedWallet(walletId)
    setIsConnecting(true)

    // Simulate wallet connection
    setTimeout(() => {
      const mockAddresses: Record<string, string> = {
        farcaster: "@flappybird",
        metamask: "0x1234567890abcdef1234567890abcdef12345678",
        coinbase: "0xabcdef1234567890abcdef1234567890abcdef12",
        walletconnect: "0x9876543210fedcba9876543210fedcba98765432",
      }

      onConnect(mockAddresses[walletId] || "0x...")
      setIsConnecting(false)
    }, 1500)
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-card border-2 border-primary rounded-2xl shadow-2xl max-w-md w-full animate-slide-in">
        {/* Header */}
        <div className="border-b border-border p-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold text-foreground">Connect Wallet</h2>
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground transition-colors text-2xl leading-none"
            >
              ×
            </button>
          </div>
          <p className="text-sm text-muted-foreground">Choose your preferred wallet to start playing</p>
        </div>

        {/* Wallet Options */}
        <div className="p-6 space-y-3">
          {WALLET_OPTIONS.map((wallet) => (
            <button
              key={wallet.id}
              onClick={() => handleConnect(wallet.id)}
              disabled={isConnecting && selectedWallet !== wallet.id}
              className={`w-full flex items-center gap-4 p-4 rounded-lg border-2 transition-all ${
                selectedWallet === wallet.id
                  ? "border-primary bg-primary/10"
                  : "border-border hover:border-primary/50 bg-background"
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              <span className="text-3xl">{wallet.icon}</span>
              <div className="flex-1 text-left">
                <p className="font-semibold text-foreground">{wallet.name}</p>
              </div>
              {isConnecting && selectedWallet === wallet.id && (
                <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              )}
              {!isConnecting && selectedWallet === wallet.id && <span className="text-primary text-xl">✓</span>}
            </button>
          ))}
        </div>

        {/* Info Section */}
        <div className="border-t border-border p-6 bg-secondary/30">
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <span className="text-lg">❤️</span>
              <div>
                <p className="font-semibold text-foreground">5 Lives</p>
                <p className="text-muted-foreground">Start with 5 lives per session</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-lg">💰</span>
              <div>
                <p className="font-semibold text-foreground">Earn ETH</p>
                <p className="text-muted-foreground">Win real rewards on Base network</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-border p-6">
          <p className="text-xs text-muted-foreground text-center">
            By connecting, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  )
}
