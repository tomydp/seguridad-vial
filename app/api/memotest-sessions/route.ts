import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

interface MemotestTurnPayload {
  moveNumber: number
  pairId: number | null
  matched: boolean
  movedAt?: string
}

interface MemotestSessionPayload {
  player: {
    name: string
    age: number
  }
  category: string
  score: number
  moves: number
  totalPairs: number
  matchedPairs: number
  wrongAttempts: number
  timeSpent: number
  turns?: MemotestTurnPayload[]
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as MemotestSessionPayload

    if (!body?.player?.name?.trim() || !Number.isFinite(body?.player?.age)) {
      return NextResponse.json({ message: "Datos del jugador inválidos." }, { status: 400 })
    }

    if (!Number.isFinite(body.totalPairs) || body.totalPairs <= 0) {
      return NextResponse.json({ message: "Total de pares inválido." }, { status: 400 })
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
    const timeSpentSeconds = Number.isFinite(body.timeSpent) ? Math.max(0, Math.floor(body.timeSpent)) : 0

    const turnsData =
      body.turns?.map((turn) => ({
        matched: turn.matched,
        timeSpent: null,
        movedAt: turn.movedAt ? new Date(turn.movedAt) : now,
      })) ?? []

    const session = await prisma.gameSession.create({
      data: {
        userId: user.id,
        gameType: "MEMOTEST",
        score: body.score,
        totalQuestions: Math.floor(body.totalPairs),
        correctAnswers: Math.floor(body.matchedPairs),
        wrongAnswers: Math.max(0, Math.floor(body.wrongAttempts)),
        timeSpent: timeSpentSeconds,
        completed: true,
        startedAt: new Date(now.getTime() - timeSpentSeconds * 1000),
        completedAt: now,
        seed: body.category ?? "memotest",
        ...(turnsData.length > 0
          ? {
              memotestMoves: {
                createMany: {
                  data: turnsData,
                },
              },
            }
          : {}),
      },
    })

    return NextResponse.json({ sessionId: session.id })
  } catch (error) {
    console.error("[memotest-sessions] Failed to persist session", error)
    return NextResponse.json({ message: "No pudimos guardar la partida de Memotest." }, { status: 500 })
  }
}
