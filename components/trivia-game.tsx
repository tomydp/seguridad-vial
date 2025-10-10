"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { triviaQuestions, type AgeCategory, type TriviaQuestion } from "@/lib/game-data"

interface TriviaGameProps {
  playerName: string
  playerAge: number
  playerDni?: string
  playerPhone?: string
  category: AgeCategory
  onFinish: () => void
}

interface TriviaRound {
  question: TriviaQuestion
  options: string[]
}

interface TriviaTurnLogEntry {
  questionId: number
  selectedOption: string
  correctAnswer: string
  isCorrect: boolean
  answeredAt: string
  timeSpent: number
}

const QUESTIONS_PER_GAME = 10

const shuffle = <T,>(items: T[]): T[] => {
  const array = [...items]
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[array[i], array[j]] = [array[j], array[i]]
  }
  return array
}

const buildOptions = (question: TriviaQuestion, pool: TriviaQuestion[]): string[] => {
  const distractors = pool
    .filter((item) => item.id !== question.id)
    .map((item) => item.answer)
  const picked = shuffle(distractors).slice(0, Math.min(3, distractors.length))
  return shuffle([question.answer, ...picked])
}

const buildTriviaDeck = (): TriviaRound[] => {
  const totalAvailable = triviaQuestions.length
  if (!totalAvailable) return []

  const sliceSize = Math.min(QUESTIONS_PER_GAME, totalAvailable)
  const pool = shuffle(triviaQuestions).slice(0, sliceSize)

  return pool.map((question) => ({
    question,
    options: buildOptions(question, triviaQuestions),
  }))
}

export function TriviaGame({
  playerName,
  playerAge,
  playerDni,
  playerPhone,
  category,
  onFinish,
}: TriviaGameProps) {
  const [rounds, setRounds] = useState<TriviaRound[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState<TriviaTurnLogEntry[]>([])
  const [gameStatus, setGameStatus] = useState<"playing" | "finished">("playing")
  const [questionStartedAt, setQuestionStartedAt] = useState(() => Date.now())
  const [startedAt, setStartedAt] = useState(() => Date.now())

  const currentRound = rounds[currentIndex]
  const currentAnswer = answers[currentIndex]
  const questionsCount = rounds.length
  const answeredCount = answers.filter(Boolean).length
  const correctCount = answers.filter((entry) => entry?.isCorrect).length
  const wrongCount = answeredCount - correctCount
  const progress = questionsCount ? Math.round((answeredCount / questionsCount) * 100) : 0
  const accuracy = answeredCount ? Math.round((correctCount / answeredCount) * 100) : 0

  const message = useMemo(() => {
    if (accuracy === 100) return "🚀 ¡Impecable! Dominás la seguridad vial."
    if (accuracy >= 80) return "👏 ¡Excelente! Estás muy preparado/a."
    if (accuracy >= 60) return "💪 Buen trabajo, seguí repasando."
    if (accuracy >= 40) return "📘 Vamos bien, repasemos algunos conceptos."
    return "🌱 Cada respuesta suma, seguí practicando."
  }, [accuracy])

  const initializeGame = useCallback(() => {
    const deck = buildTriviaDeck()
    setRounds(deck)
    setCurrentIndex(0)
    setScore(0)
    setAnswers([])
    setGameStatus("playing")
    setQuestionStartedAt(Date.now())
    setStartedAt(Date.now())
  }, [])

  useEffect(() => {
    initializeGame()
  }, [initializeGame])

  const handleSelectOption = (option: string) => {
    if (!currentRound || currentAnswer || gameStatus !== "playing") return

    const elapsedSeconds = Math.max(0, Math.round((Date.now() - questionStartedAt) / 1000))
    const isCorrect = option.trim().toLowerCase() === currentRound.question.answer.trim().toLowerCase()
    const updatedEntry: TriviaTurnLogEntry = {
      questionId: currentRound.question.id,
      selectedOption: option,
      correctAnswer: currentRound.question.answer,
      isCorrect,
      answeredAt: new Date().toISOString(),
      timeSpent: elapsedSeconds,
    }

    setAnswers((prev) => {
      const next = [...prev]
      next[currentIndex] = updatedEntry
      return next
    })
    if (isCorrect) {
      setScore((prev) => prev + 100)
    }
  }

  const goToNextQuestion = () => {
    if (currentIndex >= questionsCount - 1) {
      finishGame()
    } else {
      setCurrentIndex((prev) => prev + 1)
      setQuestionStartedAt(Date.now())
    }
  }

  const finishGame = () => {
    if (gameStatus === "finished") return
    setGameStatus("finished")

    const totalTime = Math.max(0, Math.round((Date.now() - startedAt) / 1000))

    if (playerDni && playerPhone) {
      void (async () => {
        try {
          await fetch("/api/trivia-sessions", {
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
              score,
              totalQuestions: questionsCount,
              correctAnswers: correctCount,
              wrongAnswers: wrongCount,
              timeSpent: totalTime,
              turns: answers.filter(Boolean),
            }),
          })
        } catch (error) {
          console.error("[TriviaGame] No se pudo guardar la partida", error)
        }
      })()
    }
  }

  if (gameStatus === "finished") {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
        <Card className="w-full max-w-3xl shadow-2xl border-4">
          <CardHeader className="text-center space-y-3">
            <div className="text-3xl lg:text-5xl">🎉</div>
            <CardTitle className="text-2xl lg:text-3xl font-bold">Trivia completada</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-center">
            <div className="space-y-4">
              <p className="text-base lg:text-lg text-muted-foreground">{message}</p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl border bg-card">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Puntaje</p>
                  <p className="text-xl lg:text-2xl font-bold text-primary">{score}</p>
                </div>
                <div className="p-3 rounded-xl border bg-card">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Correctas</p>
                  <p className="text-xl lg:text-2xl font-bold text-emerald-600">{correctCount}</p>
                </div>
                <div className="p-3 rounded-xl border bg-card">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Incorrectas</p>
                  <p className="text-xl lg:text-2xl font-bold text-destructive">{wrongCount}</p>
                </div>
                <div className="p-3 rounded-xl border bg-card">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Precisión</p>
                  <p className="text-xl lg:text-2xl font-bold text-secondary">{accuracy}%</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button size="lg" className="flex-1 text-base lg:text-lg" onClick={initializeGame}>
                Jugar de nuevo
              </Button>
              <Button size="lg" variant="outline" className="flex-1 text-base lg:text-lg" onClick={onFinish}>
                Volver al menú
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!currentRound) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
        <Card className="w-full max-w-xl shadow-2xl border-4">
          <CardHeader className="text-center space-y-3">
            <div className="text-3xl lg:text-4xl">🤔</div>
            <CardTitle className="text-xl lg:text-2xl font-bold">No hay preguntas disponibles</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-center text-muted-foreground">
            <p>Revisá la configuración de la trivia o recargá la página para intentarlo nuevamente.</p>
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
      <Card className="w-full max-w-3xl lg:max-w-4xl shadow-2xl border-4">
        <CardHeader className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg lg:text-2xl font-bold">Trivia Seguridad Vial</CardTitle>
              <p className="text-muted-foreground text-sm lg:text-base">
                Pregunta {currentIndex + 1} de {questionsCount}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Puntaje</p>
              <p className="text-xl lg:text-2xl font-bold text-primary">{score}</p>
            </div>
          </div>
          <Progress value={progress} className="h-2 lg:h-3" />
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <span className="inline-flex items-center rounded-full bg-secondary/40 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-secondary-foreground">
              {currentRound.question.category === "preguntas" && "Conceptos clave"}
              {currentRound.question.category === "mitos" && "Mitos y creencias"}
              {currentRound.question.category === "infracciones" && "Infracciones"}
              {currentRound.question.category === "consejos" && "Consejos de conducción"}
            </span>
            <h2 className="text-base lg:text-xl font-semibold text-balance">{currentRound.question.question}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentRound.options.map((option) => {
              const isSelected = currentAnswer?.selectedOption === option
              const isCorrect = currentAnswer?.isCorrect && currentRound.question.answer === option
              const isWrongSelected = isSelected && !currentAnswer?.isCorrect

              return (
                <Button
                  key={option}
                  type="button"
                  variant="outline"
                  className={`h-auto whitespace-normal text-left p-4 text-sm lg:text-base transition-all ${
                    isCorrect ? "border-green-500 bg-green-100 text-green-900" : ""
                  } ${isWrongSelected ? "border-red-500 bg-red-100 text-red-900" : ""}`}
                  onClick={() => handleSelectOption(option)}
                  disabled={Boolean(currentAnswer)}
                >
                  {option}
                </Button>
              )
            })}
          </div>
          <div className="flex justify-between items-center">
            <p className="text-sm text-muted-foreground">
              {answeredCount} de {questionsCount} respondidas • Precisión {accuracy}%
            </p>
            <Button
              size="lg"
              onClick={goToNextQuestion}
              disabled={!currentAnswer}
              variant={currentIndex === questionsCount - 1 ? "default" : "secondary"}
            >
              {currentIndex === questionsCount - 1 ? "Finalizar" : "Siguiente"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
