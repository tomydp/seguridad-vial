"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { AgeCategory } from "@/lib/game-data"

interface GameMenuProps {
  playerName: string
  playerAge: number
  category: AgeCategory
  onSelectGame: (game: "rosco" | "memotest") => void
  onViewRankings: () => void
}

export function GameMenu({ playerName, playerAge, category, onSelectGame, onViewRankings }: GameMenuProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
      <Card className="w-full max-w-4xl shadow-2xl border-4">
        <CardHeader className="text-center space-y-3 sm:space-y-4">
          <div className="text-4xl sm:text-5xl">👋</div>
          <CardTitle className="text-2xl sm:text-4xl font-bold text-balance">¡Bienvenido/a {playerName}!</CardTitle>
          <CardDescription className="text-base sm:text-xl text-pretty">
            {playerAge} años • Categoría: <span className="font-bold capitalize">{category}</span>
          </CardDescription>
          <p className="text-sm sm:text-lg text-muted-foreground text-pretty px-2">
            Te esperan los juegos de Educación Vial adaptados a tu edad
          </p>
        </CardHeader>
        <CardContent className="space-y-5 sm:space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <Card
              className="border-2 hover:border-primary transition-all cursor-pointer group"
              onClick={() => onSelectGame("rosco")}
            >
              <CardHeader>
                <div className="text-5xl sm:text-6xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform">🎯</div>
                <CardTitle className="text-xl sm:text-2xl">Rosco Vial</CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  Inspirado en Pasapalabra. Responde preguntas de tránsito por cada letra del abecedario.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                  <p>⏱️ 2 minutos de juego</p>
                  <p>🎓 Nivel: Adolescentes y Adultos</p>
                  <p>🏆 Puntaje y mensaje educativo</p>
                </div>
                <Button className="w-full mt-3 sm:mt-4" size="lg">
                  Jugar Rosco Vial
                </Button>
              </CardContent>
            </Card>

            <Card
              className="border-2 hover:border-primary transition-all cursor-pointer group"
              onClick={() => onSelectGame("memotest")}
            >
              <CardHeader>
                <div className="text-5xl sm:text-6xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform">🧠</div>
                <CardTitle className="text-xl sm:text-2xl">Memotest de Señales</CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  Encuentra las parejas de señales de tránsito y sus significados.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                  <p>🎴 16 cartas para emparejar</p>
                  <p>🎓 Nivel: Niños y Familias</p>
                  <p>🧩 Memoria visual y aprendizaje</p>
                </div>
                <Button className="w-full mt-3 sm:mt-4" size="lg">
                  Jugar Memotest
                </Button>
              </CardContent>
            </Card>
          </div>

          <Button variant="outline" size="lg" className="w-full bg-transparent" onClick={onViewRankings}>
            📊 Ver Rankings del Día
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
