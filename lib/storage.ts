// Local storage utilities for rankings

import type { PlayerScore } from "./game-data"

const STORAGE_KEY = "educacion_vial_rankings"

export function saveScore(score: PlayerScore): void {
  const scores = getScores()
  scores.push(score)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(scores))
}

export function getScores(): PlayerScore[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : []
}

export function getTopScores(game: string, category?: string, limit = 10): PlayerScore[] {
  const scores = getScores()
  return scores
    .filter((s) => s.game === game && (!category || s.category === category))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}

export function getTodayScores(): PlayerScore[] {
  const scores = getScores()
  const today = new Date().setHours(0, 0, 0, 0)
  return scores.filter((s) => new Date(s.timestamp).setHours(0, 0, 0, 0) === today)
}
