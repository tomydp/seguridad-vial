// prisma/seed.js
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const normalizeValue = (text) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

async function main() {
  // limpiar (solo dev)
  await prisma.roscoAnswer.deleteMany();
  await prisma.roscoQuestion.deleteMany();

  const q = [
    // ===== S =====
    { letter: "S", prompt: "Comienza con S: Documento obligatorio que te protege en caso de accidente", answers: ["Seguro"] },
    { letter: "S", prompt: "Comienza con S: Carteles que ordenan, advierten o informan en la vía", answers: ["Señales de tránsito"] },
    { letter: "S", prompt: "Comienza con S: Dispositivo luminoso que regula el paso con luces", answers: ["Semáforo"] },
    { letter: "S", prompt: "Comienza con S: Línea marcada en la calle para que crucen los peatones", answers: ["Senda peatonal"] },
    { letter: "S", prompt: "Contiene S: Choque entre dos vehículos", answers: ["Colisión"] },
    { letter: "S", prompt: "Comienza con S: El sector de la calzada destinado al cruce de ella por peatones y demás usuarios de la acera", answers: ["Senda peatonal"] },
    { letter: "S", prompt: "Contiene S: Persona que dirige o regula el tránsito", answers: ["Inspector"] },
    { letter: "S", prompt: "Contiene S: Persona que viaja sin conducir", answers: ["Pasajero"] },
    { letter: "S", prompt: "Contiene S: Elemento que protege la cabeza del motociclista", answers: ["Casco"] },

    // ===== E =====
    { letter: "E", prompt: "Comienza con E: Lugar donde está permitido dejar el vehículo", answers: ["Estacionamiento"] },
    { letter: "E", prompt: "Comienza con E: Acción prohibida en lugares con “E” tachada", answers: ["Estacionar"] },
    { letter: "E", prompt: "Comienza con E: Nos permiten tener visión hacia atrás y costados. Son obligatorios en motos y autos", answers: ["Espejos"] },
    { letter: "E", prompt: "Comienza con E: ¿Cómo se llama el ente que controla el tránsito en la ciudad?", answers: ["ERIC"] },
    { letter: "E", prompt: "Comienza con E: Prueba para obtener la licencia de conducir", answers: ["Examen"] },
    { letter: "E", prompt: "Contiene E: ¿Qué significa la señal que tiene una E atravesada con una franja roja?", answers: ["Prohibido estacionar"] },
    { letter: "E", prompt: "Contiene E: Vehículo de dos ruedas con motor de más de 50 cc que puede superar 50 km/h", answers: ["Motocicleta"] },
    { letter: "E", prompt: "Comienza con E: Lugar donde los peatones deben esperar para cruzar", answers: ["Esquina"] },
    { letter: "E", prompt: "Contiene E: Documento que autoriza a conducir", answers: ["Licencia"] },

    // ===== G =====
    { letter: "G", prompt: "Comienza con G: Transporte que remolca otros vehículos", answers: ["Grúa"] },
    { letter: "G", prompt: "Comienza con G: Luz intermitente del auto que indica intención de doblar", answers: ["Guiño", "Intermitente"] },
    { letter: "G", prompt: "Comienza con G: Maniobra prohibida en avenidas y calles", answers: ["Giro en U"] },
    { letter: "G", prompt: "Comienza con G: Medida de protección metálica en rutas", answers: ["Guardarrail", "Guardarraíl"] },
    { letter: "G", prompt: "Contiene G: El uso del casco o cinturón es…", answers: ["Obligatorio"] },
    { letter: "G", prompt: "Comienza con G: Lugar donde se guarda el vehículo", answers: ["Garaje"] },

    // ===== U =====
    { letter: "U", prompt: "Contiene U: Asiento especial donde viajan los niños", answers: ["Butaca", "Silla infantil"] },
    { letter: "U", prompt: "Contiene U: Señal amarilla con flecha indica que se aproxima una…", answers: ["Curva"] },
    { letter: "U", prompt: "Contiene U: Vehículo de emergencias de salud con prioridad", answers: ["Ambulancia"] },
    { letter: "U", prompt: "Contiene U: Sanción recibida por circular en infracción", answers: ["Multa"] },
    { letter: "U", prompt: "Contiene U: Calle con un solo sentido", answers: ["Única mano", "Mano única"] },
    { letter: "U", prompt: "Contiene U: Vehículo automotor para transporte de pasajeros de capacidad mayor de ocho personas y el conductor", answers: ["Autobús", "Colectivo"] },
    { letter: "U", prompt: "Contiene U: Persona que maneja un vehículo", answers: ["Conductor"] },

    // ===== R =====
    { letter: "R", prompt: "Comienza con R: Intersección circular para ordenar tránsito", answers: ["Rotonda"] },
    { letter: "R", prompt: "Contiene R: Elevación en la calle que obliga a disminuir la velocidad", answers: ["Loma de burro", "Reductor"] },
    { letter: "R", prompt: "Comienza con R: Color del semáforo que obliga a detenerse", answers: ["Rojo"] },
    { letter: "R", prompt: "Contiene R: Señal que obliga a detener marcha", answers: ["Pare", "Stop"] },
    { letter: "R", prompt: "Comienza con R: Los escapes modificados ocasionan", answers: ["Ruidos molestos"] },
    { letter: "R", prompt: "Comienza con R: Manejar sin descanso o alcoholizado aumenta el…", answers: ["Riesgo"] },
    { letter: "R", prompt: "Contiene R: Dispositivo que genera distracción y que está prohibido usar mientras manejamos", answers: ["Celular", "Teléfono"] },
    { letter: "R", prompt: "Comienza con R: Es una marcha, sirve para ir hacia atrás", answers: ["Reversa", "Marcha atrás"] },
    { letter: "R", prompt: "Comienza con R: Parte del auto que ayuda a frenar y agarrarse al suelo", answers: ["Rueda", "Neumático"] },
    { letter: "R", prompt: "Contiene R: Lugar donde se arreglan los autos", answers: ["Taller"] },

    // ===== I =====
    { letter: "I", prompt: "Comienza con I: Acción de no respetar normas", answers: ["Infracción"] },
    { letter: "I", prompt: "Comienza con I: Si cruzo el semáforo en rojo estoy cometiendo una", answers: ["Infracción"] },
    { letter: "I", prompt: "Contiene I: Luces intermitentes para indicar la detención del vehículo", answers: ["Balizas", "Baliza"] },
    { letter: "I", prompt: "Comienza con I: Señales de tránsito que indican servicios, como estaciones de servicio", answers: ["Informativas"] },
    { letter: "I", prompt: "Contiene I: Vía por donde sólo circulan bicicletas", answers: ["Ciclovía"] },
    { letter: "I", prompt: "Comienza con I: Cómo se llama la luz amarilla que se prende y apaga en un semáforo e indica avanzar con precaución", answers: ["Intermitente"] },
    { letter: "I", prompt: "Comienza con I: Persona que controla tránsito y conductores", answers: ["Inspector"] },
    { letter: "I", prompt: "Contiene I: Es muy necesario en caso de emergencias o realizar primeros auxilios", answers: ["Botiquín"] },
    { letter: "I", prompt: "Contiene I: Quienes tienen la autoridad para retener mi vehículo por infracciones", answers: ["Policía", "Inspectores"] },
    { letter: "I", prompt: "Contiene I: ¿En qué parte del auto deben ir los niños o la butaca?", answers: ["Asiento trasero", "Atrás"] },
    { letter: "I", prompt: "Contiene L: Conjunto de normas que regulan cómo circular", answers: ["Ley de tránsito"] },
    { letter: "I", prompt: "Contiene I: Espacio donde convergen calles o rutas", answers: ["Intersección", "Cruce"] },

    // ===== D =====
    { letter: "D", prompt: "Comienza con D: Líneas pintadas en rutas que indican que no se puede adelantar", answers: ["Doble línea", "Doble línea amarilla"] },
    { letter: "D", prompt: "Comienza con D: ¿Qué significa la luz roja del semáforo?", answers: ["Detenerse"] },
    { letter: "D", prompt: "Contiene D: Documento que acredita titularidad del auto", answers: ["Tarjeta verde", "Cédula verde"] },
    { letter: "D", prompt: "Contiene D: Desnivel en la calzada para reducir la velocidad", answers: ["Badén"] },
    { letter: "D", prompt: "Comienza con D: Documento personal del conductor obligatorio para conducir", answers: ["Licencia de conducir"] },
    { letter: "D", prompt: "Comienza con D: Persona que maneja un vehículo", answers: ["Conductor"] },
    { letter: "D", prompt: "Contiene D: Señal que indica que se debe dar prioridad a otros vehículos", answers: ["Ceda el paso"] },
    { letter: "D", prompt: "Contiene D: Evento inesperado que involucra vehículos o peatones", answers: ["Accidente", "Siniestro"] },
    { letter: "D", prompt: "Comienza con D: Calle con tránsito en ambos sentidos", answers: ["Doble mano"] },
    { letter: "D", prompt: "Comienza con D: Cómo es la línea pintada en la ruta que me permite adelantar o pasar a otro vehículo", answers: ["Discontinua", "De trazos"] },

    // ===== A =====
    { letter: "A", prompt: "Comienza con A: Vehículo con cuatro ruedas", answers: ["Auto", "Automóvil"] },
    { letter: "A", prompt: "Contiene A: Señal que obliga a detener marcha", answers: ["Pare", "Stop"] },
    { letter: "A", prompt: "Contiene A: Elemento de protección en motos", answers: ["Casco"] },
    { letter: "A", prompt: "Comienza con A: Elemento de seguridad del auto que reduce el riesgo en un choque", answers: ["Airbag"] },
    { letter: "A", prompt: "Comienza con A: Choque entre dos vehículos", answers: ["Accidente", "Colisión"] },
    { letter: "A", prompt: "Comienza con A: Color de la luz del semáforo que significa Atención o Precaución", answers: ["Amarillo"] },
    { letter: "A", prompt: "Contiene A: Elemento obligatorio que debo llevar en el auto contra incendios", answers: ["Matafuego", "Extintor"] },
    { letter: "A", prompt: "Comienza con A: Control que se realiza para comprobar si el conductor bebió", answers: ["Alcoholemia"] },
    { letter: "A", prompt: "Comienza con A: Sustancia prohibida al manejar", answers: ["Alcohol"] },
    { letter: "A", prompt: "Comienza con A: ¿Qué significa la luz verde del semáforo?", answers: ["Avanzar"] },
    { letter: "A", prompt: "Contiene A: Persona que circula a pie", answers: ["Peatón"] },
    { letter: "A", prompt: "Contiene A: ¿Qué significa la señal roja y línea blanca horizontal que indica que no podés circular en esa dirección?", answers: ["Contramano", "Prohibido el paso"] },
    { letter: "A", prompt: "Comienza/Contiene A: ¿Qué significa la luz amarilla del semáforo?", answers: ["Atención", "Precaución"] },

    // ===== V =====
    { letter: "V", prompt: "Comienza con V: Mientras conduzco las manos siempre deben estar agarrando el…", answers: ["Volante"] },
    { letter: "V", prompt: "Comienza con V: Color de la luz del semáforo que permite avanzar", answers: ["Verde"] },
    { letter: "V", prompt: "Comienza con V: Estado de la licencia cuando ya no es válida", answers: ["Vencida"] },
    { letter: "V", prompt: "Comienza con V: Límite máximo de velocidad permitido", answers: ["Velocidad máxima"] },
    { letter: "V", prompt: "Contiene V: ¿Qué significa la luz verde del semáforo?", answers: ["Avanzar"] },
    { letter: "V", prompt: "Contiene V: Vía por donde sólo circulan bicicletas", answers: ["Ciclovía"] },

    // ===== L =====
    { letter: "L", prompt: "Comienza con L: Tipo de luces obligatorias en ruta", answers: ["Luces bajas"] },
    { letter: "L", prompt: "Comienza con L: Lo que se enciende en un auto al frenar", answers: ["Luz de freno"] },
    { letter: "L", prompt: "Contiene L: Calle donde solo circulan peatones", answers: ["Peatonal"] },
    { letter: "L", prompt: "Comienza con L: Documento obligatorio para manejar", answers: ["Licencia de conducir"] },
    { letter: "L", prompt: "Comienza con L: Tipo de luces obligatorias en ruta", answers: ["Luces bajas"] },
    { letter: "L", prompt: "Contiene L: Dispositivo que genera distracción y que está prohibido usar mientras manejamos", answers: ["Celular", "Teléfono"] },
    { letter: "L", prompt: "Contiene L: Vehículo de dos ruedas propulsado por esfuerzo humano (puede ser múltiple hasta cuatro ruedas alineadas)", answers: ["Bicicleta"] },

    // (del documento, aunque empieza con I, lo ubico como I arriba)
    { letter: "I", prompt: "Comienza con I: Parte del vehículo que ilumina el camino", answers: ["Iluminación", "Luces"] },
  ];

  const seenPrompts = new Set();
  const cleanedQuestions = q.reduce((acc, item) => {
    const promptKey = `${item.letter.toUpperCase()}::${normalizeValue(item.prompt)}`;
    if (seenPrompts.has(promptKey)) {
      return acc;
    }
    seenPrompts.add(promptKey);

    const uniqueAnswers = Array.from(
      new Map(
        item.answers
          .map((answer) => answer.trim())
          .filter((answer) => answer.length > 0)
          .map((answer) => [normalizeValue(answer), answer]),
      ).values(),
    );

    if (uniqueAnswers.length === 0) {
      return acc;
    }

    acc.push({
      ...item,
      answers: uniqueAnswers,
    });
    return acc;
  }, []);

  // inserción
  for (const item of cleanedQuestions) {
    const question = await prisma.roscoQuestion.create({
      data: { letter: item.letter, prompt: item.prompt },
    });

    const answersData = item.answers.map((t, idx) => ({
      questionId: question.id,
      text: t,
      preferred: idx === 0, // marcá la primera como “principal”
    }));

    await prisma.roscoAnswer.createMany({ data: answersData, skipDuplicates: true });
  }

  console.log(`✅ Insertadas ${cleanedQuestions.length} preguntas y sus respuestas`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => prisma.$disconnect());
