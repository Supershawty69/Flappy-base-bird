"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import GameOverModal from "@/components/game-over-modal"

interface GameScreenProps {
  onNavigate: (page: "landing" | "game" | "leaderboard" | "rewards") => void
  walletAddress: string | null
}

interface Bird {
  y: number
  velocity: number
}

interface Pipe {
  x: number
  gapY: number
  scored: boolean
}

const GAME_WIDTH = 400
const GAME_HEIGHT = 600
const BIRD_SIZE = 30
const BIRD_X = 50 // Define bird X position as constant for accurate collision
const PIPE_WIDTH = 60
const PIPE_GAP = 160
const PIPE_SPACING = 200
const INITIAL_LIVES = 10
const GRAVITY = 0.5
const JUMP_STRENGTH = -10

export default function GameScreen({ onNavigate, walletAddress }: GameScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [bird, setBird] = useState<Bird>({ y: GAME_HEIGHT / 2, velocity: 0 })
  const [pipes, setPipes] = useState<Pipe[]>([])
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(INITIAL_LIVES)
  const [gameActive, setGameActive] = useState(true)
  const [isPaused, setIsPaused] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [showGameOver, setShowGameOver] = useState(false)
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null)
  const pipeGeneratorRef = useRef<NodeJS.Timeout | null>(null)
  const animationFrameRef = useRef<number | null>(null)

  useEffect(() => {
    const storedData = localStorage.getItem("flappyBaseBirdLives")
    if (storedData) {
      const { lives: storedLives, timestamp } = JSON.parse(storedData)
      const now = Date.now()
      const hoursPassed = (now - timestamp) / (1000 * 60 * 60)

      if (hoursPassed >= 24) {
        // Reset lives after 24 hours
        setLives(INITIAL_LIVES)
        localStorage.setItem("flappyBaseBirdLives", JSON.stringify({ lives: INITIAL_LIVES, timestamp: now }))
      } else {
        setLives(storedLives)
      }
    } else {
      // First time - set initial lives
      localStorage.setItem("flappyBaseBirdLives", JSON.stringify({ lives: INITIAL_LIVES, timestamp: Date.now() }))
    }
  }, [])

  useEffect(() => {
    if (lives > 0) {
      localStorage.setItem("flappyBaseBirdLives", JSON.stringify({ lives, timestamp: Date.now() }))
    }
  }, [lives])

  // Handle bird jump
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === "Space" && gameActive && !isPaused) {
        e.preventDefault()
        setBird((prev) => ({ ...prev, velocity: JUMP_STRENGTH }))
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [gameActive, isPaused])

  // Handle touch/click for mobile
  const handleJump = () => {
    if (gameActive && !isPaused) {
      setBird((prev) => ({ ...prev, velocity: JUMP_STRENGTH }))
    }
  }

  useEffect(() => {
    if (!gameActive || isPaused) return

    let lastTime = Date.now()
    const gameLoop = () => {
      const now = Date.now()
      const deltaTime = Math.min((now - lastTime) / 16.67, 1) // Cap at 60fps
      lastTime = now

      setBird((prevBird) => {
        const newBird = { ...prevBird }
        newBird.velocity += GRAVITY * deltaTime
        newBird.y += newBird.velocity * deltaTime

        // Check boundaries
        if (newBird.y + BIRD_SIZE > GAME_HEIGHT || newBird.y < 0) {
          setLives((prev) => {
            const newLives = prev - 1
            if (newLives <= 0) {
              setGameActive(false)
              setShowGameOver(true)
            } else {
              // Auto-restart the game
              setScore(0)
              setSpeed(1)
              setPipes([])
            }
            return newLives
          })
          newBird.y = GAME_HEIGHT / 2
          newBird.velocity = 0
        }

        return newBird
      })

      setPipes((prevPipes) => {
        let newPipes = prevPipes.map((pipe) => ({
          ...pipe,
          x: pipe.x - 3 * speed * deltaTime,
        }))

        // Remove off-screen pipes
        newPipes = newPipes.filter((pipe) => pipe.x > -PIPE_WIDTH)

        newPipes.forEach((pipe) => {
          // Bird bounding box
          const birdLeft = BIRD_X - BIRD_SIZE / 2
          const birdRight = BIRD_X + BIRD_SIZE / 2
          const birdTop = bird.y - BIRD_SIZE / 2
          const birdBottom = bird.y + BIRD_SIZE / 2

          // Pipe bounding boxes
          const topPipeBottom = pipe.gapY
          const bottomPipeTop = pipe.gapY + PIPE_GAP
          const pipeLeft = pipe.x
          const pipeRight = pipe.x + PIPE_WIDTH

          // Check if bird overlaps with top pipe
          const hitsTopPipe =
            birdRight > pipeLeft && birdLeft < pipeRight && birdTop < topPipeBottom && birdBottom > pipe.gapY - 10

          // Check if bird overlaps with bottom pipe
          const hitsBottomPipe =
            birdRight > pipeLeft && birdLeft < pipeRight && birdTop < bottomPipeTop + 10 && birdBottom > bottomPipeTop

          if (hitsTopPipe || hitsBottomPipe) {
            setLives((prev) => {
              const newLives = prev - 1
              if (newLives <= 0) {
                setGameActive(false)
                setShowGameOver(true)
              } else {
                // Auto-restart the game
                setScore(0)
                setSpeed(1)
                setPipes([])
              }
              return newLives
            })
          }
        })

        // Award points for passing pipes
        newPipes.forEach((pipe) => {
          if (!pipe.scored && pipe.x < 50 && pipe.x > 40) {
            setScore((prev) => prev + 10)
            pipe.scored = true
          }
        })

        return newPipes
      })

      // Increase difficulty every 20 seconds
      setSpeed((prev) => Math.min(prev + 0.00005 * deltaTime, 3))

      animationFrameRef.current = requestAnimationFrame(gameLoop)
    }

    animationFrameRef.current = requestAnimationFrame(gameLoop)

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current)
    }
  }, [gameActive, isPaused, bird.y, speed])

  // Pipe generator
  useEffect(() => {
    if (!gameActive || isPaused) return

    pipeGeneratorRef.current = setInterval(() => {
      const gapY = Math.random() * (GAME_HEIGHT - PIPE_GAP - 100) + 50
      setPipes((prev) => [...prev, { x: GAME_WIDTH, gapY, scored: false }])
    }, 2000)

    return () => {
      if (pipeGeneratorRef.current) clearInterval(pipeGeneratorRef.current)
    }
  }, [gameActive, isPaused])

  // Draw game
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Clear canvas with sky gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, GAME_HEIGHT)
    gradient.addColorStop(0, "#87CEEB")
    gradient.addColorStop(1, "#E0F6FF")
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT)

    // Draw clouds
    ctx.fillStyle = "rgba(255, 255, 255, 0.7)"
    ctx.beginPath()
    ctx.arc(80, 80, 30, 0, Math.PI * 2)
    ctx.arc(120, 80, 40, 0, Math.PI * 2)
    ctx.arc(160, 80, 30, 0, Math.PI * 2)
    ctx.fill()

    ctx.beginPath()
    ctx.arc(280, 150, 35, 0, Math.PI * 2)
    ctx.arc(320, 150, 45, 0, Math.PI * 2)
    ctx.arc(360, 150, 35, 0, Math.PI * 2)
    ctx.fill()

    // Bird body
    ctx.fillStyle = "#FF3B3B"
    ctx.beginPath()
    ctx.ellipse(50, bird.y, 12, 15, 0, 0, Math.PI * 2)
    ctx.fill()

    // Bird head
    ctx.beginPath()
    ctx.arc(58, bird.y - 8, 8, 0, Math.PI * 2)
    ctx.fill()

    // Bird beak
    ctx.fillStyle = "#FFB800"
    ctx.beginPath()
    ctx.moveTo(64, bird.y - 8)
    ctx.lineTo(72, bird.y - 7)
    ctx.lineTo(64, bird.y - 9)
    ctx.closePath()
    ctx.fill()

    // Bird wings (animated based on velocity)
    ctx.fillStyle = "#E63030"
    const wingAngle = Math.sin(Date.now() / 100) * 0.3
    ctx.save()
    ctx.translate(50, bird.y)
    ctx.rotate(wingAngle)
    ctx.beginPath()
    ctx.ellipse(-8, 0, 10, 6, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    // Bird eye
    ctx.fillStyle = "white"
    ctx.beginPath()
    ctx.arc(62, bird.y - 10, 4, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = "black"
    ctx.beginPath()
    ctx.arc(63, bird.y - 10, 2, 0, Math.PI * 2)
    ctx.fill()

    // Draw pipes with gradient
    pipes.forEach((pipe) => {
      // Top pipe with gradient
      const topGradient = ctx.createLinearGradient(pipe.x, 0, pipe.x, pipe.gapY)
      topGradient.addColorStop(0, "#0052FF")
      topGradient.addColorStop(1, "#1E1E1E")
      ctx.fillStyle = topGradient
      ctx.fillRect(pipe.x, 0, PIPE_WIDTH, pipe.gapY)

      // Bottom pipe with gradient
      const bottomGradient = ctx.createLinearGradient(pipe.x, pipe.gapY + PIPE_GAP, pipe.x, GAME_HEIGHT)
      bottomGradient.addColorStop(0, "#1E1E1E")
      bottomGradient.addColorStop(1, "#0052FF")
      ctx.fillStyle = bottomGradient
      ctx.fillRect(pipe.x, pipe.gapY + PIPE_GAP, PIPE_WIDTH, GAME_HEIGHT - pipe.gapY - PIPE_GAP)

      // Pipe borders for visual appeal
      ctx.strokeStyle = "#0052FF"
      ctx.lineWidth = 2
      ctx.strokeRect(pipe.x, 0, PIPE_WIDTH, pipe.gapY)
      ctx.strokeRect(pipe.x, pipe.gapY + PIPE_GAP, PIPE_WIDTH, GAME_HEIGHT - pipe.gapY - PIPE_GAP)
    })
  }, [bird, pipes])

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      {/* Game Container */}
      <div className="relative w-full max-w-md">
        {/* Score Display */}
        <div className="absolute top-3 left-3 z-10 bg-gradient-to-r from-primary to-accent text-white px-4 py-2 rounded-lg font-bold text-xl shadow-lg border border-primary/50">
          {score}
        </div>

        {/* Lives Display */}
        <div className="absolute top-3 right-3 z-10 bg-gradient-to-r from-accent to-primary text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 shadow-lg border border-accent/50 text-lg">
          <span>❤️</span>
          <span>{lives}</span>
        </div>

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          width={GAME_WIDTH}
          height={GAME_HEIGHT}
          onClick={handleJump}
          className="w-full border-4 border-primary rounded-lg shadow-2xl cursor-pointer bg-sky-300 hover:shadow-primary/50 transition-shadow"
        />

        <div className="flex gap-3 justify-center mt-4">
          <Button
            onClick={() => {
              setScore(0)
              setSpeed(1)
              setBird({ y: GAME_HEIGHT / 2, velocity: 0 })
              setPipes([])
              setGameActive(true)
              setShowGameOver(false)
            }}
            className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-bold py-2 rounded-lg"
          >
            Restart
          </Button>
        </div>

        <div className="text-center mt-4 text-muted-foreground text-xs">
          <p className="font-semibold">Tap to jump</p>
        </div>
      </div>

      {/* Game Over Modal */}
      {showGameOver && (
        <GameOverModal
          score={score}
          onPlayAgain={() => {
            setScore(0)
            setLives(INITIAL_LIVES)
            setSpeed(1)
            setBird({ y: GAME_HEIGHT / 2, velocity: 0 })
            setPipes([])
            setGameActive(true)
            setShowGameOver(false)
          }}
          onHome={() => onNavigate("landing")}
          onBuyLives={() => {
            setLives((prev) => prev + 10)
            setScore(0)
            setSpeed(1)
            setBird({ y: GAME_HEIGHT / 2, velocity: 0 })
            setPipes([])
            setGameActive(true)
            setShowGameOver(false)
          }}
        />
      )}
    </div>
  )
}
