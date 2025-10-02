"use client"

import { useState } from "react"
import { WelcomeScreen } from "@/components/welcome-screen"
import { GameMenu } from "@/components/game-menu"
import { RoscoGame } from "@/components/rosco-game"
import { MemotestGame } from "@/components/memotest-game"
import { Rankings } from "@/components/rankings"
import { getAgeCategory, type AgeCategory } from "@/lib/game-data"

type Screen = "welcome" | "menu" | "rosco" | "memotest" | "rankings"

export default function Home() {
  const [screen, setScreen] = useState<Screen>("welcome")
  const [playerName, setPlayerName] = useState("")
  const [playerAge, setPlayerAge] = useState(0)
  const [category, setCategory] = useState<AgeCategory>("adultos")

  const handleStart = (name: string, age: number) => {
    setPlayerName(name)
    setPlayerAge(age)
    setCategory(getAgeCategory(age))
    setScreen("menu")
  }

  const handleSelectGame = (game: "rosco" | "memotest") => {
    setScreen(game)
  }

  const handleFinishGame = () => {
    setScreen("menu")
  }

  const handleViewRankings = () => {
    setScreen("rankings")
  }

  const handleBackToMenu = () => {
    setScreen("menu")
  }

  return (
    <>
      {screen === "welcome" && <WelcomeScreen onStart={handleStart} />}
      {screen === "menu" && (
        <GameMenu
          playerName={playerName}
          playerAge={playerAge}
          category={category}
          onSelectGame={handleSelectGame}
          onViewRankings={handleViewRankings}
        />
      )}
      {screen === "rosco" && (
        <RoscoGame playerName={playerName} playerAge={playerAge} category={category} onFinish={handleFinishGame} />
      )}
      {screen === "memotest" && (
        <MemotestGame playerName={playerName} playerAge={playerAge} category={category} onFinish={handleFinishGame} />
      )}
      {screen === "rankings" && <Rankings onBack={handleBackToMenu} />}
    </>
  )
}
