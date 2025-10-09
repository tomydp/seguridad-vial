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
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [dni, setDni] = useState("")
  const [phone, setPhone] = useState("")
  const ageNumber = Number.parseInt(age, 10)
  const isAgeValid = !Number.isNaN(ageNumber) && ageNumber >= 6 && ageNumber <= 100
  const derivedCategory = isAgeValid ? getAgeCategory(ageNumber) : null
  const derivedCategoryLabel = derivedCategory ? ageCategoryLabels[derivedCategory] : null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const ageNum = Number.parseInt(age, 10)
    const dniValue = dni.trim()
    const phoneValue = phone.trim()
    if (name.trim() && !Number.isNaN(ageNum) && ageNum >= 6 && ageNum <= 100 && dniValue && phoneValue) {
      onStart({
        name: name.trim(),
        age: ageNum,
        dni: dniValue,
        phone: phoneValue,
      })
    }
  }

  const isValid =
    Boolean(name.trim()) && isAgeValid && dni.trim().length >= 7 && phone.trim().length >= 6

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
      <Card className="w-full max-w-2xl shadow-2xl border-4">
        <CardHeader className="text-center space-y-3 sm:space-y-4 pb-6 sm:pb-8">
          <div className="flex justify-center gap-3 sm:gap-4 text-4xl sm:text-6xl mb-2 sm:mb-4">
            <span>🚦</span>
            <span>🚗</span>
            <span>🚴</span>
          </div>
          <CardTitle className="text-3xl sm:text-5xl font-bold text-balance">Educación Vial</CardTitle>
          <CardDescription className="text-base sm:text-xl text-pretty px-2">
            Aprende las normas de tránsito de manera divertida
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-base sm:text-lg font-semibold">
                ¿Cómo te llamas?
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Tu nombre"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="text-base sm:text-lg h-12 sm:h-14 text-center"
                maxLength={30}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="age" className="text-base sm:text-lg font-semibold">
                ¿Cuántos años tienes?
              </Label>
              <Input
                id="age"
                type="number"
                placeholder="Tu edad"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="text-base sm:text-lg h-12 sm:h-14 text-center"
                min={6}
                max={100}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dni" className="text-base sm:text-lg font-semibold">
                ¿Cuál es tu DNI?
              </Label>
              <Input
                id="dni"
                type="text"
                inputMode="numeric"
                placeholder="Ej: 12345678"
                value={dni}
                onChange={(e) => setDni(e.target.value)}
                className="text-base sm:text-lg h-12 sm:h-14 text-center"
                maxLength={25}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-base sm:text-lg font-semibold">
                ¿Tu número de teléfono?
              </Label>
              <Input
                id="phone"
                type="tel"
                inputMode="tel"
                placeholder="Ej: +54 11 2345 6789"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="text-base sm:text-lg h-12 sm:h-14 text-center"
                maxLength={20}
              />
            </div>
            {isAgeValid && derivedCategoryLabel && (
              <div className="p-3 sm:p-4 bg-primary/10 rounded-lg text-center">
                <p className="text-base sm:text-lg font-medium">
                  Categoría: <span className="font-bold">{derivedCategoryLabel}</span>
                </p>
              </div>
            )}
            <Button
              type="submit"
              size="lg"
              disabled={!isValid}
              className="w-full h-14 sm:h-16 text-xl sm:text-2xl font-bold"
            >
              ¡Comenzar! 🎮
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
