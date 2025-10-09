import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

const GAME_TYPE_MAP: Record<string, string> = {
  ROSCO: "rosco",
  MEMOTEST: "memotest",
  TRIVIA: "trivia",
}

export async function GET() {
  try {
    const now = new Date()
    const startOfDay = new Date(now)
    startOfDay.setHours(0, 0, 0, 0)

    const sessions = await prisma.gameSession.findMany({
      where: {
        completed: true,
        completedAt: {
          gte: startOfDay,
        },
      },
      include: {
        user: true,
      },
      orderBy: [
        {
          score: "desc",
        },
        {
          completedAt: "desc",
        },
      ],
    })

    const entries = sessions
      .filter((session) => session.score > 0 && session.user)
      .map((session) => ({
        id: session.id,
        name: session.user?.name ?? "Participante",
        age: session.user?.age ?? 0,
        category: (session.seed ?? "general").toLowerCase(),
        game: GAME_TYPE_MAP[session.gameType] ?? session.gameType.toLowerCase(),
        score: session.score,
        completedAt: (session.completedAt ?? session.startedAt).toISOString(),
      }))

    return NextResponse.json({
      updatedAt: now.toISOString(),
      entries,
    })
  } catch (error) {
    console.error("[rankings] Failed to load daily rankings", error)
    return NextResponse.json({ message: "No pudimos cargar los rankings." }, { status: 500 })
  }
}
