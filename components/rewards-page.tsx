"use client"

import { Button } from "@/components/ui/button"

interface RewardsPageProps {
  onNavigate: (page: "landing" | "game" | "leaderboard" | "rewards") => void
}

const PRIZE_TIERS = [
  { rank: "🥇 1st Place", amount: "$20", description: "Top scorer of the week" },
  { rank: "🥈 2nd Place", amount: "$10", description: "Runner-up position" },
  { rank: "🥉 3rd Place", amount: "$5", description: "Third highest score" },
]

const STEPS = [
  {
    number: 1,
    title: "Connect",
    description: "Link your wallet to get started",
    icon: "👛",
  },
  {
    number: 2,
    title: "Play",
    description: "Master the skies and beat obstacles",
    icon: "🎮",
  },
  {
    number: 3,
    title: "Earn",
    description: "Accumulate points and climb ranks",
    icon: "📈",
  },
  {
    number: 4,
    title: "Win",
    description: "Claim your ETH rewards on Base",
    icon: "🏆",
  },
]

export default function RewardsPage({ onNavigate }: RewardsPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20 pb-24">
      {/* Header */}
      <header className="border-b-2 border-primary/40 bg-card/60 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate("landing")}
              className="text-foreground/70 hover:text-primary transition-colors"
            >
              ←
            </button>
            <h1 className="text-2xl font-bold text-foreground">Rewards</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Prize Tiers Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Prize Tiers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRIZE_TIERS.map((tier, index) => (
              <div
                key={index}
                className={`rounded-lg border-2 p-8 text-center transition-all ${
                  index === 0
                    ? "bg-primary/30 border-primary shadow-lg scale-105"
                    : index === 1
                      ? "bg-accent/20 border-accent"
                      : "bg-card/80 border-primary/40"
                }`}
              >
                <p className="text-4xl mb-4">{tier.rank}</p>
                <p className="text-4xl font-bold text-accent mb-2">{tier.amount}</p>
                <p className="text-sm text-foreground/80">{tier.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {STEPS.map((step, index) => (
              <div key={index} className="relative">
                {/* Connector Line */}
                {index < STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-[60%] w-[calc(100%-60%)] h-1 bg-gradient-to-r from-primary to-accent" />
                )}

                {/* Step Card */}
                <div className="bg-card/80 border-2 border-primary/40 rounded-lg p-6 text-center hover:border-primary transition-all">
                  <div className="w-16 h-16 bg-primary/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">{step.icon}</span>
                  </div>
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                    {step.number}
                  </div>
                  <h3 className="font-bold text-lg text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-foreground/80">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Additional Info */}
        <section className="mb-12">
          <div className="bg-primary/20 border-2 border-primary rounded-lg p-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">Weekly Rewards</h3>
            <ul className="space-y-3 text-foreground">
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">✓</span>
                <span>Leaderboard resets every Monday at 00:00 UTC</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">✓</span>
                <span>Top 10 players earn ETH rewards directly to their wallet</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">✓</span>
                <span>Rewards are distributed on Base network (low gas fees)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">✓</span>
                <span>Buy additional lives for $0.025 ETH to keep playing</span>
              </li>
            </ul>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Start Playing?</h2>
          <p className="text-lg text-foreground/80 mb-8 max-w-2xl mx-auto">
            Connect your wallet, master the game, and start earning real ETH rewards on the Base network today.
          </p>
          <Button
            onClick={() => onNavigate("landing")}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-8 py-6 rounded-lg animate-pulse-glow"
          >
            Start Playing
          </Button>
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card/90 border-t-2 border-primary/40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-center gap-8">
          <button
            onClick={() => onNavigate("landing")}
            className="flex flex-col items-center gap-1 text-foreground/70 hover:text-primary transition-colors"
          >
            <span className="text-2xl">🏠</span>
            <span className="text-xs font-medium">Home</span>
          </button>
          <button
            onClick={() => onNavigate("leaderboard")}
            className="flex flex-col items-center gap-1 text-foreground/70 hover:text-primary transition-colors"
          >
            <span className="text-2xl">🏆</span>
            <span className="text-xs font-medium">Leaderboard</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-primary transition-colors">
            <span className="text-2xl">🎁</span>
            <span className="text-xs font-medium">Rewards</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-foreground/70 hover:text-primary transition-colors">
            <span className="text-2xl">👛</span>
            <span className="text-xs font-medium">Wallet</span>
          </button>
        </div>
      </nav>
    </div>
  )
}
