"use client"

import { Button } from "@/components/ui/button"

interface LandingPageProps {
  onPlayNow: () => void
  onNavigate: (page: "landing" | "game" | "leaderboard" | "rewards") => void
}

export default function LandingPage({ onPlayNow, onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-primary/10 to-secondary/20 flex flex-col">
      {/* Header */}
      <header className="border-b-2 border-primary/40 bg-card/60 backdrop-blur-md sticky top-0 z-40 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-primary-foreground font-bold text-xl">B</span>
            </div>
            <span className="font-bold text-xl text-foreground">Base</span>
          </div>
          <div className="text-sm text-primary font-semibold">Powered by Farcaster</div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        {/* Hero Section */}
        <div className="w-full max-w-2xl text-center space-y-8 animate-slide-in">
          {/* Bird Icon */}
          <div className="flex justify-center">
            <div className="w-28 h-28 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center animate-float shadow-2xl border-4 border-primary/50">
              <span className="text-6xl">🐦</span>
            </div>
          </div>

          {/* Title */}
          <div className="space-y-4">
            <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent text-balance">
              Flappy Base Bird
            </h1>
            <p className="text-2xl md:text-3xl text-primary font-bold">Play. Earn. Fly on Base.</p>
          </div>

          {/* Description */}
          <p className="text-lg text-foreground/90 max-w-xl mx-auto leading-relaxed">
            Experience the ultimate on-chain gaming adventure. Connect your wallet, master the skies, and earn real ETH
            rewards on the Base network.
          </p>

          {/* CTA Button */}
          <div className="pt-4">
            <Button
              onClick={onPlayNow}
              size="lg"
              className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-bold text-lg px-10 py-7 rounded-xl animate-pulse-glow shadow-2xl border-2 border-primary/50 transition-all hover:scale-105"
            >
              Play Now
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8">
            <div className="bg-card/80 border-2 border-primary/50 rounded-xl p-6 hover:border-primary hover:shadow-lg transition-all hover:scale-105">
              <div className="text-4xl mb-3">🎮</div>
              <h3 className="font-bold text-foreground mb-2 text-lg">Play</h3>
              <p className="text-sm text-foreground/80">Navigate obstacles and master the game</p>
            </div>
            <div className="bg-card/80 border-2 border-accent/50 rounded-xl p-6 hover:border-accent hover:shadow-lg transition-all hover:scale-105">
              <div className="text-4xl mb-3">💰</div>
              <h3 className="font-bold text-foreground mb-2 text-lg">Earn</h3>
              <p className="text-sm text-foreground/80">Win real ETH rewards on Base</p>
            </div>
            <div className="bg-card/80 border-2 border-secondary/50 rounded-xl p-6 hover:border-secondary hover:shadow-lg transition-all hover:scale-105">
              <div className="text-4xl mb-3">🏆</div>
              <h3 className="font-bold text-foreground mb-2 text-lg">Compete</h3>
              <p className="text-sm text-foreground/80">Climb the leaderboard and claim glory</p>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card/90 backdrop-blur-md border-t-2 border-primary/40 shadow-2xl">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-center gap-8">
          <button
            onClick={() => onNavigate("landing")}
            className="flex flex-col items-center gap-1 text-foreground/70 hover:text-primary transition-all hover:scale-110"
          >
            <span className="text-2xl">🏠</span>
            <span className="text-xs font-bold">Home</span>
          </button>
          <button
            onClick={() => onNavigate("leaderboard")}
            className="flex flex-col items-center gap-1 text-foreground/70 hover:text-primary transition-all hover:scale-110"
          >
            <span className="text-2xl">🏆</span>
            <span className="text-xs font-bold">Leaderboard</span>
          </button>
          <button
            onClick={() => onNavigate("rewards")}
            className="flex flex-col items-center gap-1 text-foreground/70 hover:text-primary transition-all hover:scale-110"
          >
            <span className="text-2xl">🎁</span>
            <span className="text-xs font-bold">Rewards</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-foreground/70 hover:text-primary transition-all hover:scale-110">
            <span className="text-2xl">👛</span>
            <span className="text-xs font-bold">Wallet</span>
          </button>
        </div>
      </nav>
    </div>
  )
}
