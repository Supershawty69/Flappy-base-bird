"use client"

import { useState } from "react"
import LandingPage from "@/components/landing-page"
import GameScreen from "@/components/game-screen"
import LeaderboardPage from "@/components/leaderboard-page"
import RewardsPage from "@/components/rewards-page"
import WalletModal from "@/components/wallet-modal"

type Page = "landing" | "game" | "leaderboard" | "rewards"

export default function Home() {
  const [currentPage, setCurrentPage] = useState<Page>("landing")
  const [isWalletConnected, setIsWalletConnected] = useState(false)
  const [walletAddress, setWalletAddress] = useState<string | null>(null)
  const [showWalletModal, setShowWalletModal] = useState(false)

  const handlePlayNow = () => {
    if (!isWalletConnected) {
      setShowWalletModal(true)
    } else {
      setCurrentPage("game")
    }
  }

  const handleWalletConnect = (address: string) => {
    setWalletAddress(address)
    setIsWalletConnected(true)
    setShowWalletModal(false)
    setCurrentPage("game")
  }

  const handleNavigate = (page: Page) => {
    setCurrentPage(page)
  }

  return (
    <main className="min-h-screen bg-background">
      {currentPage === "landing" && <LandingPage onPlayNow={handlePlayNow} onNavigate={handleNavigate} />}
      {currentPage === "game" && <GameScreen onNavigate={handleNavigate} walletAddress={walletAddress} />}
      {currentPage === "leaderboard" && <LeaderboardPage onNavigate={handleNavigate} />}
      {currentPage === "rewards" && <RewardsPage onNavigate={handleNavigate} />}

      {showWalletModal && <WalletModal onConnect={handleWalletConnect} onClose={() => setShowWalletModal(false)} />}
    </main>
  )
}
