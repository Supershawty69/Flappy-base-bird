"use client"

import { useState, useEffect } from "react"

interface LeaderboardPageProps {
  onNavigate: (page: "landing" | "game" | "leaderboard" | "rewards") => void
}

interface LeaderboardEntry {
  rank: number
  player: string
  score: number
  reward: string
  badge?: string
}

const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, player: "@risky", score: 2850, reward: "$20 USD", badge: "🥇" },
  { rank: 2, player: "@birdmaster", score: 2620, reward: "$10 USD", badge: "🥈" },
  { rank: 3, player: "@flappyking", score: 2410, reward: "$5 USD", badge: "🥉" },
  { rank: 4, player: "@basechampion", score: 2180, reward: "$3 USD" },
  { rank: 5, player: "@onchainbird", score: 1950, reward: "$2 USD" },
  { rank: 6, player: "@USDereumflyer", score: 1720, reward: "$1 USD" },
  { rank: 7, player: "@cryptobird", score: 1540, reward: "$0.5 USD" },
  { rank: 8, player: "@web3gamer", score: 1320, reward: "$0.25 USD" },
]

export default function LeaderboardPage({ onNavigate }: LeaderboardPageProps) {
  const [activeTab, setActiveTab] = useState<"week" | "alltime">("week")
  const [timeLeft, setTimeLeft] = useState("2d 14h 10m")

  // Simulate countdown timer
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        const parts = prev.split(" ")
        let days = Number.parseInt(parts[0])
        let hours = Number.parseInt(parts[2])
        let minutes = Number.parseInt(parts[4])

        minutes--
        if (minutes < 0) {
          minutes = 59
          hours--
          if (hours < 0) {
            hours = 23
            days--
          }
        }

        return `${days}d ${hours}h ${minutes}m`
      })
    }, 60000)

    return () => clearInterval(interval)
  }, [])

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
            <h1 className="text-2xl font-bold text-foreground">Leaderboard</h1>
          </div>
          <div className="text-sm font-semibold text-primary">Resets in {timeLeft}</div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab("week")}
            className={`px-6 py-2 rounded-lg font-semibold transition-all ${
              activeTab === "week"
                ? "bg-primary text-primary-foreground"
                : "bg-card border-2 border-primary/40 text-foreground hover:border-primary"
            }`}
          >
            This Week
          </button>
          <button
            onClick={() => setActiveTab("alltime")}
            className={`px-6 py-2 rounded-lg font-semibold transition-all ${
              activeTab === "alltime"
                ? "bg-primary text-primary-foreground"
                : "bg-card border-2 border-primary/40 text-foreground hover:border-primary"
            }`}
          >
            All Time
          </button>
        </div>

        {/* Leaderboard Cards */}
        <div className="space-y-3">
          {MOCK_LEADERBOARD.map((entry) => (
            <div
              key={entry.rank}
              className={`flex items-center gap-3 p-4 rounded-lg border-2 transition-all ${
                entry.rank <= 3
                  ? "bg-primary/20 border-primary/50 hover:border-primary"
                  : "bg-card/80 border-primary/30 hover:border-primary/50"
              }`}
            >
              {/* Rank & Badge */}
              <div className="flex items-center gap-2 min-w-fit">
                {entry.badge ? (
                  <span className="text-2xl">{entry.badge}</span>
                ) : (
                  <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center font-bold text-xs text-primary-foreground">
                    {entry.rank}
                  </div>
                )}
              </div>

              {/* Player Info */}
              <div className="flex-1 min-w-0">
                <p className="font-bold text-foreground text-sm truncate">{entry.player}</p>
                <p className="text-xs text-foreground/70">Score: {entry.score.toLocaleString()}</p>
              </div>

              {/* Reward */}
              <div className="text-right flex-shrink-0">
                <p className="font-bold text-accent text-sm">{entry.reward}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Your Rank Section */}
        <div className="mt-12 p-6 bg-card/80 border-2 border-primary rounded-lg">
          <p className="text-sm text-foreground/70 mb-2">Your Current Rank</p>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold text-foreground">#42</p>
              <p className="text-foreground/70">Score: 1,250</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-accent">0.25 USD</p>
              <p className="text-sm text-foreground/70">Potential Reward</p>
            </div>
          </div>
        </div>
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
          <button className="flex flex-col items-center gap-1 text-primary transition-colors">
            <span className="text-2xl">🏆</span>
            <span className="text-xs font-medium">Leaderboard</span>
          </button>
          <button
            onClick={() => onNavigate("rewards")}
            className="flex flex-col items-center gap-1 text-foreground/70 hover:text-primary transition-colors"
          >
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
