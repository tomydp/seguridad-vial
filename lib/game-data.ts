// Traffic education questions and data

export interface RoscoQuestion {
  id?: number
  letter: string
  question: string
  answers: string[]
  preferredAnswer?: string
  hint?: string
}

export interface MemotestCard {
  id: number
  label: string
  imageSrc: string
}

export interface TriviaQuestion {
  id: number
  category: "preguntas" | "mitos" | "infracciones" | "consejos"
  question: string
  answer: string
}

export const roscoQuestions: RoscoQuestion[] = [
  {
    letter: "S",
    question:
      "Empieza con S. Dispositivo de tres luces (roja, amarilla y verde) que regula el tránsito en las esquinas",
    answers: ["SEMAFORO"],
  },
  {
    letter: "E",
    question: "Empieza con E. Acción de dejar el vehículo detenido en la vía pública",
    answers: ["ESTACIONAR"],
  },
  {
    letter: "G",
    question: "Empieza con G. Movimiento del vehículo para cambiar de dirección, debe señalizarse con la luz de...",
    answers: ["GIRO"],
  },
  {
    letter: "U",
    question: "Contiene la letra U. Elemento de seguridad obligatorio que debe usar el conductor y todos los pasajeros",
    answers: ["CINTURON"],
  },
  {
    letter: "R",
    question: "Empieza con R. Documento obligatorio que habilita a conducir vehículos en Argentina",
    answers: ["REGISTRO"],
  },
  {
    letter: "I",
    question: "Empieza con I. Violación a las normas de tránsito que puede resultar en multa o quita de puntos",
    answers: ["INFRACCION"],
  },
  {
    letter: "D",
    question:
      "Empieza con D. En una rotonda o bocacalle sin señalizar, tiene prioridad el vehículo que viene por la...",
    answers: ["DERECHA"],
  },
  {
    letter: "A",
    question:
      "Empieza con A. Sustancia cuyo consumo está prohibido al conducir. El límite legal en Argentina es 0,5 g/l en sangre",
    answers: ["ALCOHOL"],
  },
  {
    letter: "D",
    question: "Empieza con D. Espacio que debe mantenerse entre vehículos para evitar colisiones",
    answers: ["DISTANCIA"],
  },
  {
    letter: "V",
    question: "Empieza con V. En zonas urbanas de Argentina, el límite general es de 40 a 60 km/h de...",
    answers: ["VELOCIDAD"],
  },
  {
    letter: "I",
    question: "Contiene la letra I. Luz que se enciende y apaga para indicar un giro o cambio de carril",
    answers: ["INTERMITENTE"],
  },
  {
    letter: "A",
    question: "Empieza con A. Vía de alta velocidad con múltiples carriles, como la Panamericana o la 25 de Mayo",
    answers: ["AUTOPISTA"],
  },
  {
    letter: "L",
    question:
      "Empieza con L. Dispositivos de iluminación del vehículo que deben encenderse de noche o con poca visibilidad",
    answers: ["LUCES"],
  },
]

export const memotestCards: MemotestCard[] = [
  { id: 1, label: "Señal de tránsito 1", imageSrc: "/memotest/1.jpeg" },
  { id: 2, label: "Señal de tránsito 2", imageSrc: "/memotest/2.jpeg" },
  { id: 3, label: "Señal de tránsito 3", imageSrc: "/memotest/3.jpeg" },
  { id: 4, label: "Señal de tránsito 4", imageSrc: "/memotest/4.jpeg" },
  { id: 5, label: "Señal de tránsito 5", imageSrc: "/memotest/5.jpeg" },
  { id: 6, label: "Señal de tránsito 6", imageSrc: "/memotest/6.jpeg" },
  { id: 7, label: "Señal de tránsito 7", imageSrc: "/memotest/7.jpeg" },
  { id: 8, label: "Señal de tránsito 8", imageSrc: "/memotest/8.jpeg" },
  { id: 9, label: "Señal de tránsito 9", imageSrc: "/memotest/9.jpeg" },
  { id: 10, label: "Señal de tránsito 10", imageSrc: "/memotest/10.png" },
  { id: 11, label: "Señal de tránsito 11", imageSrc: "/memotest/11.png" },
  { id: 12, label: "Señal de tránsito 12", imageSrc: "/memotest/12.jpeg" },
  { id: 13, label: "Señal de tránsito 13", imageSrc: "/memotest/13.jpeg" },
  { id: 14, label: "Señal de tránsito 14", imageSrc: "/memotest/14.jpeg" },
  { id: 15, label: "Señal de tránsito 15", imageSrc: "/memotest/15.jpeg" },
  { id: 16, label: "Señal de tránsito 16", imageSrc: "/memotest/16.jpeg" },
  { id: 17, label: "Señal de tránsito 17", imageSrc: "/memotest/17.jpeg" },
]

export const triviaQuestions: TriviaQuestion[] = [
  {
    id: 1,
    category: "preguntas",
    question: "¿Los siniestros de tránsito son hechos fortuitos o pueden evitarse?",
    answer:
      "Los siniestros son causales y prevenibles: suelen originarse en inconductas como distracciones, alcohol, celular o exceso de velocidad.",
  },
  {
    id: 2,
    category: "preguntas",
    question: "¿Qué delitos penales puede cometer un conductor imprudente?",
    answer:
      "Puede incurrir en homicidio culposo (art. 84 bis), lesiones culposas (art. 94 bis), picadas (art. 193) y afrontar daños civiles.",
  },
  {
    id: 3,
    category: "preguntas",
    question: "¿Cuántas personas pueden viajar en un auto o una moto?",
    answer:
      "En autos pueden viajar tantas personas como cinturones disponibles; en motos solo se permite el conductor y un pasajero.",
  },
  {
    id: 4,
    category: "preguntas",
    question: "¿Qué documentación y elementos son obligatorios para circular?",
    answer:
      "Licencia, cédula o tarjeta verde, seguro vigente, DNI y los elementos de seguridad reglamentarios del vehículo.",
  },
  {
    id: 5,
    category: "preguntas",
    question: "¿Cuál es la diferencia entre detenerse y estacionar?",
    answer:
      "Detenerse es una parada breve sin apagar el motor ni abandonar el vehículo; estacionar implica apagarlo y poder dejarlo por más tiempo.",
  },
  {
    id: 6,
    category: "preguntas",
    question: "¿Quién tiene prioridad en una rotonda?",
    answer: "Tiene prioridad quien ya circula por la rotonda; quien se incorpora debe ceder el paso.",
  },
  {
    id: 7,
    category: "preguntas",
    question: "En una esquina sin semáforo, si un peatón llega primero, ¿quién tiene prioridad?",
    answer: "El peatón tiene prioridad si llega primero a la intersección.",
  },
  {
    id: 8,
    category: "preguntas",
    question: "¿Por dónde debe cruzar un peatón si no hay senda pintada?",
    answer: "Debe cruzar por la esquina, como si la senda estuviera demarcada.",
  },
  {
    id: 9,
    category: "preguntas",
    question: "¿Por qué el alcohol es tan riesgoso para la conducción?",
    answer:
      "Porque vuelve al conductor lento, torpe y poco reactivo, reduciendo su capacidad de respuesta ante situaciones de riesgo.",
  },
  {
    id: 10,
    category: "preguntas",
    question: "¿Cuál es la maniobra más peligrosa al conducir?",
    answer:
      "Girar en U, ya que combina cambio de trayectoria, pérdida de visibilidad y múltiples puntos ciegos.",
  },
  {
    id: 11,
    category: "preguntas",
    question: "¿Qué elementos debe tener una bicicleta para circular?",
    answer: "Debe contar con frenos en buen estado, casco y bocina o timbre.",
  },
  {
    id: 12,
    category: "preguntas",
    question: "¿Las bicicletas deben circular en el mismo sentido que los vehículos?",
    answer: "Sí, es verdadero: deben ir en el mismo sentido que el tránsito vehicular.",
  },
  {
    id: 13,
    category: "preguntas",
    question: "¿Por qué carriles deben circular las bicicletas?",
    answer:
      "Por el carril que les corresponde, evitando ir entre vehículos, en contramano o por el centro de la calzada.",
  },
  {
    id: 14,
    category: "preguntas",
    question: "¿Los motociclistas tienen más riesgo de lesionarse en un siniestro?",
    answer: "Sí, hasta 10 veces más que quienes viajan en autos.",
  },
  {
    id: 15,
    category: "preguntas",
    question: "¿Qué beneficios aporta el casco ante un siniestro en moto?",
    answer:
      "Reduce 35% el riesgo de fallecer, 65% las lesiones craneoencefálicas y 50% las chances de requerir terapia intensiva.",
  },
  {
    id: 16,
    category: "preguntas",
    question: "¿Cuál es el tipo de siniestro más frecuente en motocicletas?",
    answer: "Los choques por alcance: el vehículo de adelante frena y el motociclista no logra detenerse a tiempo.",
  },
  {
    id: 17,
    category: "mitos",
    question: "¿El conductor del auto puede viajar sin cinturón?",
    answer:
      "Falso: el cinturón evita salir despedido e impactar contra el parabrisas, volante u otras partes del vehículo.",
  },
  {
    id: 18,
    category: "mitos",
    question: "¿En los asientos traseros no hace falta cinturón?",
    answer: "Falso: todos los ocupantes deben usarlo para protegerse.",
  },
  {
    id: 19,
    category: "mitos",
    question: "¿Tomar mucha agua disminuye el nivel de alcohol en sangre?",
    answer: "Falso: el alcohol circula por la sangre y no se reduce bebiendo agua.",
  },
  {
    id: 20,
    category: "mitos",
    question: "¿Lavarse los dientes elimina el alcohol del organismo?",
    answer: "Falso: el aliento cambia, pero el alcohol sigue en sangre.",
  },
  {
    id: 21,
    category: "mitos",
    question: "¿Soplar despacito en un control evita que detecten alcohol?",
    answer: "Falso: el alcoholímetro mide la concentración aunque se sople suave.",
  },
  {
    id: 22,
    category: "mitos",
    question: "¿Comer caramelos de menta o chocolate disminuye el alcohol en sangre?",
    answer: "No, solo cambia el sabor; el nivel de alcohol permanece igual.",
  },
  {
    id: 23,
    category: "mitos",
    question: "¿Tomar una cucharada de aceite antes de beber evita la intoxicación alcohólica?",
    answer: "Falso: ningún truco previo impide que el alcohol pase a la sangre.",
  },
  {
    id: 24,
    category: "mitos",
    question: "¿El café elimina el sueño al volante?",
    answer:
      "Falso: apenas disimula el cansancio y, cuando se agota el efecto, aumenta el riesgo de quedarse dormido.",
  },
  {
    id: 25,
    category: "mitos",
    question: "¿Conversar con el conductor evita el cansancio?",
    answer: "Falso: hablar puede distraer y no elimina el agotamiento.",
  },
  {
    id: 26,
    category: "mitos",
    question: "¿Una sola copa de alcohol no genera efectos?",
    answer: "Falso: no existe una dosis mínima inocua, el alcohol actúa desde la primera copa.",
  },
  {
    id: 27,
    category: "mitos",
    question: "¿El peatón siempre tiene prioridad sin importar cómo cruce?",
    answer: "Falso: debe cruzar por donde corresponde para tener prioridad efectiva.",
  },
  {
    id: 28,
    category: "infracciones",
    question: "¿Puedo seguir circulando con licencia vencida o sin licencia?",
    answer: "No, es equivalente a no tener licencia y se prohíbe continuar circulando.",
  },
  {
    id: 29,
    category: "infracciones",
    question:
      "Si un acompañante decide no ponerse el cinturón y un control detecta la falta, ¿a quién multan?",
    answer: "La multa recae sobre el conductor del vehículo.",
  },
  {
    id: 30,
    category: "infracciones",
    question: "¿Cuándo un siniestro vial puede generar consecuencias penales?",
    answer:
      "Cuando hay víctimas con lesiones graves o gravísimas, o una persona fallece a causa del hecho.",
  },
  {
    id: 31,
    category: "infracciones",
    question: "¿En qué casos un conductor puede ir a prisión tras un siniestro?",
    answer:
      "Si conducía con alcohol, en contramano, cruzó en rojo u otras conductas graves, puede recibir penas de 2 a 5 años.",
  },
  {
    id: 32,
    category: "consejos",
    question: "¿Qué cuidados tomar al conducir bajo lluvia en la ruta?",
    answer:
      "Reducir la velocidad, realizar maniobras suaves y aumentar la distancia de seguridad con otros vehículos.",
  },
  {
    id: 33,
    category: "consejos",
    question: "¿Qué luces deben usarse al circular con niebla?",
    answer: "Luz baja y antiniebla; nunca usar la luz alta.",
  },
]

export type AgeCategory = "niños" | "adolescentes_y_adultos"

export const ageCategoryLabels: Record<AgeCategory, string> = {
  niños: "Niños",
  adolescentes_y_adultos: "Adolescentes y Adultos",
}

export function getAgeCategory(age: number): AgeCategory {
  if (age >= 4 && age <= 12) return "niños"
  return "adolescentes_y_adultos"
}

export interface PlayerScore {
  name: string
  age: number
  category: AgeCategory
  score: number
  game: string
  timestamp: number
}
