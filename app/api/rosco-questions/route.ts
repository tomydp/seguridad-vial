import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const questions = await prisma.roscoQuestion.findMany({
      orderBy: [{ letter: "asc" }, { id: "asc" }],
    })

    const payload = questions.map((question) => ({
      id: question.id,
      letter: question.letter,
      question: question.prompt,
      answer: question.answer,
    }))

    return NextResponse.json(payload)
  } catch (error) {
    console.error("[rosco-questions] Failed to load questions", error)
    return NextResponse.json({ message: "No se pudieron cargar las preguntas." }, { status: 500 })
  }
}
