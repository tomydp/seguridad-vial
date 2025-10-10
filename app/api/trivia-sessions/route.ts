import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

interface TriviaTurnPayload {
  questionId: number
  selectedOption: string
  correctAnswer: string
  isCorrect: boolean
  answeredAt?: string
  timeSpent?: number
}

interface TriviaSessionPayload {
  player: {
    name: string
    age: number
  }
  category: string
  score: number
  totalQuestions: number
  correctAnswers: number
  wrongAnswers: number
  timeSpent: number
  turns?: TriviaTurnPayload[]
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as TriviaSessionPayload

    if (!body?.player?.name?.trim() || !Number.isFinite(body?.player?.age)) {
      return NextResponse.json({ message: "Datos del jugador inválidos." }, { status: 400 })
    }

    if (!Number.isFinite(body.totalQuestions) || body.totalQuestions <= 0) {
      return NextResponse.json({ message: "Total de preguntas inválido." }, { status: 400 })
    }

    const user = await prisma.user.upsert({
      where: { name_age: { name: body.player.name.trim(), age: Math.floor(body.player.age) } },
      update: {
        name: body.player.name.trim(),
        age: Math.floor(body.player.age),
      },
      create: {
        name: body.player.name.trim(),
        age: Math.floor(body.player.age),
      },
    })

    const now = new Date()
    const totalTime = Number.isFinite(body.timeSpent) ? Math.max(0, Math.floor(body.timeSpent)) : 0

    const session = await prisma.gameSession.create({
      data: {
        userId: user.id,
        gameType: "TRIVIA",
        score: Math.max(0, Math.floor(body.score)),
        totalQuestions: Math.floor(body.totalQuestions),
        correctAnswers: Math.max(0, Math.floor(body.correctAnswers)),
        wrongAnswers: Math.max(0, Math.floor(body.wrongAnswers)),
        timeSpent: totalTime,
        completed: true,
        startedAt: new Date(now.getTime() - totalTime * 1000),
        completedAt: now,
        seed: body.category ?? "trivia",
      },
    })

    return NextResponse.json({ sessionId: session.id })
  } catch (error) {
    console.error("[trivia-sessions] Failed to persist session", error)
    return NextResponse.json({ message: "No pudimos guardar la partida de Trivia." }, { status: 500 })
  }
}
