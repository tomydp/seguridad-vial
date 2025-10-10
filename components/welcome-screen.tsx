"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { ageCategoryLabels, getAgeCategory } from "@/lib/game-data"

interface WelcomeScreenProps {
  onStart: (player: { name: string; age: number; dni: string; phone: string }) => void
  onViewRankings: (player: { name: string; age: number; dni: string; phone: string } | null) => void
}

export function WelcomeScreen({ onStart, onViewRankings }: WelcomeScreenProps) {
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [dni, setDni] = useState("")
  const [phone, setPhone] = useState("")
  const ageNumber = Number.parseInt(age, 10)
  const isAgeValid = !Number.isNaN(ageNumber) && ageNumber >= 4 && ageNumber <= 100
  const derivedCategory = isAgeValid ? getAgeCategory(ageNumber) : null
  const derivedCategoryLabel = derivedCategory ? ageCategoryLabels[derivedCategory] : null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const ageNum = Number.parseInt(age, 10)
    const dniValue = dni.trim()
    const phoneValue = phone.trim()
    if (name.trim() && !Number.isNaN(ageNum) && ageNum >= 4 && ageNum <= 100 && dniValue && phoneValue) {
      const payload = {
        name: name.trim(),
        age: ageNum,
        dni: dniValue,
        phone: phoneValue,
      }
      onStart(payload)
    }
  }

  const isValid =
    Boolean(name.trim()) && isAgeValid && dni.trim().length >= 7 && phone.trim().length >= 6

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
      <Card className="w-full max-w-2xl shadow-2xl border-4">
        <CardHeader className="text-center space-y-3 sm:space-y-4 pb-6 sm:pb-8">
          <div className="flex justify-center gap-3 sm:gap-4 text-2xl lg:text-5xl mb-2 sm:mb-4">
            <span>🚦</span>
            <span>🚗</span>
            <span>🚴</span>
          </div>
          <CardTitle className="text-xl lg:text-4xl font-bold text-balance">Educación Vial</CardTitle>
          <CardDescription className="text-sm lg:text-lg text-pretty px-2">
            Aprende las normas de tránsito de manera divertida
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-base lg:text-lg font-semibold">
                ¿Cómo te llamas?
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Tu nombre"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="text-base lg:text-lg h-11 lg:h-14 text-center"
                maxLength={30}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="age" className="text-base lg:text-lg font-semibold">
                ¿Cuántos años tienes?
              </Label>
              <Input
                id="age"
                type="number"
                placeholder="Tu edad"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="text-base lg:text-lg h-11 lg:h-14 text-center"
                min={4}
                max={100}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dni" className="text-base lg:text-lg font-semibold">
                ¿Cuál es tu DNI?
              </Label>
              <Input
                id="dni"
                type="text"
                inputMode="numeric"
                placeholder="Ej: 12345678"
                value={dni}
                onChange={(e) => setDni(e.target.value)}
                className="text-base lg:text-lg h-11 lg:h-14 text-center"
                maxLength={25}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-base lg:text-lg font-semibold">
                ¿Tu número de teléfono?
              </Label>
              <Input
                id="phone"
                type="tel"
                inputMode="tel"
                placeholder="Ej: 3573400000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="text-base lg:text-lg h-11 lg:h-14 text-center"
                maxLength={20}
              />
            </div>
            {isAgeValid && derivedCategoryLabel && (
              <div className="p-3 lg:p-4 bg-primary/10 rounded-lg text-center">
                <p className="text-base lg:text-lg font-medium">
                  Categoría: <span className="font-bold">{derivedCategoryLabel}</span>
                </p>
              </div>
            )}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                type="submit"
                size="lg"
                disabled={!isValid}
                className="flex-1 h-11 lg:h-14 text-lg lg:text-xl font-bold"
              >
                ¡Comenzar! 🎮
              </Button>
              <Button
                type="button"
                size="lg"
                variant="outline"
                className="flex-1 h-11 lg:h-14 text-base lg:text-lg font-semibold"
                onClick={() => {
                  const ageNum = Number.parseInt(age, 10)
                  if (
                    !name.trim() ||
                    Number.isNaN(ageNum) ||
                    ageNum < 4 ||
                    ageNum > 100 ||
                    dni.trim().length < 7 ||
                    phone.trim().length < 6
                  ) {
                    onViewRankings(null)
                    return
                  }
                  onViewRankings({
                    name: name.trim(),
                    age: ageNum,
                    dni: dni.trim(),
                    phone: phone.trim(),
                  })
                }}
              >
                Ver rankings 📊
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
