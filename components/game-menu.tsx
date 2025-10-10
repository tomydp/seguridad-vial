"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ageCategoryLabels, type AgeCategory } from "@/lib/game-data"

interface GameMenuProps {
  playerName: string
  playerAge: number
  category: AgeCategory
  playerDni?: string
  playerPhone?: string
  onSelectGame: (game: "rosco" | "memotest" | "trivia") => void
  onViewRankings: () => void
}

export function GameMenu({
  playerName,
  playerAge,
  category,
  playerDni,
  playerPhone,
  onSelectGame,
  onViewRankings,
}: GameMenuProps) {
  const dniLabel = playerDni?.trim() || "No registrado"
  const phoneLabel = playerPhone?.trim() || "No registrado"
  const isChild = category === "niños"
  const categoryLabel = ageCategoryLabels[category]
  const gridLayout = isChild ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"
  const availableDescription = isChild
    ? "Memotest de Señales especialmente pensado para las infancias."
    : "Rosco Vial y Trivia Vial para reforzar conceptos y derribar mitos."

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
      <Card className="w-full max-w-4xl shadow-2xl border-4">
        <CardHeader className="text-center space-y-3 sm:space-y-4">
          <div className="text-3xl lg:text-4xl">👋</div>
          <CardTitle className="text-2xl lg:text-3xl font-bold text-balance">¡Bienvenido/a {playerName}!</CardTitle>
          <CardDescription className="text-sm lg:text-lg text-pretty">
            {playerAge} años • Categoría: <span className="font-bold">{categoryLabel}</span>
          </CardDescription>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm sm:text-base text-muted-foreground">
            <div className="flex flex-col border rounded-lg p-2 bg-secondary/10">
              <dt className="font-semibold text-secondary-foreground">DNI</dt>
              <dd className="font-medium text-foreground">{dniLabel}</dd>
            </div>
            <div className="flex flex-col border rounded-lg p-2 bg-secondary/10">
              <dt className="font-semibold text-secondary-foreground">Teléfono</dt>
              <dd className="font-medium text-foreground">{phoneLabel}</dd>
            </div>
          </dl>
          <p className="text-sm sm:text-lg text-muted-foreground text-pretty px-2">
            Te esperan los juegos de Educación Vial adaptados a tu edad. {availableDescription}
          </p>
        </CardHeader>
        <CardContent className="space-y-5 lg:space-y-6">
          <div className={`grid ${gridLayout} gap-4 sm:gap-6`}>
            {category !== "niños" && (
              <Card
                className="border-2 hover:border-primary transition-all cursor-pointer group"
                onClick={() => onSelectGame("rosco")}
              >
                <CardHeader>
                  <div className="text-4xl lg:text-5xl mb-3 lg:mb-4 group-hover:scale-110 transition-transform">🎯</div>
                  <CardTitle className="text-lg lg:text-xl">Rosco Vial</CardTitle>
                  <CardDescription className="text-sm lg:text-base">
                    Inspirado en Pasapalabra. Responde preguntas de tránsito por cada letra del abecedario.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-xs lg:text-sm text-muted-foreground">
                    <p>⏱️ 2 minutos de juego</p>
                    <p>🎓 Nivel: Adolescentes y Adultos</p>
                    <p>🏆 Puntaje y mensaje educativo</p>
                  </div>
                  <Button className="w-full mt-3 lg:mt-4 text-base lg:text-lg" size="lg">
                    Jugar Rosco Vial
                  </Button>
                </CardContent>
              </Card>
            )}

            {category === "niños" && (
              <Card
                className="border-2 hover:border-primary transition-all cursor-pointer group"
                onClick={() => onSelectGame("memotest")}
              >
                <CardHeader>
                  <div className="text-4xl lg:text-5xl mb-3 lg:mb-4 group-hover:scale-110 transition-transform">🧠</div>
                  <CardTitle className="text-lg lg:text-xl">Memotest de Señales</CardTitle>
                  <CardDescription className="text-sm lg:text-base">
                    Encuentra las parejas de señales viales y reforzá su significado.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-xs lg:text-sm text-muted-foreground">
                    <p>🎴 12 cartas para emparejar</p>
                    <p>👧 Nivel: Primera infancia y familias</p>
                    <p>🧩 Entrená la memoria visual</p>
                  </div>
                  <Button className="w-full mt-3 lg:mt-4 text-base lg:text-lg" size="lg">
                    Jugar Memotest
                  </Button>
                </CardContent>
              </Card>
            )}

            {category !== "niños" && (
              <Card
                className="border-2 hover:border-primary transition-all cursor-pointer group"
                onClick={() => onSelectGame("trivia")}
              >
                <CardHeader>
                  <div className="text-4xl lg:text-5xl mb-3 lg:mb-4 group-hover:scale-110 transition-transform">❓</div>
                  <CardTitle className="text-lg lg:text-xl">Trivia Vial</CardTitle>
                  <CardDescription className="text-sm lg:text-base">
                    Derribá mitos y reforzá conceptos clave de seguridad vial con preguntas desafiantes.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-xs lg:text-sm text-muted-foreground">
                    <p>🧾 10 preguntas por partida</p>
                    <p>🔍 Mitos, infracciones y consejos</p>
                    <p>🏅 Puntaje por respuestas correctas</p>
                  </div>
                  <Button className="w-full mt-3 lg:mt-4 text-base lg:text-lg" size="lg">
                    Jugar Trivia
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          <Button variant="outline" size="lg" className="w-full bg-transparent" onClick={onViewRankings}>
            📊 Ver Rankings del Día
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
