"use client"

import { useMemo, useState } from "react"
import { WelcomeScreen } from "@/components/welcome-screen"
import { GameMenu } from "@/components/game-menu"
import { RoscoGame } from "@/components/rosco-game"
import { MemotestGame } from "@/components/memotest-game"
import { TriviaGame } from "@/components/trivia-game"
import { Rankings } from "@/components/rankings"
import { getAgeCategory, type AgeCategory } from "@/lib/game-data"

type Screen = "welcome" | "menu" | "rosco" | "memotest" | "trivia" | "rankings"

export default function Home() {
  const [screen, setScreen] = useState<Screen>("welcome")
  const [playerName, setPlayerName] = useState("")
  const [playerAge, setPlayerAge] = useState(0)
  const [playerDni, setPlayerDni] = useState("")
  const [playerPhone, setPlayerPhone] = useState("")
  const [category, setCategory] = useState<AgeCategory>("adolescentes_y_adultos")

  const hasValidPlayer = useMemo(() => {
    const trimmedName = playerName.trim()
    const trimmedDni = playerDni.trim()
    const trimmedPhone = playerPhone.trim()
    return (
      trimmedName.length > 0 &&
      playerAge >= 4 &&
      playerAge <= 100 &&
      trimmedDni.length >= 7 &&
      trimmedPhone.length >= 6
    )
  }, [playerAge, playerDni, playerName, playerPhone])

  const applyPlayerData = ({ name, age, dni, phone }: { name: string; age: number; dni: string; phone: string }) => {
    setPlayerName(name)
    setPlayerAge(age)
    setPlayerDni(dni)
    setPlayerPhone(phone)
    setCategory(getAgeCategory(age))
  }

  const handleStart = ({ name, age, dni, phone }: { name: string; age: number; dni: string; phone: string }) => {
    applyPlayerData({ name, age, dni, phone })
    setScreen("menu")
  }

  const handleViewRankingsFromWelcome = (player: {
    name: string
    age: number
    dni: string
    phone: string
  } | null) => {
    if (player) {
      applyPlayerData(player)
    }
    setScreen("rankings")
  }

  const handleSelectGame = (game: "rosco" | "memotest" | "trivia") => {
    if (!hasValidPlayer) {
      setScreen("welcome")
      return
    }
    const allowedGames = category === "niños" ? ["memotest"] : ["rosco", "trivia"]
    if (!allowedGames.includes(game)) return
    setScreen(game)
  }

  const handleFinishGame = () => {
    setScreen("menu")
  }

  const handleViewRankings = () => {
    setScreen("rankings")
  }

  const handleBackToMenu = () => {
    setScreen(hasValidPlayer ? "menu" : "welcome")
  }

  return (
    <>
      {screen === "welcome" && <WelcomeScreen onStart={handleStart} onViewRankings={handleViewRankingsFromWelcome} />}
      {screen === "menu" && (
        <GameMenu
          playerName={playerName}
          playerAge={playerAge}
          category={category}
          playerDni={playerDni}
          playerPhone={playerPhone}
          onSelectGame={handleSelectGame}
          onViewRankings={handleViewRankings}
        />
      )}
      {screen === "rosco" && (
        <RoscoGame
          playerName={playerName}
          playerAge={playerAge}
          playerDni={playerDni}
          playerPhone={playerPhone}
          category={category}
          onFinish={handleFinishGame}
        />
      )}
      {screen === "memotest" && (
        <MemotestGame
          playerName={playerName}
          playerAge={playerAge}
          playerDni={playerDni}
          playerPhone={playerPhone}
          category={category}
          onFinish={handleFinishGame}
        />
      )}
      {screen === "trivia" && (
        <TriviaGame
          playerName={playerName}
          playerAge={playerAge}
          playerDni={playerDni}
          playerPhone={playerPhone}
          category={category}
          onFinish={handleFinishGame}
        />
      )}
      {screen === "rankings" && <Rankings onBack={handleBackToMenu} />}
    </>
  )
}
