"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ageCategoryLabels, type AgeCategory } from "@/lib/game-data"

interface RankingsProps {
  onBack: () => void
}

interface RankingEntry {
  id: number
  name: string
  age: number
  category: string
  game: string
  score: number
  completedAt: string
}

interface RankingsResponse {
  updatedAt: string
  entries: RankingEntry[]
}

export function Rankings({ onBack }: RankingsProps) {
  const [entries, setEntries] = useState<RankingEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    const fetchRankings = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await fetch("/api/rankings")
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }
        const data = (await response.json()) as RankingsResponse
        if (!cancelled) {
          setEntries(data.entries ?? [])
          setLastUpdated(data.updatedAt ?? new Date().toISOString())
        }
      } catch (err) {
        console.error("[Rankings] fetch failed", err)
        if (!cancelled) {
          setError("No pudimos obtener los rankings. Reintentá en unos segundos.")
          setEntries([])
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    void fetchRankings()

    return () => {
      cancelled = true
    }
  }, [])

  const categories = useMemo<AgeCategory[]>(() => ["niños", "adolescentes_y_adultos"], [])

  const normalizeCategory = useCallback((value: string): AgeCategory => {
    const normalized = value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    if (normalized === "ninos" || normalized === "nino" || normalized === "niños") return "niños"
    return "adolescentes_y_adultos"
  }, [])

  const categoryScores = useMemo(() => {
    return categories.reduce<Record<string, RankingEntry[]>>((acc, category) => {
      acc[category] = entries
        .filter((entry) => normalizeCategory(entry.category ?? "") === category)
        .sort((a, b) => b.score - a.score)
        .slice(0, 5)
      return acc
    }, {})
  }, [categories, entries, normalizeCategory])

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
      <Card className="w-full max-w-4xl lg:max-w-5xl shadow-2xl border-4">
        <CardHeader className="text-center space-y-4">
          <div className="text-4xl lg:text-6xl">🏆</div>
          <CardTitle className="text-3xl lg:text-4xl font-bold">Rankings del Día</CardTitle>
          <p className="text-muted-foreground text-base lg:text-lg">Los mejores puntajes de hoy</p>
          <p className="text-muted-foreground text-xs lg:text-sm">
            {isLoading && "Actualizando rankings..."}
            {error && error}
            {!isLoading && !error && lastUpdated && `Actualizado: ${new Date(lastUpdated).toLocaleTimeString()}`}
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {categories.map((category) => {
              const scores = categoryScores[category] ?? []
              return (
                <Card key={category} className="border-2">
                  <CardHeader>
                  <CardTitle className="text-xl lg:text-2xl flex items-center gap-2">
                    {category === "niños" ? "👶" : "🧑‍🦳"}
                    {ageCategoryLabels[category]}
                  </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {isLoading ? (
                      <p className="text-center text-muted-foreground py-8">Cargando...</p>
                    ) : error ? (
                      <p className="text-center text-muted-foreground py-8">Sin datos</p>
                    ) : scores.length === 0 ? (
                      <p className="text-center text-muted-foreground py-8">No hay puntajes aún</p>
                    ) : (
                      <div className="space-y-3">
                        {scores.map((score, idx) => (
                          <div
                            key={`${score.id}-${score.game}-${idx}`}
                            className={`flex items-center justify-between p-3 rounded-lg ${
                              idx === 0 ? "bg-primary/20 border-2 border-primary" : "bg-muted"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-xl lg:text-2xl font-bold w-8">
                                {idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `${idx + 1}.`}
                              </span>
                              <div>
                                <p className="font-semibold text-sm lg:text-base">{score.name}</p>
                                <p className="text-xs text-muted-foreground capitalize">{score.game}</p>
                              </div>
                            </div>
                            <span className="text-lg lg:text-xl font-bold text-primary">{score.score}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
          <Button size="lg" className="w-full text-lg lg:text-xl" onClick={onBack}>
            Volver al Menú
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
