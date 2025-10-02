// Traffic education questions and data

export interface RoscoQuestion {
  letter: string
  question: string
  answer: string
  hint?: string
}

export interface MemotestCard {
  id: number
  sign: string
  meaning: string
  emoji: string
}

export const roscoQuestions: RoscoQuestion[] = [
  {
    letter: "S",
    question:
      "Empieza con S. Dispositivo de tres luces (roja, amarilla y verde) que regula el tránsito en las esquinas",
    answer: "SEMAFORO",
  },
  {
    letter: "E",
    question: "Empieza con E. Acción de dejar el vehículo detenido en la vía pública",
    answer: "ESTACIONAR",
  },
  {
    letter: "G",
    question: "Empieza con G. Movimiento del vehículo para cambiar de dirección, debe señalizarse con la luz de...",
    answer: "GIRO",
  },
  {
    letter: "U",
    question: "Contiene la letra U. Elemento de seguridad obligatorio que debe usar el conductor y todos los pasajeros",
    answer: "CINTURON",
  },
  {
    letter: "R",
    question: "Empieza con R. Documento obligatorio que habilita a conducir vehículos en Argentina",
    answer: "REGISTRO",
  },
  {
    letter: "I",
    question: "Empieza con I. Violación a las normas de tránsito que puede resultar en multa o quita de puntos",
    answer: "INFRACCION",
  },
  {
    letter: "D",
    question:
      "Empieza con D. En una rotonda o bocacalle sin señalizar, tiene prioridad el vehículo que viene por la...",
    answer: "DERECHA",
  },
  {
    letter: "A",
    question:
      "Empieza con A. Sustancia cuyo consumo está prohibido al conducir. El límite legal en Argentina es 0,5 g/l en sangre",
    answer: "ALCOHOL",
  },
  {
    letter: "D",
    question: "Empieza con D. Espacio que debe mantenerse entre vehículos para evitar colisiones",
    answer: "DISTANCIA",
  },
  {
    letter: "V",
    question: "Empieza con V. En zonas urbanas de Argentina, el límite general es de 40 a 60 km/h de...",
    answer: "VELOCIDAD",
  },
  {
    letter: "I",
    question: "Contiene la letra I. Luz que se enciende y apaga para indicar un giro o cambio de carril",
    answer: "INTERMITENTE",
  },
  {
    letter: "A",
    question: "Empieza con A. Vía de alta velocidad con múltiples carriles, como la Panamericana o la 25 de Mayo",
    answer: "AUTOPISTA",
  },
  {
    letter: "L",
    question:
      "Empieza con L. Dispositivos de iluminación del vehículo que deben encenderse de noche o con poca visibilidad",
    answer: "LUCES",
  },
]

export const memotestCards: MemotestCard[] = [
  { id: 1, sign: "PARE", meaning: "Detención obligatoria", emoji: "🛑" },
  { id: 2, sign: "CEDA EL PASO", meaning: "Dar prioridad", emoji: "⚠️" },
  { id: 3, sign: "VELOCIDAD MÁXIMA 40", meaning: "Límite urbano", emoji: "⚡" },
  { id: 4, sign: "PROHIBIDO ESTACIONAR", meaning: "No detenerse", emoji: "🚫" },
  { id: 5, sign: "SENDA PEATONAL", meaning: "Paso de peatones", emoji: "🚶" },
  { id: 6, sign: "ZONA ESCOLAR", meaning: "Precaución niños", emoji: "🏫" },
  { id: 7, sign: "CURVA PELIGROSA", meaning: "Reducir velocidad", emoji: "↪️" },
  { id: 8, sign: "PROHIBIDO GIRAR EN U", meaning: "No retornar", emoji: "↩️" },
]

export type AgeCategory = "niños" | "adolescentes" | "adultos"

export function getAgeCategory(age: number): AgeCategory {
  if (age >= 6 && age <= 12) return "niños"
  if (age >= 13 && age <= 17) return "adolescentes"
  return "adultos"
}

export interface PlayerScore {
  name: string
  age: number
  category: AgeCategory
  score: number
  game: string
  timestamp: number
}
