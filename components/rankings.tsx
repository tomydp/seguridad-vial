"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getTodayScores } from "@/lib/storage"
import type { AgeCategory } from "@/lib/game-data"

interface RankingsProps {
  onBack: () => void
}

export function Rankings({ onBack }: RankingsProps) {
  const todayScores = getTodayScores()

  const categories: AgeCategory[] = ["niños", "adolescentes", "adultos"]

  const getCategoryScores = (category: AgeCategory) => {
    return todayScores
      .filter((s) => s.category === category)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
      <Card className="w-full max-w-6xl shadow-2xl border-4">
        <CardHeader className="text-center space-y-4">
          <div className="text-6xl">🏆</div>
          <CardTitle className="text-4xl font-bold">Rankings del Día</CardTitle>
          <p className="text-muted-foreground text-lg">Los mejores puntajes de hoy</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            {categories.map((category) => {
              const scores = getCategoryScores(category)
              return (
                <Card key={category} className="border-2">
                  <CardHeader>
                    <CardTitle className="text-2xl capitalize flex items-center gap-2">
                      {category === "niños" && "👶"}
                      {category === "adolescentes" && "🧑"}
                      {category === "adultos" && "👨"}
                      {category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {scores.length === 0 ? (
                      <p className="text-center text-muted-foreground py-8">No hay puntajes aún</p>
                    ) : (
                      <div className="space-y-3">
                        {scores.map((score, idx) => (
                          <div
                            key={idx}
                            className={`flex items-center justify-between p-3 rounded-lg ${
                              idx === 0 ? "bg-primary/20 border-2 border-primary" : "bg-muted"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-2xl font-bold w-8">
                                {idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `${idx + 1}.`}
                              </span>
                              <div>
                                <p className="font-semibold">{score.name}</p>
                                <p className="text-xs text-muted-foreground capitalize">{score.game}</p>
                              </div>
                            </div>
                            <span className="text-xl font-bold text-primary">{score.score}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
          <Button size="lg" className="w-full text-xl" onClick={onBack}>
            Volver al Menú
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
