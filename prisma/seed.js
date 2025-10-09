// prisma/seed.js
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Limpia preguntas previas (solo dev)
  await prisma.roscoQuestion.deleteMany();

  const q = [
    // ===== S =====
    { letter: "S", prompt: "Comienza con S: Documento obligatorio que te protege en caso de accidente", answer: "Seguro" },
    { letter: "S", prompt: "Comienza con S: Carteles que ordenan, advierten o informan en la vía", answer: "Señales de tránsito" },
    { letter: "S", prompt: "Comienza con S: Dispositivo luminoso que regula el paso con luces", answer: "Semáforo" },
    { letter: "S", prompt: "Comienza con S: Línea marcada en la calle para que crucen los peatones", answer: "Senda peatonal" },
    { letter: "S", prompt: "Comienza con S: Espacio delimitado para subir o bajar pasajeros", answer: "Sector reservado" },
    { letter: "S", prompt: "Comienza con S: Conjunto de normas que regulan cómo circular", answer: "Seguridad vial" },

    // ===== E =====
    { letter: "E", prompt: "Comienza con E: Lugar donde está permitido dejar el vehículo", answer: "Estacionamiento" },
    { letter: "E", prompt: "Comienza con E: Acción prohibida en lugares con “E” tachada", answer: "Estacionar" },
    { letter: "E", prompt: "Comienza con E: Nos permiten tener visión hacia atrás y costados. Son obligatorios en motos y autos.", answer: "Espejos" },
    { letter: "E", prompt: "Comienza con E: ¿Cómo se llama el ente que controla el tránsito en la ciudad?", answer: "ERIC" },
    { letter: "E", prompt: "Comienza con E: Prueba para obtener la licencia de conducir", answer: "Examen" },
    { letter: "E", prompt: "Contiene E: Acción de bajar la velocidad", answer: "Frenar" },
    { letter: "E", prompt: "Contiene E: Las señales amarillas con forma de rombo son señales…", answer: "Preventivas" },
    { letter: "E", prompt: "Contiene E: ¿Qué significa la señal que tiene una E tachada?", answer: "Prohibido estacionar" },

    // ===== G =====
    { letter: "G", prompt: "Comienza con G: Transporte que remolca otros vehículos", answer: "Grúa" },
    { letter: "G", prompt: "Comienza con G: Luz intermitente del auto que indica intención de doblar", answer: "Guiño" },
    { letter: "G", prompt: "Comienza con G: Maniobra prohibida en avenidas y calles", answer: "Giro en U" },
    { letter: "G", prompt: "Comienza con G: Medida de protección metálica en rutas", answer: "Guardarraíl" },
    { letter: "G", prompt: "Contiene G: El uso del casco o cinturón es…", answer: "Obligatorio" },

    // ===== U =====
    { letter: "U", prompt: "Contiene U: Asiento especial donde viajan los niños", answer: "Butaca" },
    { letter: "U", prompt: "Contiene U: Señal amarilla con flecha indica que se aproxima una…", answer: "Curva" },
    { letter: "U", prompt: "Contiene U: Espacio donde convergen calles o rutas", answer: "Cruce" },
    { letter: "U", prompt: "Contiene U: Vehículo de emergencias de salud con prioridad", answer: "Ambulancia" },
    { letter: "U", prompt: "Contiene U: Sanción recibida por circular en infracción", answer: "Multa" },
    { letter: "U", prompt: "Contiene U: Calle con un solo sentido", answer: "Única mano" },

    // ===== R =====
    { letter: "R", prompt: "Comienza con R: Intersección circular para ordenar tránsito", answer: "Rotonda" },
    { letter: "R", prompt: "Contiene R: Elevación en la calle que obliga a disminuir la velocidad", answer: "Loma de burro" },
    { letter: "R", prompt: "Comienza con R: Color del semáforo que obliga a detenerse", answer: "Rojo" },
    { letter: "R", prompt: "Contiene R: Señal que obliga a detener marcha", answer: "Pare" },
    { letter: "R", prompt: "Comienza con R: Los escapes modificados ocasionan", answer: "Ruidos molestos" },
    { letter: "R", prompt: "Comienza con R: Manejar sin descanso o alcoholizado aumenta el…", answer: "Riesgo de accidente" },
    { letter: "R", prompt: "Contiene R: Dispositivo que genera distracción y que está prohibido usar mientras manejamos", answer: "Celular" },

    // ===== I =====
    { letter: "I", prompt: "Comienza con I: Acción de no respetar normas", answer: "Infracción" },
    { letter: "I", prompt: "Comienza con I: Si cruzo el semáforo en rojo estoy cometiendo una", answer: "Infracción" },
    { letter: "I", prompt: "Contiene I: Luces intermitentes para indicar la detención del vehículo", answer: "Balizas" },
    { letter: "I", prompt: "Comienza con I: Señales de tránsito que indican servicios, como estaciones de servicio", answer: "Informativas" },
    { letter: "I", prompt: "Contiene I: Vía por donde solo circulan bicicletas", answer: "Ciclovía" },
    { letter: "I", prompt: "Comienza con I: Cómo es la luz amarilla que se prende y apaga en un semáforo e indica avanzar con precaución", answer: "Intermitente" },
    { letter: "I", prompt: "Comienza con I: Persona que controla tránsito y conductores", answer: "Inspector" },
    { letter: "I", prompt: "Contiene I: Es muy necesario en caso de emergencias o realizar primeros auxilios", answer: "Botiquín" },
    { letter: "I", prompt: "Contiene I: Quienes tienen la autoridad para retener mi vehículo por infracciones", answer: "Policía / Inspectores" },
    { letter: "I", prompt: "Contiene I: ¿En qué parte del auto deben ir los niños o la butaca?", answer: "Asiento trasero" },

    // ===== D =====
    { letter: "D", prompt: "Comienza con D: Líneas pintadas en rutas que indican que no se puede adelantar", answer: "Doble línea amarilla" },
    { letter: "D", prompt: "Comienza con D: ¿Qué significa la luz roja del semáforo?", answer: "Detenerse" },
    { letter: "D", prompt: "Contiene D: Documento que acredita titularidad del auto", answer: "Cédula verde" },
    { letter: "D", prompt: "Contiene D: Desnivel en la calzada para reducir la velocidad", answer: "Badén" },
    { letter: "D", prompt: "Comienza con D: Documento personal del conductor obligatorio para conducir", answer: "DNI" },
    { letter: "D", prompt: "Contiene D: Choque entre dos vehículos", answer: "Accidente" },
    { letter: "D", prompt: "Comienza con D: Persona que maneja un vehículo", answer: "Conductor" },
    { letter: "D", prompt: "Contiene D: Señal que indica que se debe dar prioridad a otros vehículos", answer: "Ceda el paso" },
    { letter: "D", prompt: "Contiene D: Evento inesperado que involucra vehículos o peatones", answer: "Accidente" },
    { letter: "D", prompt: "Comienza con D: Calle con tránsito en ambos sentidos", answer: "Doble mano" },
    { letter: "D", prompt: "Comienza con D: Cómo es la línea pintada en la ruta que me permite adelantar o pasar a otro vehículo", answer: "Discontinua" },

    // ===== A =====
    { letter: "A", prompt: "Comienza con A: Vehículo con cuatro ruedas", answer: "Auto" },
    { letter: "A", prompt: "Contiene A: Señal que obliga a detener marcha", answer: "Pare" },
    { letter: "A", prompt: "Contiene A: Elemento de protección en motos", answer: "Casco" },
    { letter: "A", prompt: "Comienza con A: Elemento de seguridad del auto que reduce el riesgo en un choque", answer: "Airbag" },
    { letter: "A", prompt: "Comienza con A: Choque entre dos vehículos", answer: "Accidente" },
    { letter: "A", prompt: "Comienza con A: Color de la luz del semáforo que significa Atención o Precaución", answer: "Amarillo" },
    { letter: "A", prompt: "Contiene A: Elemento obligatorio que debo llevar en el auto contra incendios", answer: "Matafuego" },
    { letter: "A", prompt: "Comienza con A: Control que se realiza para comprobar si el conductor bebió", answer: "Alcoholemia" },
    { letter: "A", prompt: "Comienza con A: Sustancia prohibida al manejar", answer: "Alcohol" },
    { letter: "A", prompt: "Comienza con A: ¿Qué significa la luz verde del semáforo?", answer: "Avanzar" },
    { letter: "A", prompt: "Contiene A: Persona que circula a pie", answer: "Peatón" },
    { letter: "A", prompt: "Contiene A: ¿Qué significa la señal roja y línea blanca horizontal que indica que no podés circular en esa dirección?", answer: "Contramano" },
    { letter: "A", prompt: "Comienza/Contiene A: ¿Qué significa la luz amarilla del semáforo?", answer: "Atención / Precaución" },

    // ===== V =====
    { letter: "V", prompt: "Comienza con V: Mientras conduzco las manos siempre deben estar agarrando el…", answer: "Volante" },
    { letter: "V", prompt: "Comienza con V: Color de la luz del semáforo que permite avanzar", answer: "Verde" },
    { letter: "V", prompt: "Comienza con V: Estado de la licencia cuando ya no es válida", answer: "Vencida" },
    { letter: "V", prompt: "Comienza con V: Límite máximo de circulación permitido como por ejemplo", answer: "Velocidad máxima" },
    { letter: "V", prompt: "Contiene V: ¿Qué significa la luz verde del semáforo?", answer: "Avanzar" },
    { letter: "V", prompt: "Contiene V: Camino por donde sólo circulan bicicletas", answer: "Ciclovía" },

    // ===== L =====
    { letter: "L", prompt: "Comienza con L: Tipo de luces obligatorias en ruta", answer: "Luces bajas" },
    { letter: "L", prompt: "Comienza con L: Lo que se enciende en un auto al frenar", answer: "Luz de freno" },
    { letter: "L", prompt: "Contiene L: Calle donde solo circulan peatones", answer: "Peatonal" },
    { letter: "L", prompt: "L: ¿Qué debo hacer en caso de presenciar una emergencia o accidente?", answer: "Llamar al 911" },
    { letter: "L", prompt: "Comienza con L: Documento obligatorio para manejar", answer: "Licencia de conducir" },
    { letter: "L", prompt: "Contiene L: Dispositivo que genera distracción y está prohibido usar mientras manejamos", answer: "Celular" },
  ];

  await prisma.roscoQuestion.createMany({ data: q });
  console.log(`✅ Insertadas ${q.length} preguntas de Rosco`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
