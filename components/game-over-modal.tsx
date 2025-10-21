"use client"

import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

interface GameOverModalProps {
  score: number
  onPlayAgain: () => void
  onHome: () => void
  onBuyLives: () => void
}

export default function GameOverModal({ score, onPlayAgain, onHome, onBuyLives }: GameOverModalProps) {
  const [nextRefreshTime, setNextRefreshTime] = useState<string>("")

  useEffect(() => {
    const storedData = localStorage.getItem("flappyBaseBirdLives")
    if (storedData) {
      const { timestamp } = JSON.parse(storedData)
      const nextRefresh = new Date(timestamp + 24 * 60 * 60 * 1000)
      const now = new Date()
      const hoursLeft = Math.ceil((nextRefresh.getTime() - now.getTime()) / (1000 * 60 * 60))
      setNextRefreshTime(`${hoursLeft}h`)
    }
  }, [])

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-card border-2 border-accent rounded-2xl shadow-2xl max-w-md w-full animate-slide-in text-center">
        {/* Header */}
        <div className="p-8 border-b border-border">
          <div className="text-6xl mb-4">💔</div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Game Over!</h2>
          <p className="text-muted-foreground">You've run out of lives</p>
        </div>

        {/* Score Section */}
        <div className="p-8 space-y-6">
          <div className="bg-secondary/50 rounded-lg p-6">
            <p className="text-muted-foreground text-sm mb-2">Final Score</p>
            <p className="text-5xl font-bold text-primary">{score}</p>
          </div>

          {/* Lives Refresh Info */}
          <div className="bg-primary/10 border border-primary rounded-lg p-6">
            <p className="text-foreground font-semibold mb-2">Free Lives Refresh</p>
            <p className="text-lg font-bold text-primary mb-2">In {nextRefreshTime}</p>
            <p className="text-xs text-muted-foreground">Get 20 free lives every 24 hours</p>
          </div>

          {/* Buy Lives Option */}
          <div className="bg-accent/10 border border-accent rounded-lg p-6">
            <p className="text-foreground font-semibold mb-2">Buy 10 More Lives</p>
            <p className="text-2xl font-bold text-accent mb-4">$0.025 ETH</p>
            <Button
              onClick={onBuyLives}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold"
            >
              Buy Lives
            </Button>
          </div>
        </div>

        {/* Actions */}
        <div className="border-t border-border p-6 space-y-3">
          <Button
            onClick={onPlayAgain}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold"
          >
            Play Again
          </Button>
          <Button onClick={onHome} variant="outline" className="w-full font-semibold bg-transparent">
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  )
}
