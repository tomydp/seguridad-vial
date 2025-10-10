import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const questions = await prisma.roscoQuestion.findMany({
      orderBy: [{ letter: "asc" }, { id: "asc" }],
      include: {
        answers: {
          select: { text: true, preferred: true },
          orderBy: [{ preferred: "desc" }, { id: "asc" }],
        },
      },
    })

    const payload = questions.map((question) => {
      const answers = question.answers.map((answer) => answer.text)
      const preferred = question.answers.find((answer) => answer.preferred)?.text ?? undefined

      return {
        id: question.id,
        letter: question.letter,
        question: question.prompt,
        answers,
        ...(preferred ? { preferredAnswer: preferred } : {}),
      }
    })

    return NextResponse.json(payload)
  } catch (error) {
    console.error("[rosco-questions] Failed to load questions", error)
    return NextResponse.json({ message: "No se pudieron cargar las preguntas." }, { status: 500 })
  }
}
