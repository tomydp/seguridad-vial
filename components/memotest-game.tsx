"use client"

import Image from "next/image"
import { useCallback, useEffect, useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { memotestCards, type AgeCategory } from "@/lib/game-data"

interface MemotestGameProps {
  playerName: string
  playerAge: number
  playerDni?: string
  playerPhone?: string
  category: AgeCategory
  onFinish: () => void
}

interface GameCard {
  id: string
  content: string
  type: "image"
  pairId: number
  imageSrc: string
}

interface TurnLogEntry {
  moveNumber: number
  pairId: number | null
  matched: boolean
  movedAt: string
}

const computeScore = (moves: number) => Math.max(0, 1000 - moves * 10)
const PAIRS_PER_GAME = 9

const buildDeck = (): GameCard[] => {
  const pairsToUse = Math.min(PAIRS_PER_GAME, memotestCards.length)
  const selection = shuffleDeck(memotestCards).slice(0, pairsToUse)
  const deck: GameCard[] = []
  selection.forEach((card) => {
    deck.push(
      {
        id: `card-${card.id}-a`,
        content: card.label,
        type: "image",
        pairId: card.id,
        imageSrc: card.imageSrc,
      },
      {
        id: `card-${card.id}-b`,
        content: card.label,
        type: "image",
        pairId: card.id,
        imageSrc: card.imageSrc,
      },
    )
  })
  return deck
}

const shuffleDeck = <T,>(items: T[]): T[] => {
  const array = [...items]
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[array[i], array[j]] = [array[j], array[i]]
  }
  return array
}

export function MemotestGame({
  playerName,
  playerAge,
  playerDni,
  playerPhone,
  category,
  onFinish,
}: MemotestGameProps) {
  const [cards, setCards] = useState<GameCard[]>([])
  const [flipped, setFlipped] = useState<string[]>([])
  const [matched, setMatched] = useState<string[]>([])
  const [moves, setMoves] = useState(0)
  const [gameStatus, setGameStatus] = useState<"playing" | "finished">("playing")
  const [turnLog, setTurnLog] = useState<TurnLogEntry[]>([])
  const [startedAt, setStartedAt] = useState<number>(() => Date.now())

  const totalCards = cards.length
  const totalPairs = useMemo(() => totalCards / 2, [totalCards])
  const score = useMemo(() => computeScore(moves), [moves])

  const initializeGame = useCallback(() => {
    const newDeck = shuffleDeck(buildDeck())
    setCards(newDeck)
    setFlipped([])
    setMatched([])
    setMoves(0)
    setTurnLog([])
    setGameStatus("playing")
    setStartedAt(Date.now())
  }, [])

  useEffect(() => {
    initializeGame()
  }, [initializeGame])

  const handleCardClick = (cardId: string) => {
    if (gameStatus !== "playing") return
    if (flipped.length === 2 || flipped.includes(cardId) || matched.includes(cardId)) return

    const newFlipped = [...flipped, cardId]
    setFlipped(newFlipped)

    if (newFlipped.length === 2) {
      const [firstId, secondId] = newFlipped
      const firstCard = cards.find((c) => c.id === firstId)
      const secondCard = cards.find((c) => c.id === secondId)

      const isMatch = Boolean(firstCard && secondCard && firstCard.pairId === secondCard.pairId)
      const pairId = firstCard?.pairId ?? secondCard?.pairId ?? null
      const moveNumber = moves + 1

      setMoves(moveNumber)
      setTurnLog((prev) => [
        ...prev,
        {
          moveNumber,
          pairId,
          matched: isMatch,
          movedAt: new Date().toISOString(),
        },
      ])

      if (isMatch && firstCard && secondCard) {
        setTimeout(() => {
          setMatched((prev) => [...prev, firstId, secondId])
          setFlipped([])
        }, 500)
      } else {
        setTimeout(() => {
          setFlipped([])
        }, 1000)
      }
    }
  }

  const finishGame = useCallback(() => {
    if (gameStatus !== "playing") return

    setGameStatus("finished")
    const timeSpent = Math.max(0, Math.round((Date.now() - startedAt) / 1000))
    const finalScore = computeScore(moves)
    const matchedPairsCount = matched.length / 2
    const wrongAttemptsCount = Math.max(0, moves - matchedPairsCount)

    if (playerDni && playerPhone) {
      void (async () => {
        try {
          await fetch("/api/memotest-sessions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              player: {
                name: playerName,
                age: playerAge,
                dni: playerDni,
                phone: playerPhone,
              },
              category,
              score: finalScore,
              moves,
              timeSpent,
              totalPairs: totalPairs || PAIRS_PER_GAME,
              matchedPairs: matchedPairsCount,
              wrongAttempts: wrongAttemptsCount,
              turns: turnLog,
            }),
          })
        } catch (error) {
          console.error("[MemotestGame] No se pudo guardar la partida", error)
        }
      })()
    }
  }, [
    category,
    gameStatus,
    matched.length,
    moves,
    playerAge,
    playerDni,
    playerName,
    playerPhone,
    startedAt,
    totalPairs,
    turnLog,
  ])

  useEffect(() => {
    if (gameStatus === "playing" && totalCards > 0 && matched.length === totalCards) {
      finishGame()
    }
  }, [finishGame, gameStatus, matched.length, totalCards])

  const getMessage = () => {
    if (moves <= 12) return "🏆 ¡Memoria Excepcional!"
    if (moves <= 18) return "🌟 ¡Muy Buena Memoria!"
    if (moves <= 25) return "👍 ¡Buen Trabajo!"
    return "📚 ¡Seguí Practicando!"
  }

  if (gameStatus === "finished") {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
        <Card className="w-full max-w-xl lg:max-w-2xl shadow-2xl border-4">
          <CardHeader className="text-center space-y-4">
            <div className="text-3xl lg:text-4xl">🎉</div>
            <CardTitle className="text-2xl lg:text-3xl font-bold">¡Completado!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 sm:space-y-6 text-center">
            <div className="space-y-4">
              <div className="text-2xl lg:text-4xl font-bold text-primary">{score}</div>
              <p className="text-lg lg:text-xl font-semibold">puntos</p>
              <div className="p-4 lg:p-6 bg-primary/10 rounded-xl">
                <p className="text-base lg:text-xl font-bold text-balance">{getMessage()}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 text-left">
                <div className="p-3 sm:p-4 bg-card rounded-lg border-2">
                  <p className="text-xs lg:text-sm text-muted-foreground">Movimientos</p>
                  <p className="text-lg lg:text-2xl font-bold">{moves}</p>
                </div>
                <div className="p-3 sm:p-4 bg-card rounded-lg border-2">
                  <p className="text-xs lg:text-sm text-muted-foreground">Parejas</p>
                  <p className="text-lg lg:text-2xl font-bold">
                    {totalPairs || PAIRS_PER_GAME}
                  </p>
                </div>
              </div>
            </div>
            <Button size="lg" className="w-full text-base lg:text-lg" onClick={onFinish}>
              Volver al Menú
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (cards.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
        <Card className="w-full max-w-lg shadow-2xl border-4 space-y-4">
          <CardHeader className="text-center space-y-3">
            <div className="text-3xl lg:text-4xl">🤔</div>
            <CardTitle className="text-xl lg:text-2xl font-bold">No hay cartas disponibles</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-center text-muted-foreground">
            <p>Revisá el seed de Prisma o recargá la página para intentar nuevamente.</p>
            <Button size="lg" variant="outline" onClick={initializeGame}>
              Reintentar
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
      <Card className="w-full max-w-7xl shadow-2xl border-4">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-lg lg:text-2xl">Memotest de Señales</CardTitle>
              <p className="text-sm lg:text-base text-muted-foreground">Encuentra las parejas</p>
            </div>
            <div className="text-right">
              <p className="text-xs lg:text-sm text-muted-foreground">Movimientos</p>
              <p className="text-xl lg:text-3xl font-bold text-primary">{moves}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-4 lg:gap-6">
            {cards.map((card) => {
              const isFlipped = flipped.includes(card.id) || matched.includes(card.id)
              const isMatched = matched.includes(card.id)

              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleCardClick(card.id)}
                  disabled={isMatched || gameStatus !== "playing"}
                  className={`relative aspect-square overflow-hidden rounded-lg sm:rounded-xl border-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary ${
                    gameStatus === "playing" ? "hover:scale-105 active:scale-95" : "cursor-not-allowed opacity-70"
                  } ${
                    isFlipped
                      ? isMatched
                        ? "bg-primary/10 border-primary"
                        : "bg-secondary/10 border-secondary"
                      : `bg-muted border-muted ${gameStatus === "playing" ? "hover:bg-muted/80" : ""}`
                  }`}
                >
                  {isFlipped ? (
                    <div className="flex h-full w-full items-center justify-center p-2 sm:p-3 lg:p-4">
                      <div className="relative h-full w-full">
                        <Image
                          src={card.imageSrc}
                          alt={card.content}
                          fill
                          sizes="(max-width: 640px) 30vw, (max-width: 1024px) 18vw, (max-width: 1536px) 12vw, 10vw"
                          className="object-contain"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-2xl lg:text-4xl">
                      <span>🚦</span>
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
