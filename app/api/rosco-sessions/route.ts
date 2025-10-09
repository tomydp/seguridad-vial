import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

interface RoscoTurnPayload {
  questionId: number
  letter: string
  givenAnswer: string
  isCorrect: boolean
  timeSpent?: number | null
  answeredAt?: string
}

interface RoscoSessionPayload {
  player: {
    name: string
    age: number
    dni: string
    phone: string
  }
  category: string
  score: number
  totalQuestions: number
  correctAnswers: number
  wrongAnswers: number
  timeSpent: number
  turns: RoscoTurnPayload[]
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RoscoSessionPayload

    if (!body?.player?.dni) {
      return NextResponse.json({ message: "Falta el DNI del jugador." }, { status: 400 })
    }

    if (!Array.isArray(body.turns)) {
      return NextResponse.json({ message: "Faltan los turnos del juego." }, { status: 400 })
    }

    const user = await prisma.user.upsert({
      where: { dni: body.player.dni },
      update: {
        name: body.player.name,
        age: body.player.age,
        phone: body.player.phone,
      },
      create: {
        name: body.player.name,
        age: body.player.age,
        dni: body.player.dni,
        phone: body.player.phone,
      },
    })

    const now = new Date()

    const turnData = body.turns
      .filter((turn) => Number.isInteger(turn.questionId))
      .map((turn) => ({
        questionId: turn.questionId,
        letter: turn.letter,
        givenAnswer: turn.givenAnswer,
        isCorrect: turn.isCorrect,
        timeSpent: turn.timeSpent ?? null,
        answeredAt: turn.answeredAt ? new Date(turn.answeredAt) : now,
      }))

    const session = await prisma.gameSession.create({
      data: {
        userId: user.id,
        gameType: "ROSCO",
        score: body.score,
        totalQuestions: body.totalQuestions,
        correctAnswers: body.correctAnswers,
        wrongAnswers: body.wrongAnswers,
        timeSpent: body.timeSpent,
        completed: true,
        startedAt: new Date(now.getTime() - body.timeSpent * 1000),
        completedAt: now,
        seed: body.category,
        ...(turnData.length > 0
          ? {
              roscoTurns: {
                createMany: {
                  data: turnData,
                },
              },
            }
          : {}),
      },
    })

    return NextResponse.json({ sessionId: session.id })
  } catch (error) {
    console.error("[rosco-sessions] Failed to persist session", error)
    return NextResponse.json({ message: "No pudimos guardar la partida." }, { status: 500 })
  }
}
