"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { memotestCards, type AgeCategory } from "@/lib/game-data"
import { saveScore } from "@/lib/storage"

interface MemotestGameProps {
  playerName: string
  playerAge: number
  category: AgeCategory
  onFinish: () => void
}

interface GameCard {
  id: string
  content: string
  type: "sign" | "meaning"
  pairId: number
  emoji: string
}

export function MemotestGame({ playerName, playerAge, category, onFinish }: MemotestGameProps) {
  const [cards, setCards] = useState<GameCard[]>([])
  const [flipped, setFlipped] = useState<string[]>([])
  const [matched, setMatched] = useState<string[]>([])
  const [moves, setMoves] = useState(0)
  const [gameStatus, setGameStatus] = useState<"playing" | "finished">("playing")

  useEffect(() => {
    initializeGame()
  }, [])

  const initializeGame = () => {
    const gameCards: GameCard[] = []
    memotestCards.forEach((card) => {
      gameCards.push({
        id: `sign-${card.id}`,
        content: card.sign,
        type: "sign",
        pairId: card.id,
        emoji: card.emoji,
      })
      gameCards.push({
        id: `meaning-${card.id}`,
        content: card.meaning,
        type: "meaning",
        pairId: card.id,
        emoji: card.emoji,
      })
    })
    setCards(shuffleArray(gameCards))
  }

  const shuffleArray = <T,>(array: T[]): T[] => {
    const newArray = [...array]
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[newArray[i], newArray[j]] = [newArray[j], newArray[i]]
    }
    return newArray
  }

  const handleCardClick = (cardId: string) => {
    if (flipped.length === 2 || flipped.includes(cardId) || matched.includes(cardId)) {
      return
    }

    const newFlipped = [...flipped, cardId]
    setFlipped(newFlipped)

    if (newFlipped.length === 2) {
      setMoves((prev) => prev + 1)
      const [first, second] = newFlipped
      const firstCard = cards.find((c) => c.id === first)
      const secondCard = cards.find((c) => c.id === second)

      if (firstCard && secondCard && firstCard.pairId === secondCard.pairId) {
        setTimeout(() => {
          setMatched((prev) => [...prev, first, second])
          setFlipped([])

          if (matched.length + 2 === cards.length) {
            finishGame()
          }
        }, 500)
      } else {
        setTimeout(() => {
          setFlipped([])
        }, 1000)
      }
    }
  }

  const finishGame = () => {
    setGameStatus("finished")
    const score = Math.max(0, 1000 - moves * 10)
    saveScore({
      name: playerName,
      age: playerAge,
      category,
      score,
      game: "memotest",
      timestamp: Date.now(),
    })
  }

  const getMessage = () => {
    if (moves <= 12) return "🏆 ¡Memoria Excepcional!"
    if (moves <= 18) return "🌟 ¡Muy Buena Memoria!"
    if (moves <= 25) return "👍 ¡Buen Trabajo!"
    return "📚 ¡Seguí Practicando!"
  }

  if (gameStatus === "finished") {
    const score = Math.max(0, 1000 - moves * 10)
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
        <Card className="w-full max-w-2xl shadow-2xl border-4">
          <CardHeader className="text-center space-y-4">
            <div className="text-5xl sm:text-7xl">🎉</div>
            <CardTitle className="text-2xl sm:text-4xl font-bold">¡Completado!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 sm:space-y-6 text-center">
            <div className="space-y-4">
              <div className="text-4xl sm:text-6xl font-bold text-primary">{score}</div>
              <p className="text-xl sm:text-2xl font-semibold">puntos</p>
              <div className="p-4 sm:p-6 bg-primary/10 rounded-xl">
                <p className="text-lg sm:text-2xl font-bold text-balance">{getMessage()}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 text-left">
                <div className="p-3 sm:p-4 bg-card rounded-lg border-2">
                  <p className="text-xs sm:text-sm text-muted-foreground">Movimientos</p>
                  <p className="text-2xl sm:text-3xl font-bold">{moves}</p>
                </div>
                <div className="p-3 sm:p-4 bg-card rounded-lg border-2">
                  <p className="text-xs sm:text-sm text-muted-foreground">Parejas</p>
                  <p className="text-2xl sm:text-3xl font-bold">{memotestCards.length}</p>
                </div>
              </div>
            </div>
            <Button size="lg" className="w-full text-lg sm:text-xl" onClick={onFinish}>
              Volver al Menú
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
      <Card className="w-full max-w-5xl shadow-2xl border-4">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-xl sm:text-3xl">Memotest de Señales</CardTitle>
              <p className="text-sm sm:text-base text-muted-foreground">Encuentra las parejas</p>
            </div>
            <div className="text-right">
              <p className="text-xs sm:text-sm text-muted-foreground">Movimientos</p>
              <p className="text-2xl sm:text-4xl font-bold text-primary">{moves}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-4">
            {cards.map((card) => {
              const isFlipped = flipped.includes(card.id) || matched.includes(card.id)
              const isMatched = matched.includes(card.id)

              return (
                <button
                  key={card.id}
                  onClick={() => handleCardClick(card.id)}
                  disabled={isMatched}
                  className={`aspect-square rounded-lg sm:rounded-xl text-center p-2 sm:p-4 font-bold text-sm sm:text-lg transition-all transform hover:scale-105 active:scale-95 ${
                    isFlipped
                      ? isMatched
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground"
                      : "bg-muted hover:bg-muted/80"
                  }`}
                >
                  {isFlipped ? (
                    <div className="flex flex-col items-center justify-center h-full gap-1 sm:gap-2">
                      <span className="text-2xl sm:text-4xl">{card.emoji}</span>
                      <span className="text-xs sm:text-sm leading-tight text-balance">{card.content}</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <span className="text-3xl sm:text-5xl">🚦</span>
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
