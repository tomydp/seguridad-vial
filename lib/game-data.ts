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
  options: string[]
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
    question: "¿Accidentes o siniestros de tránsito? ¿Evitables o hechos fortuitos?",
    options: [
      "A) Son totalmente inevitables y ocurren por azar.",
      "B) Son hechos naturales imposibles de prevenir.",
      "C) Son obra del destino y no se pueden evitar.",
      "D) Los accidentes son hechos causales y no casuales; pueden prevenirse y evitarse, la mayoría se origina por inconductas como distracciones, alcohol o velocidad.",
    ],
    answer:
      "D) Los accidentes son hechos causales y no casuales; pueden prevenirse y evitarse, la mayoría se origina por inconductas como distracciones, alcohol o velocidad.",
  },
  {
    id: 2,
    category: "preguntas",
    question: "¿Qué delitos penales puede cometer el conductor de un vehículo?",
    options: [
      "A) Robo y hurto agravado.",
      "B) Homicidio culposo, lesiones culposas o picadas ilegales.",
      "C) Delitos ambientales y comerciales.",
      "D) Ninguno, los accidentes no son delitos.",
    ],
    answer: "B) Homicidio culposo, lesiones culposas o picadas ilegales.",
  },
  {
    id: 3,
    category: "preguntas",
    question: "¿Cuántas personas deben circular en el vehículo?",
    options: [
      "A) Tantas como cinturones de seguridad tenga el vehículo.",
      "B) Las que entren cómodamente.",
      "C) Hasta cinco personas sin importar la cantidad de cinturones.",
      "D) Depende del modelo del auto.",
    ],
    answer: "A) Tantas como cinturones de seguridad tenga el vehículo.",
  },
  {
    id: 4,
    category: "preguntas",
    question: "¿Qué documentación y elementos debo llevar para circular con un vehículo?",
    options: [
      "A) Solamente DNI y licencia.",
      "B) Licencia y comprobante de compra del vehículo.",
      "C) Licencia, cédula verde, seguro, DNI y elementos de seguridad.",
      "D) Solo patente y comprobante de pago de impuestos.",
    ],
    answer: "C) Licencia, cédula verde, seguro, DNI y elementos de seguridad.",
  },
  {
    id: 5,
    category: "preguntas",
    question: "¿Cuál es la diferencia entre detenerse y estacionar?",
    options: [
      "A) Detenerse es parar momentáneamente sin abandonar el vehículo; estacionar implica apagar el motor y poder dejar el auto.",
      "B) No hay diferencia, son sinónimos.",
      "C) Detenerse es solo por emergencias.",
      "D) Estacionar es dejar el auto con el motor encendido.",
    ],
    answer:
      "A) Detenerse es parar momentáneamente sin abandonar el vehículo; estacionar implica apagar el motor y poder dejar el auto.",
  },
  {
    id: 6,
    category: "preguntas",
    question: "¿Quién tiene prioridad en una rotonda?",
    options: [
      "A) El que llega primero.",
      "B) El más grande o rápido.",
      "C) El que ya circula por la rotonda.",
      "D) El que toca bocina primero.",
    ],
    answer: "C) El que ya circula por la rotonda.",
  },
  {
    id: 7,
    category: "preguntas",
    question: "¿Quién tiene prioridad en una esquina sin semáforo si un peatón quiere cruzar?",
    options: [
      "A) El auto, porque no hay senda.",
      "B) El peatón, si llega primero a la intersección.",
      "C) El vehículo más rápido.",
      "D) Nadie, depende del sentido de la calle.",
    ],
    answer: "B) El peatón, si llega primero a la intersección.",
  },
  {
    id: 8,
    category: "preguntas",
    question: "¿Por dónde se cruza en una esquina sin sendas peatonales pintadas?",
    options: [
      "A) Por la esquina, como si la senda estuviera marcada.",
      "B) Por el medio de la calle.",
      "C) Donde haya menos autos.",
      "D) En diagonal.",
    ],
    answer: "A) Por la esquina, como si la senda estuviera marcada.",
  },
  {
    id: 9,
    category: "preguntas",
    question: "¿Por qué el consumo de alcohol es tan riesgoso para la conducción?",
    options: [
      "A) Porque mejora la confianza.",
      "B) Porque da sueño.",
      "C) Porque vuelve lento y torpe al conductor, reduce su capacidad de reacción.",
      "D) Porque solo afecta si se toma mucho.",
    ],
    answer: "C) Porque vuelve lento y torpe al conductor, reduce su capacidad de reacción.",
  },
  {
    id: 10,
    category: "preguntas",
    question: "¿Cuál es la maniobra más peligrosa?",
    options: [
      "A) Cambiar de carril.",
      "B) Girar a la izquierda.",
      "C) Girar en U, porque se generan todos los riesgos posibles.",
      "D) Acelerar en bajada.",
    ],
    answer: "C) Girar en U, porque se generan todos los riesgos posibles.",
  },
  {
    id: 11,
    category: "preguntas",
    question: "¿Qué debe tener una bicicleta para circular?",
    options: [
      "A) Timbre y luces traseras.",
      "B) Frenos, casco y bocina.",
      "C) Ruedas nuevas.",
      "D) Reflectores solamente.",
    ],
    answer: "B) Frenos, casco y bocina.",
  },
  {
    id: 12,
    category: "preguntas",
    question: "¿Las bicicletas deben circular en el mismo sentido de los vehículos?",
    options: ["A) Verdadero.", "B) Falso.", "C) Solo en avenidas.", "D) Depende de la hora."],
    answer: "A) Verdadero.",
  },
  {
    id: 13,
    category: "preguntas",
    question: "¿Por dónde deben circular las bicicletas?",
    options: [
      "A) Por la vereda.",
      "B) En el medio del carril.",
      "C) Por el carril que les corresponde, evitando ir entre autos o en contramano.",
      "D) Por la banquina.",
    ],
    answer: "C) Por el carril que les corresponde, evitando ir entre autos o en contramano.",
  },
  {
    id: 14,
    category: "preguntas",
    question: "¿Los motociclistas tienen más posibilidades de sufrir un daño en un accidente?",
    options: ["A) Igual que un auto.", "B) Hasta 10 veces más.", "C) Menos riesgo por el casco.", "D) Solo si van rápido."],
    answer: "B) Hasta 10 veces más.",
  },
  {
    id: 15,
    category: "preguntas",
    question: "¿Cuáles son los beneficios de usar casco?",
    options: [
      "A) Solo evita multas.",
      "B) Reduce el viento.",
      "C) Reduce un 35% la posibilidad de morir y un 65% las lesiones graves.",
      "D) Ninguno, es incómodo.",
    ],
    answer: "C) Reduce un 35% la posibilidad de morir y un 65% las lesiones graves.",
  },
  {
    id: 16,
    category: "preguntas",
    question: "¿Cuáles son los accidentes más frecuentes en motocicleta?",
    options: [
      "A) Por alcance: el vehículo de adelante frena y el motociclista no llega a detenerse.",
      "B) Por derrape en curva.",
      "C) Por caída al subir al cordón.",
      "D) Por pinchadura.",
    ],
    answer: "A) Por alcance: el vehículo de adelante frena y el motociclista no llega a detenerse.",
  },
  {
    id: 17,
    category: "mitos",
    question: "¿El conductor del automóvil no necesita cinturón?",
    options: [
      "A) Solo si maneja despacio.",
      "B) No lo necesita si tiene airbag.",
      "C) Falso. El cinturón evita que salgan despedidos e impacten contra el volante o parabrisas.",
      "D) Verdadero, solo es obligatorio en autopistas.",
    ],
    answer:
      "C) Falso. El cinturón evita que salgan despedidos e impacten contra el volante o parabrisas.",
  },
  {
    id: 18,
    category: "mitos",
    question: "¿No hace falta cinturón en los asientos traseros?",
    options: [
      "A) Solo si el viaje es corto.",
      "B) Falso, todos los ocupantes deben usarlo.",
      "C) Verdadero, solo es obligatorio adelante.",
      "D) Depende del modelo del auto.",
    ],
    answer: "B) Falso, todos los ocupantes deben usarlo.",
  },
  {
    id: 19,
    category: "mitos",
    question: "¿Tomar mucha agua disminuye el nivel de alcohol en sangre?",
    options: [
      "A) Sí, ayuda a eliminar el alcohol más rápido.",
      "B) Falso, el alcohol está en la sangre, no en el estómago.",
      "C) Solo si se toma antes de beber.",
      "D) Solo si se combina con café.",
    ],
    answer: "B) Falso, el alcohol está en la sangre, no en el estómago.",
  },
  {
    id: 20,
    category: "mitos",
    question: "¿Soplar despacito en el test de alcohol ayuda a pasarlo?",
    options: [
      "A) Sí, engaña al alcoholímetro.",
      "B) Sirve para bajar el nivel medido.",
      "C) Falso, no modifica el resultado.",
      "D) Solo si se hace dos veces.",
    ],
    answer: "C) Falso, no modifica el resultado.",
  },
  {
    id: 21,
    category: "mitos",
    question: "¿Comer caramelos de menta o mucho chocolate disminuye el alcohol?",
    options: [
      "A) Sí, neutraliza el olor.",
      "B) Sí, ayuda a metabolizar el alcohol.",
      "C) No disminuye el alcohol en sangre, solo cambia el sabor o el aliento.",
      "D) Sí, pero solo si se come mucho.",
    ],
    answer: "C) No disminuye el alcohol en sangre, solo cambia el sabor o el aliento.",
  },
  {
    id: 22,
    category: "mitos",
    question: "¿Consumir aceite de oliva antes de beber evita embriagarse?",
    options: [
      "A) Sí, crea una barrera en el estómago.",
      "B) Falso, el alcohol pasa igual a la sangre.",
      "C) Sí, pero solo con aceite de oliva virgen.",
      "D) Depende del peso corporal.",
    ],
    answer: "B) Falso, el alcohol pasa igual a la sangre.",
  },
  {
    id: 23,
    category: "mitos",
    question: "¿El café elimina el sueño al manejar?",
    options: [
      "A) Falso, solo disfraza el cansancio y puede provocar quedarse dormido de golpe.",
      "B) Sí, reemplaza el descanso.",
      "C) Sí, pero solo café fuerte.",
      "D) Solo funciona si se toma frío.",
    ],
    answer:
      "A) Falso, solo disfraza el cansancio y puede provocar quedarse dormido de golpe.",
  },
  {
    id: 24,
    category: "mitos",
    question: "¿Conversar con el conductor elimina el cansancio?",
    options: [
      "A) Sí, lo mantiene despierto.",
      "B) Falso, distrae y aumenta el riesgo de accidente.",
      "C) Solo si se habla de temas alegres.",
      "D) Sí, si se apagan las luces del auto.",
    ],
    answer: "B) Falso, distrae y aumenta el riesgo de accidente.",
  },
  {
    id: 25,
    category: "mitos",
    question: "¿Una copa de alcohol no hace efecto?",
    options: [
      "A) Falso, no hay cantidades mínimas seguras: una copa ya produce efectos.",
      "B) Verdadero, el cuerpo lo tolera.",
      "C) Solo afecta si se toma en ayunas.",
      "D) Depende del tipo de bebida.",
    ],
    answer:
      "A) Falso, no hay cantidades mínimas seguras: una copa ya produce efectos.",
  },
  {
    id: 26,
    category: "mitos",
    question: "¿El peatón siempre tiene prioridad?",
    options: [
      "A) Sí, siempre puede cruzar donde quiera.",
      "B) Falso, debe hacerlo por donde corresponde y con precaución.",
      "C) Solo en calles con semáforo.",
      "D) Verdadero, aunque no haya senda.",
    ],
    answer: "B) Falso, debe hacerlo por donde corresponde y con precaución.",
  },
  {
    id: 27,
    category: "infracciones",
    question: "¿Circular sin licencia o con licencia vencida es lo mismo?",
    options: [
      "A) Sí, en ambos casos no se puede seguir circulando.",
      "B) No, con licencia vencida se puede continuar.",
      "C) Solo si el vencimiento es menor a un mes.",
      "D) Depende de la categoría del vehículo.",
    ],
    answer: "A) Sí, en ambos casos no se puede seguir circulando.",
  },
  {
    id: 28,
    category: "infracciones",
    question: "Si una persona transportada no usa cinturón, ¿quién recibe la multa?",
    options: [
      "A) El acompañante.",
      "B) El conductor.",
      "C) Ambos.",
      "D) Nadie, solo se advierte.",
    ],
    answer: "B) El conductor.",
  },
  {
    id: 29,
    category: "infracciones",
    question: "¿Cuándo un accidente de tránsito puede tener consecuencias penales?",
    options: [
      "A) Cuando alguien sufre lesiones graves o muere a causa del hecho.",
      "B) Solo si hay más de dos vehículos involucrados.",
      "C) Cuando el conductor no tiene seguro.",
      "D) Si ocurre en una ruta nacional.",
    ],
    answer: "A) Cuando alguien sufre lesiones graves o muere a causa del hecho.",
  },
  {
    id: 30,
    category: "infracciones",
    question: "¿Cuándo un accidente puede terminar con el conductor en prisión?",
    options: [
      "A) Solo si se da a la fuga.",
      "B) Cuando se conduce con alcohol, en contramano o pasa semáforos en rojo.",
      "C) Si da positivo al test de drogas únicamente.",
      "D) Si choca un vehículo oficial.",
    ],
    answer:
      "B) Cuando se conduce con alcohol, en contramano o pasa semáforos en rojo.",
  },
  {
    id: 31,
    category: "consejos",
    question: "¿Qué hacer cuando hay lluvia en la ruta?",
    options: [
      "A) Bajar la velocidad, moverse con suavidad y aumentar la distancia de seguridad.",
      "B) Encender las luces altas.",
      "C) Acelerar para salir rápido de la zona mojada.",
      "D) Usar solo balizas.",
    ],
    answer:
      "A) Bajar la velocidad, moverse con suavidad y aumentar la distancia de seguridad.",
  },
  {
    id: 32,
    category: "consejos",
    question: "¿Cómo se debe manejar con niebla?",
    options: [
      "A) Usar luz baja y antiniebla, nunca luz alta.",
      "B) Acelerar para atravesar la zona más rápido.",
      "C) Usar luces intermitentes delanteras.",
      "D) Encender luces altas para ver mejor.",
    ],
    answer: "A) Usar luz baja y antiniebla, nunca luz alta.",
  },
  {
    id: 33,
    category: "consejos",
    question: "¿Qué debo hacer antes de iniciar un viaje en auto?",
    options: [
      "A) Encender el auto y salir rápido.",
      "B) Revisar frenos, luces, cinturones y llevar los documentos obligatorios.",
      "C) Poner música fuerte para concentrarse.",
      "D) Revisar solo el combustible.",
    ],
    answer:
      "B) Revisar frenos, luces, cinturones y llevar los documentos obligatorios.",
  },
  {
    id: 34,
    category: "consejos",
    question: "¿Cuál es la distancia segura entre vehículos?",
    options: [
      "A) Medio metro.",
      "B) La distancia que permita frenar sin chocar, al menos tres segundos con respecto al auto de adelante.",
      "C) Solo un auto de distancia.",
      "D) La que el conductor considere suficiente.",
    ],
    answer:
      "B) La distancia que permita frenar sin chocar, al menos tres segundos con respecto al auto de adelante.",
  },
  {
    id: 35,
    category: "consejos",
    question: "¿Cuándo se debe usar el cinturón de seguridad?",
    options: [
      "A) Siempre, tanto en ciudad como en ruta, y en todos los asientos.",
      "B) Solo en viajes largos.",
      "C) Solo si el vehículo lo indica.",
      "D) Cuando el tránsito es intenso.",
    ],
    answer:
      "A) Siempre, tanto en ciudad como en ruta, y en todos los asientos.",
  },
  {
    id: 36,
    category: "consejos",
    question: "¿Cuándo se debe usar el casco en moto?",
    options: [
      "A) Solo en rutas o caminos largos.",
      "B) Siempre, incluso en trayectos cortos dentro de la ciudad.",
      "C) Solo cuando llueve.",
      "D) Solo cuando el acompañante lo exige.",
    ],
    answer:
      "B) Siempre, incluso en trayectos cortos dentro de la ciudad.",
  },
  {
    id: 37,
    category: "consejos",
    question: "¿Qué hacer si un peatón está cruzando?",
    options: [
      "A) Acelerar para pasar antes.",
      "B) Frenar y dejarlo cruzar, respetando su prioridad.",
      "C) Tocar bocina para advertirle.",
      "D) Cambiar de carril.",
    ],
    answer: "B) Frenar y dejarlo cruzar, respetando su prioridad.",
  },
  {
    id: 38,
    category: "consejos",
    question: "¿En qué momento se debe usar el celular al conducir?",
    options: [
      "A) Cuando el vehículo está detenido en un semáforo.",
      "B) Si se usa en altavoz.",
      "C) Nunca mientras se conduce; sólo con el vehículo detenido y apagado.",
      "D) Si es para responder un mensaje corto.",
    ],
    answer:
      "C) Nunca mientras se conduce; sólo con el vehículo detenido y apagado.",
  },
  {
    id: 39,
    category: "consejos",
    question: "¿Cuál es la manera correcta de transportar a un niño en el auto?",
    options: [
      "A) En un sistema de retención infantil (silla o butaca adecuada a su edad y peso).",
      "B) En el regazo del acompañante.",
      "C) Con el cinturón del adulto.",
      "D) Parado entre los asientos.",
    ],
    answer:
      "A) En un sistema de retención infantil (silla o butaca adecuada a su edad y peso).",
  },
  {
    id: 40,
    category: "consejos",
    question: "¿Qué hacer si un vehículo de emergencia se acerca con sirena?",
    options: [
      "A) Continuar normalmente.",
      "B) Facilitarle el paso, deteniéndose o abriéndose hacia un costado.",
      "C) Acelerar para no obstaculizarlo.",
      "D) Tocar bocina para avisar que lo viste.",
    ],
    answer:
      "B) Facilitarle el paso, deteniéndose o abriéndose hacia un costado.",
  },
  {
    id: 41,
    category: "consejos",
    question: "¿Qué hacer ante un control de tránsito?",
    options: [
      "A) Intentar esquivarlo.",
      "B) Detenerse, mostrar documentación y mantener respeto con los agentes.",
      "C) Discutir si no se está de acuerdo.",
      "D) Fingir que no se los vio.",
    ],
    answer:
      "B) Detenerse, mostrar documentación y mantener respeto con los agentes.",
  },
  {
    id: 42,
    category: "consejos",
    question: "¿Dónde debe circular una bicicleta?",
    options: [
      "A) Por el carril derecho, en el mismo sentido que los vehículos.",
      "B) Por la vereda.",
      "C) En contramano.",
      "D) Entre los autos.",
    ],
    answer:
      "A) Por el carril derecho, en el mismo sentido que los vehículos.",
  },
  {
    id: 43,
    category: "consejos",
    question: "¿Qué elementos de seguridad debe usar un motociclista?",
    options: [
      "A) Campera y guantes.",
      "B) Lentes de sol.",
      "C) Casco abrochado, ropa clara y calzado cerrado.",
      "D) Solo casco si hace frío.",
    ],
    answer: "C) Casco abrochado, ropa clara y calzado cerrado.",
  },
  {
    id: 44,
    category: "consejos",
    question: "¿En qué momento es más peligroso manejar una moto?",
    options: [
      "A) De día con sol.",
      "B) De noche o con lluvia, cuando baja la visibilidad.",
      "C) Cuando hay poco tránsito.",
      "D) Cuando la moto está liviana.",
    ],
    answer: "B) De noche o con lluvia, cuando baja la visibilidad.",
  },
  {
    id: 45,
    category: "consejos",
    question: "¿Se puede llevar más de un acompañante en moto?",
    options: [
      "A) Sí, si entran.",
      "B) No, solo un pasajero está permitido.",
      "C) Sí, si van despacio.",
      "D) Solo en trayectos cortos.",
    ],
    answer: "B) No, solo un pasajero está permitido.",
  },
  {
    id: 46,
    category: "preguntas",
    question: "¿Cuál es el principal factor de riesgo en el tránsito?",
    options: [
      "A) Las condiciones del clima.",
      "B) Las conductas humanas: distracciones, alcohol, exceso de velocidad, uso del celular.",
      "C) Las fallas mecánicas.",
      "D) La señalización deficiente.",
    ],
    answer:
      "B) Las conductas humanas: distracciones, alcohol, exceso de velocidad, uso del celular.",
  },
  {
    id: 47,
    category: "preguntas",
    question: "¿Cuál es una de las distracciones más frecuentes al manejar?",
    options: [
      "A) Mirar los espejos.",
      "B) Usar el celular.",
      "C) Escuchar música.",
      "D) Ver el GPS de reojo.",
    ],
    answer: "B) Usar el celular.",
  },
  {
    id: 48,
    category: "preguntas",
    question: "¿Por qué es peligroso el exceso de velocidad?",
    options: [
      "A) Porque reduce el tiempo de reacción y agrava las consecuencias de un choque.",
      "B) Porque gasta más combustible.",
      "C) Porque desgasta los neumáticos.",
      "D) Porque genera estrés.",
    ],
    answer:
      "A) Porque reduce el tiempo de reacción y agrava las consecuencias de un choque.",
  },
  {
    id: 49,
    category: "preguntas",
    question: "¿Qué efecto tiene el cansancio en la conducción?",
    options: [
      "A) Aumenta la concentración.",
      "B) No afecta si se conduce lento.",
      "C) Disminuye los reflejos y puede causar microsueños.",
      "D) Solo influye en viajes largos.",
    ],
    answer: "C) Disminuye los reflejos y puede causar microsueños.",
  },
  {
    id: 50,
    category: "preguntas",
    question: "¿Cuál es la mejor manera de evitar un siniestro?",
    options: [
      "A) Respetar las normas, manejar con atención y sin distracciones.",
      "B) Tocar bocina seguido.",
      "C) Evitar frenar.",
      "D) Seguir al auto de adelante.",
    ],
    answer:
      "A) Respetar las normas, manejar con atención y sin distracciones.",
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
