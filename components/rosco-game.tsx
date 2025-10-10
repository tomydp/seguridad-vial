"use client"

import type React from "react"

import { useCallback, useEffect, useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import type { AgeCategory, RoscoQuestion } from "@/lib/game-data"

interface RoscoGameProps {
  playerName: string
  playerAge: number
  playerDni?: string
  playerPhone?: string
  category: AgeCategory
  onFinish: () => void
}

interface RoscoTurnLogEntry {
  questionId: number
  letter: string
  givenAnswer: string
  isCorrect: boolean
  timeSpent?: number | null
  answeredAt: string
}

type RoscoReviewEntry = {
  key: string | number
  letter: string
  prompt: string
  givenAnswer: string | null
  correctAnswer: string
  acceptedAnswers: string[]
  status: "incorrect" | "unanswered"
}

const TOTAL_TIME_SECONDS = 180
const ROSCO_WORD = ["S", "E", "G", "U", "R", "I", "D", "A", "D", "V", "I", "A", "L"]
const normalizeText = (input: string) =>
  input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()

const shuffle = <T,>(items: T[]): T[] => {
  const array = [...items]
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[array[i], array[j]] = [array[j], array[i]]
  }
  return array
}

const getNextUnansweredIndex = (startIndex: number, answered: boolean[]): number | null => {
  const total = answered.length
  if (!total) return null

  let attempts = 0
  let index = startIndex

  while (answered[index] && attempts < total) {
    index = (index + 1) % total
    attempts++
  }

  return attempts === total ? null : index
}

function CircularRosco({
  questions,
  currentIndex,
  answeredQuestions,
  correctAnswers,
  questionStates,
}: {
  questions: RoscoQuestion[]
  currentIndex: number
  answeredQuestions: boolean[]
  correctAnswers: boolean[]
  questionStates: Array<"pending" | "passed" | "correct" | "incorrect">
}) {
  const totalLetters = questions.length
  const radius = 140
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
        <circle
          cx={centerX}
          cy={centerY}
          r={radius + 30}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="60"
          opacity="0.1"
        />

        {questions.map((question, idx) => {
          const angle = (idx * 360) / totalLetters - 90
          const radian = (angle * Math.PI) / 180
          const x = centerX + radius * Math.cos(radian)
          const y = centerY + radius * Math.sin(radian)

          const state = questionStates[idx] ?? "pending"
          const isAnswered = answeredQuestions[idx]
          const isCorrect = correctAnswers[idx]
          const isCurrent = idx === currentIndex

          let fillColor = "hsl(215 20% 75%)"
          let strokeColor = "hsl(215 25% 60%)"
          let textColor = "hsl(217 33% 17%)"

          if (state === "passed") {
            fillColor = "hsl(45 93% 58%)"
            strokeColor = "hsl(45 95% 45%)"
            textColor = "hsl(32 94% 20%)"
          } else if (state === "correct" || (isAnswered && isCorrect)) {
            fillColor = "hsl(142 76% 36%)"
            strokeColor = "hsl(142 72% 28%)"
            textColor = "white"
          } else if (state === "incorrect" || (isAnswered && !isCorrect)) {
            fillColor = "hsl(0 84% 60%)"
            strokeColor = "hsl(0 70% 50%)"
            textColor = "white"
          } else if (isCurrent) {
            fillColor = "hsl(var(--primary))"
            strokeColor = "hsl(var(--primary))"
            textColor = "white"
          }

          return (
            <g key={`${question.letter}-${idx}`}>
              <circle cx={x} cy={y} r={24} fill={fillColor} stroke={strokeColor} strokeWidth={isCurrent ? 4 : 2} />
              <text
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                className="font-bold"
                style={{ fontSize: "20px", fill: textColor }}
              >
                {question.letter}
              </text>
            </g>
          )
        })}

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

export function RoscoGame({ playerName, playerAge, playerDni, playerPhone, category, onFinish }: RoscoGameProps) {
  const [questions, setQuestions] = useState<RoscoQuestion[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answer, setAnswer] = useState("")
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME_SECONDS)
  const [gameStatus, setGameStatus] = useState<"playing" | "finished">("playing")
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>([])
  const [correctAnswers, setCorrectAnswers] = useState<boolean[]>([])
  const [questionStates, setQuestionStates] = useState<Array<"pending" | "passed" | "correct" | "incorrect">>([])
  const [isPaused, setIsPaused] = useState(false)
  const [pendingIndex, setPendingIndex] = useState<number | null>(null)
  const [turnLog, setTurnLog] = useState<RoscoTurnLogEntry[]>([])
  const [questionStartedAt, setQuestionStartedAt] = useState(Date.now())

  const totalQuestions = questions.length
  const activeIndex = isPaused && pendingIndex !== null ? pendingIndex : currentIndex
  const answeredCount = useMemo(() => answeredQuestions.filter(Boolean).length, [answeredQuestions])
  const totalPossibleScore = totalQuestions * 10
  const accuracy = answeredCount ? Math.round((score / (answeredCount * 10)) * 100) : 0
  const progressTime = ((TOTAL_TIME_SECONDS - timeLeft) / TOTAL_TIME_SECONDS) * 100
  const formattedTime = `${Math.floor(timeLeft / 60)}:${(timeLeft % 60).toString().padStart(2, "0")}`

  const turnLogMap = useMemo(() => {
    const map = new Map<number, RoscoTurnLogEntry>()
    for (const entry of turnLog) {
      map.set(entry.questionId, entry)
    }
    return map
  }, [turnLog])

  const reviewDetails = useMemo<RoscoReviewEntry[]>(() => {
    if (gameStatus !== "finished") return []

    return questions.reduce<RoscoReviewEntry[]>((acc, question, idx) => {
      const answered = answeredQuestions[idx] ?? false
      const isCorrect = correctAnswers[idx] ?? false

      if (answered && isCorrect) {
        return acc
      }

      const logEntry = typeof question.id === "number" ? turnLogMap.get(question.id) : undefined
      const preferredAnswer = question.preferredAnswer ?? question.answers[0] ?? ""
      if (!preferredAnswer) {
        return acc
      }

      acc.push({
        key: question.id ?? `${question.letter}-${idx}`,
        letter: question.letter,
        prompt: question.question,
        givenAnswer: logEntry?.givenAnswer ?? null,
        correctAnswer: preferredAnswer,
        acceptedAnswers: question.answers,
        status: answered ? "incorrect" : "unanswered",
      })

      return acc
    }, [])
  }, [answeredQuestions, correctAnswers, gameStatus, questions, turnLogMap])

  const motivationalMessage = useMemo(() => {
    if (!totalPossibleScore) return "¡Seguí practicando para mejorar!"
    const percentage = (score / totalPossibleScore) * 100
    if (percentage >= 90) return "¡Sos un Conductor Experto!"
    if (percentage >= 70) return "¡Sos un Conductor Responsable!"
    if (percentage >= 50) return "¡Buen trabajo! Seguí aprendiendo"
    return "¡Seguí practicando para mejorar!"
  }, [score, totalPossibleScore])

  const loadQuestions = useCallback(async () => {
    setIsLoadingQuestions(true)
    setLoadError(null)
    try {
      const response = await fetch("/api/rosco-questions")
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      const data = (await response.json()) as RoscoQuestion[]
      if (!Array.isArray(data) || data.length === 0) {
        throw new Error("Sin preguntas disponibles")
      }

      const buckets = data.reduce<Map<string, RoscoQuestion[]>>((map, question) => {
        const letter = question.letter?.toUpperCase?.() ?? ""
        if (!map.has(letter)) {
          map.set(letter, [])
        }
        map.get(letter)!.push(question)
        return map
      }, new Map())

      const letterQueues = new Map<string, RoscoQuestion[]>(
        Array.from(buckets.entries(), ([letter, list]) => [letter, shuffle(list)]),
      )

      const usedPrompts = new Set<string>()
      const usedPreferredAnswers = new Set<string>()

      const sanitized = ROSCO_WORD.map<RoscoQuestion>((targetLetter) => {
        const queue = letterQueues.get(targetLetter)
        if (!queue || queue.length === 0) {
          throw new Error(`Faltan preguntas para la letra ${targetLetter}`)
        }

        while (queue.length > 0) {
          const candidate = queue.shift()!
          const trimmedAnswers = candidate.answers
            .map((candidateAnswer) => candidateAnswer.trim())
            .filter((candidateAnswer) => candidateAnswer.length > 0)

          if (trimmedAnswers.length === 0) {
            continue
          }

          const uniqueAnswers = Array.from(
            new Map(trimmedAnswers.map((answer) => [normalizeText(answer), answer])).values(),
          )

          if (uniqueAnswers.length === 0) {
            continue
          }

          let preferredAnswer = candidate.preferredAnswer?.trim()
          if (!preferredAnswer || !uniqueAnswers.includes(preferredAnswer)) {
            preferredAnswer = uniqueAnswers[0]
          }

          const promptKey = normalizeText(candidate.question)
          const preferredKey = normalizeText(preferredAnswer)

          if (usedPrompts.has(promptKey) || usedPreferredAnswers.has(preferredKey)) {
            continue
          }

          usedPrompts.add(promptKey)
          usedPreferredAnswers.add(preferredKey)

          const normalizedAnswers = uniqueAnswers.includes(preferredAnswer)
            ? uniqueAnswers
            : [preferredAnswer, ...uniqueAnswers]

          return {
            ...candidate,
            letter: targetLetter,
            answers: normalizedAnswers,
            preferredAnswer,
          }
        }

        throw new Error(`No hay consignas únicas disponibles para la letra ${targetLetter}`)
      })

      setQuestions(sanitized)
      setAnsweredQuestions(new Array(sanitized.length).fill(false))
      setCorrectAnswers(new Array(sanitized.length).fill(false))
      setQuestionStates(new Array(sanitized.length).fill("pending"))
      setCurrentIndex(0)
      setIsPaused(false)
      setPendingIndex(null)
      setAnswer("")
      setScore(0)
      setTimeLeft(TOTAL_TIME_SECONDS)
      setTurnLog([])
      setGameStatus("playing")
      setQuestionStartedAt(Date.now())
    } catch (error) {
      console.error("[RoscoGame] No se pudieron cargar las preguntas", error)
      setQuestions([])
      setAnsweredQuestions([])
      setCorrectAnswers([])
      setQuestionStates([])
      setIsPaused(false)
      setPendingIndex(null)
      setLoadError(
        error instanceof Error ? error.message : "No pudimos cargar las preguntas del Rosco. Reintentá en unos segundos.",
      )
    } finally {
      setIsLoadingQuestions(false)
    }
  }, [])

  useEffect(() => {
    void loadQuestions()
  }, [loadQuestions])

  const finishGame = useCallback(async () => {
    if (gameStatus === "finished" || totalQuestions === 0) return

    setIsPaused(false)
    setPendingIndex(null)
    setGameStatus("finished")

    const correctCount = correctAnswers.filter(Boolean).length
    const wrongCount = answeredQuestions.reduce(
      (total, answered, idx) => (answered && !correctAnswers[idx] ? total + 1 : total),
      0,
    )
    const timeSpent = Math.max(0, TOTAL_TIME_SECONDS - timeLeft)

    const sanitizedTurns = turnLog.filter((turn) => Number.isInteger(turn.questionId))

    if (!playerDni || !playerPhone) return

    try {
      await fetch("/api/rosco-sessions", {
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
          totalQuestions,
          correctAnswers: correctCount,
          wrongAnswers: wrongCount,
          timeSpent,
          turns: sanitizedTurns,
        }),
      })
    } catch (error) {
      console.error("[RoscoGame] No se pudo guardar la partida", error)
    }
  }, [
    answeredQuestions,
    category,
    correctAnswers,
    gameStatus,
    playerAge,
    playerDni,
    playerName,
    playerPhone,
    score,
    timeLeft,
    totalQuestions,
    turnLog,
  ])

  const resumeGame = useCallback(() => {
    if (pendingIndex !== null) {
      setCurrentIndex(pendingIndex)
    }
    setQuestionStartedAt(Date.now())
    setIsPaused(false)
    setPendingIndex(null)
  }, [pendingIndex])

  useEffect(() => {
    if (isLoadingQuestions || gameStatus !== "playing" || isPaused) return
    if (timeLeft <= 0) {
      void finishGame()
      return
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [finishGame, gameStatus, isLoadingQuestions, isPaused, timeLeft])

  const currentQuestion = questions[currentIndex]
  const resumeLetter = pendingIndex !== null && questions[pendingIndex] ? questions[pendingIndex]!.letter : currentQuestion?.letter

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isPaused || !currentQuestion) return

    const trimmedAnswer = answer.trim()
    if (!trimmedAnswer) return

    const normalizedGivenAnswer = normalizeText(trimmedAnswer)
    const acceptedAnswers =
      currentQuestion.answers.length > 0
        ? currentQuestion.answers
        : currentQuestion.preferredAnswer
          ? [currentQuestion.preferredAnswer]
          : []
    const isCorrect = acceptedAnswers.some(
      (candidate) => normalizeText(candidate) === normalizedGivenAnswer,
    )
    if (isCorrect) {
      setScore((prev) => prev + 10)
    }

    const nextAnswered = [...answeredQuestions]
    nextAnswered[currentIndex] = true
    setAnsweredQuestions(nextAnswered)

    const nextCorrect = [...correctAnswers]
    nextCorrect[currentIndex] = isCorrect
    setCorrectAnswers(nextCorrect)

    const nextStates = [...questionStates]
    nextStates[currentIndex] = isCorrect ? "correct" : "incorrect"
    setQuestionStates(nextStates)

    const timeSpentOnTurn = Math.max(0, Math.round((Date.now() - questionStartedAt) / 1000))
    if (typeof currentQuestion.id === "number") {
      setTurnLog((prev) => [
        ...prev,
        {
          questionId: currentQuestion.id,
          letter: currentQuestion.letter,
          givenAnswer: trimmedAnswer,
          isCorrect,
          timeSpent: timeSpentOnTurn,
          answeredAt: new Date().toISOString(),
        },
      ])
    }

    setAnswer("")

    const nextIndex = getNextUnansweredIndex((currentIndex + 1) % totalQuestions, nextAnswered)

    if (nextIndex === null) {
      void finishGame()
    } else {
      setCurrentIndex(nextIndex)
      setQuestionStartedAt(Date.now())
    }
  }

  const handlePass = () => {
    if (!totalQuestions) return

    if (isPaused) {
      resumeGame()
      return
    }

    const nextStates = [...questionStates]
    if (nextStates[currentIndex] !== "correct") {
      nextStates[currentIndex] = "passed"
      setQuestionStates(nextStates)
    }

    const nextIndex = getNextUnansweredIndex((currentIndex + 1) % totalQuestions, answeredQuestions)

    if (nextIndex === null) {
      void finishGame()
    } else {
      setPendingIndex(nextIndex)
      setIsPaused(true)
      setAnswer("")
    }
  }

  if (isLoadingQuestions) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
        <Card className="w-full max-w-md shadow-2xl border-4">
          <CardHeader className="text-center space-y-2">
            <CardTitle className="text-base lg:text-xl font-bold">Cargando preguntas...</CardTitle>
          </CardHeader>
          <CardContent className="text-center text-sm lg:text-base text-muted-foreground">
            Preparando el rosco con preguntas reales de la base de datos.
          </CardContent>
        </Card>
      </div>
    )
  }

  if (loadError) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
        <Card className="w-full max-w-lg shadow-2xl border-4 space-y-4">
          <CardHeader className="text-center space-y-3">
            <div className="text-3xl lg:text-4xl">⚠️</div>
            <CardTitle className="text-lg lg:text-2xl font-bold">No pudimos cargar el Rosco</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-center">
            <p className="text-sm lg:text-base text-muted-foreground">{loadError}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Button size="lg" onClick={() => void loadQuestions()}>
                Reintentar
              </Button>
              <Button size="lg" variant="outline" onClick={onFinish}>
                Volver al menú
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!currentQuestion) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
        <Card className="w-full max-w-lg shadow-2xl border-4 space-y-4">
          <CardHeader className="text-center space-y-3">
            <div className="text-3xl lg:text-4xl">🤔</div>
            <CardTitle className="text-lg lg:text-2xl font-bold">Sin preguntas disponibles</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-center">
            <p className="text-sm lg:text-base text-muted-foreground">
              No encontramos preguntas en la base de datos del Rosco. Ejecutá el seed con `pnpm prisma db seed`.
            </p>
            <Button size="lg" variant="outline" onClick={onFinish}>
              Volver al menú
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (gameStatus === "finished") {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
        <Card className="w-full max-w-2xl shadow-2xl border-4">
          <CardHeader className="text-center space-y-4">
            <div className="text-4xl lg:text-5xl">🎉</div>
            <CardTitle className="text-2xl lg:text-3xl font-bold">¡Juego Terminado!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 lg:space-y-6 text-center">
            <div className="space-y-4">
              <div className="text-2xl lg:text-4xl font-bold text-primary">{score}</div>
              <p className="text-lg lg:text-xl font-semibold">puntos</p>
              <div className="p-4 lg:p-6 bg-primary/10 rounded-xl">
                <p className="text-base lg:text-xl font-bold text-balance">{motivationalMessage}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 text-left">
                <div className="p-3 sm:p-4 bg-card rounded-lg border-2">
                  <p className="text-xs lg:text-sm text-muted-foreground">Preguntas respondidas</p>
                  <p className="text-lg lg:text-2xl font-bold">
                    {answeredCount}/{totalQuestions}
                  </p>
                </div>
                <div className="p-3 sm:p-4 bg-card rounded-lg border-2">
                  <p className="text-xs lg:text-sm text-muted-foreground">Precisión</p>
                  <p className="text-lg lg:text-2xl font-bold">{accuracy}%</p>
                </div>
              </div>
              <div className="space-y-3 text-left">
                {reviewDetails.length > 0 ? (
                  <>
                    <h3 className="text-base lg:text-lg font-semibold">Repaso de respuestas</h3>
                    <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                      {reviewDetails.map((detail) => {
                        const alternatives = detail.acceptedAnswers.filter(
                          (candidate) => normalizeText(candidate) !== normalizeText(detail.correctAnswer),
                        )

                        return (
                          <div key={detail.key} className="p-3 sm:p-4 bg-card/60 rounded-lg border">
                            <p className="text-sm lg:text-base font-semibold text-balance">
                              Letra {detail.letter}: {detail.prompt}
                            </p>
                            <p className="text-xs lg:text-sm text-muted-foreground">
                              {detail.status === "unanswered"
                                ? "No contestaste esta consigna."
                                : `Tu respuesta: ${detail.givenAnswer ?? "—"}`}
                            </p>
                            <p className="text-xs lg:text-sm">
                              Respuesta correcta:{" "}
                              <span className="font-medium text-primary">{detail.correctAnswer}</span>
                            </p>
                            {alternatives.length > 0 && (
                              <p className="text-xs lg:text-sm text-muted-foreground">
                                También se acepta: {alternatives.join(", ")}
                              </p>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </>
                ) : (
                  <p className="text-sm lg:text-base font-semibold text-center">
                    ¡Excelente! Respondiste correctamente todas las consignas.
                  </p>
                )}
              </div>
            </div>
            <Button size="lg" className="w-full text-base lg:text-lg" onClick={onFinish}>
              Volver al menú
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
      <Card className="w-full max-w-4xl shadow-2xl border-4">
        <CardHeader>
          <div className="flex justify-between items-center mb-4 gap-2">
            <div className="text-left">
              <p className="text-xs lg:text-sm text-muted-foreground">Puntaje</p>
              <p className="text-lg lg:text-2xl font-bold text-primary">{score}</p>
            </div>
            <div className="text-center">
              <p className="text-xs lg:text-sm text-muted-foreground">Tiempo</p>
              <p
                className={`text-lg lg:text-2xl font-bold ${
                  isPaused ? "text-muted-foreground" : "text-destructive"
                }`}
              >
                {isPaused ? "⏸️ Pausado" : formattedTime}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs lg:text-sm text-muted-foreground">Respondidas</p>
              <p className="text-lg lg:text-2xl font-bold">
                {answeredCount}/{totalQuestions}
              </p>
            </div>
          </div>
          <Progress value={progressTime} className="h-2 lg:h-3" />
        </CardHeader>
        <CardContent className="space-y-4 sm:space-y-6">
          <CircularRosco
            questions={questions}
            currentIndex={activeIndex}
            answeredQuestions={answeredQuestions}
            correctAnswers={correctAnswers}
            questionStates={questionStates}
          />

          <div className="text-center space-y-3 lg:space-y-4">
            {isPaused ? (
              <>
                <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-muted text-muted-foreground text-2xl lg:text-3xl font-bold">
                  ⏸️
                </div>
                <p className="text-base lg:text-xl font-semibold text-balance leading-relaxed px-2">
                  Juego pausado. Presioná Continuar para seguir con la letra {resumeLetter ?? ""}.
                </p>
              </>
            ) : (
              <>
                <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary text-primary-foreground text-2xl lg:text-3xl font-bold">
                  {currentQuestion.letter}
                </div>
                <p className="text-base lg:text-xl font-semibold text-balance leading-relaxed px-2">
                  {currentQuestion.question}
                </p>
              </>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-3 lg:space-y-4">
            <Input
              type="text"
              placeholder={isPaused ? "Juego pausado" : "Tu respuesta..."}
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              className="text-base lg:text-lg h-12 lg:h-14 text-center font-semibold"
              disabled={isPaused}
              autoFocus
            />
            <div className="grid grid-cols-2 gap-3 lg:gap-4">
              <Button
                type="submit"
                size="lg"
                className="h-12 lg:h-14 text-base lg:text-lg"
                disabled={isPaused || !answer.trim()}
              >
                ✓ Responder
              </Button>
              <Button
                type="button"
                size="lg"
                variant={isPaused ? "default" : "outline"}
                className={`h-12 lg:h-14 text-base lg:text-lg ${isPaused ? "" : "bg-transparent"}`}
                onClick={handlePass}
              >
                {isPaused ? "Continuar" : "→ Pasapalabra"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
