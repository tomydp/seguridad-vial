"use client"

import type React from "react"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { roscoQuestions, type AgeCategory } from "@/lib/game-data"
import { saveScore } from "@/lib/storage"

interface RoscoGameProps {
  playerName: string
  playerAge: number
  category: AgeCategory
  onFinish: () => void
}

function CircularRosco({
  currentIndex,
  answeredQuestions,
  correctAnswers,
}: {
  currentIndex: number
  answeredQuestions: boolean[]
  correctAnswers: boolean[]
}) {
  const letters = roscoQuestions.map((q) => q.letter)
  const totalLetters = letters.length
  const radius = 140 // Reduced for mobile
  const centerX = 200
  const centerY = 200

  return (
    <div className="relative w-full max-w-[400px] sm:max-w-[500px] h-[400px] sm:h-[500px] mx-auto">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 400 400"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Outer ring background */}
        <circle
          cx={centerX}
          cy={centerY}
          r={radius + 30}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="60"
          opacity="0.1"
        />

        {/* Letter circles positioned on the ring */}
        {letters.map((letter, idx) => {
          const angle = (idx * 360) / totalLetters - 90
          const radian = (angle * Math.PI) / 180
          const x = centerX + radius * Math.cos(radian)
          const y = centerY + radius * Math.sin(radian)

          const isAnswered = answeredQuestions[idx]
          const isCorrect = correctAnswers[idx]
          const isCurrent = idx === currentIndex

          let fillColor = "hsl(var(--muted))"
          let strokeColor = "hsl(var(--border))"
          let textColor = "hsl(var(--muted-foreground))"

          if (isAnswered) {
            if (isCorrect) {
              fillColor = "hsl(142 76% 36%)" // green
              textColor = "white"
            } else {
              fillColor = "hsl(0 84% 60%)" // red
              textColor = "white"
            }
          } else if (isCurrent) {
            fillColor = "hsl(var(--primary))"
            strokeColor = "hsl(var(--primary))"
            textColor = "white"
          }

          return (
            <g key={`${letter}-${idx}`}>
              <circle cx={x} cy={y} r={24} fill={fillColor} stroke={strokeColor} strokeWidth={isCurrent ? 4 : 2} />
              <text
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                className="font-bold"
                style={{ fontSize: "20px", fill: textColor }}
              >
                {letter}
              </text>
            </g>
          )
        })}

        {/* Center text - SEGURIDAD VIAL */}
        <text
          x={centerX}
          y={centerY - 12}
          textAnchor="middle"
          className="fill-primary font-bold"
          style={{ fontSize: "28px" }}
        >
          SEGURIDAD
        </text>
        <text
          x={centerX}
          y={centerY + 20}
          textAnchor="middle"
          className="fill-primary font-bold"
          style={{ fontSize: "28px" }}
        >
          VIAL
        </text>
      </svg>
    </div>
  )
}

export function RoscoGame({ playerName, playerAge, category, onFinish }: RoscoGameProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answer, setAnswer] = useState("")
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(120) // 2 minutes
  const [gameStatus, setGameStatus] = useState<"playing" | "finished">("playing")
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>(new Array(roscoQuestions.length).fill(false))
  const [correctAnswers, setCorrectAnswers] = useState<boolean[]>(new Array(roscoQuestions.length).fill(false))

  const currentQuestion = roscoQuestions[currentIndex]

  useEffect(() => {
    if (gameStatus === "playing" && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
      return () => clearInterval(timer)
    } else if (timeLeft === 0) {
      finishGame()
    }
  }, [timeLeft, gameStatus])

  const finishGame = useCallback(() => {
    setGameStatus("finished")
    saveScore({
      name: playerName,
      age: playerAge,
      category,
      score,
      game: "rosco",
      timestamp: Date.now(),
    })
  }, [playerName, playerAge, category, score])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!answer.trim()) return

    const isCorrect = answer.trim().toLowerCase() === currentQuestion.answer.toLowerCase()

    if (isCorrect) {
      setScore((prev) => prev + 10)
    }

    const newAnswered = [...answeredQuestions]
    newAnswered[currentIndex] = true
    setAnsweredQuestions(newAnswered)

    const newCorrect = [...correctAnswers]
    newCorrect[currentIndex] = isCorrect
    setCorrectAnswers(newCorrect)

    setAnswer("")

    // Move to next unanswered question
    let nextIndex = (currentIndex + 1) % roscoQuestions.length
    let attempts = 0
    while (newAnswered[nextIndex] && attempts < roscoQuestions.length) {
      nextIndex = (nextIndex + 1) % roscoQuestions.length
      attempts++
    }

    if (attempts === roscoQuestions.length) {
      finishGame()
    } else {
      setCurrentIndex(nextIndex)
    }
  }

  const handlePass = () => {
    let nextIndex = (currentIndex + 1) % roscoQuestions.length
    let attempts = 0
    while (answeredQuestions[nextIndex] && attempts < roscoQuestions.length) {
      nextIndex = (nextIndex + 1) % roscoQuestions.length
      attempts++
    }

    if (attempts === roscoQuestions.length) {
      finishGame()
    } else {
      setCurrentIndex(nextIndex)
    }
  }

  const getMessage = () => {
    const percentage = (score / (roscoQuestions.length * 10)) * 100
    if (percentage >= 90) return "¡Sos un Conductor Experto!"
    if (percentage >= 70) return "¡Sos un Conductor Responsable!"
    if (percentage >= 50) return "¡Buen trabajo! Seguí aprendiendo"
    return "¡Seguí practicando para mejorar!"
  }

  if (gameStatus === "finished") {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
        <Card className="w-full max-w-2xl shadow-2xl border-4">
          <CardHeader className="text-center space-y-4">
            <div className="text-5xl sm:text-7xl">🎉</div>
            <CardTitle className="text-2xl sm:text-4xl font-bold">¡Juego Terminado!</CardTitle>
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
                  <p className="text-xs sm:text-sm text-muted-foreground">Preguntas respondidas</p>
                  <p className="text-2xl sm:text-3xl font-bold">
                    {answeredQuestions.filter(Boolean).length}/{roscoQuestions.length}
                  </p>
                </div>
                <div className="p-3 sm:p-4 bg-card rounded-lg border-2">
                  <p className="text-xs sm:text-sm text-muted-foreground">Precisión</p>
                  <p className="text-2xl sm:text-3xl font-bold">
                    {Math.round((score / (answeredQuestions.filter(Boolean).length * 10)) * 100)}%
                  </p>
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

  const progress = ((120 - timeLeft) / 120) * 100
  const answeredCount = answeredQuestions.filter(Boolean).length

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
      <Card className="w-full max-w-4xl shadow-2xl border-4">
        <CardHeader>
          <div className="flex justify-between items-center mb-4 gap-2">
            <div className="text-left">
              <p className="text-xs sm:text-sm text-muted-foreground">Puntaje</p>
              <p className="text-xl sm:text-3xl font-bold text-primary">{score}</p>
            </div>
            <div className="text-center">
              <p className="text-xs sm:text-sm text-muted-foreground">Tiempo</p>
              <p className="text-xl sm:text-3xl font-bold text-destructive">
                {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, "0")}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs sm:text-sm text-muted-foreground">Respondidas</p>
              <p className="text-xl sm:text-3xl font-bold">
                {answeredCount}/{roscoQuestions.length}
              </p>
            </div>
          </div>
          <Progress value={progress} className="h-2 sm:h-3" />
        </CardHeader>
        <CardContent className="space-y-4 sm:space-y-6">
          <CircularRosco
            currentIndex={currentIndex}
            answeredQuestions={answeredQuestions}
            correctAnswers={correctAnswers}
          />

          <div className="text-center space-y-3 sm:space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary text-primary-foreground text-3xl sm:text-4xl font-bold">
              {currentQuestion.letter}
            </div>
            <p className="text-lg sm:text-2xl font-semibold text-balance leading-relaxed px-2">
              {currentQuestion.question}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
            <Input
              type="text"
              placeholder="Tu respuesta..."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="text-lg sm:text-2xl h-12 sm:h-16 text-center font-semibold"
              autoFocus
            />
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <Button type="submit" size="lg" className="h-12 sm:h-14 text-base sm:text-xl" disabled={!answer.trim()}>
                ✓ Responder
              </Button>
              <Button
                type="button"
                size="lg"
                variant="outline"
                className="h-12 sm:h-14 text-base sm:text-xl bg-transparent"
                onClick={handlePass}
              >
                → Pasapalabra
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
