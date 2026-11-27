const preguntasReto = [
    {
        icono: "🖥️",
        pregunta: "¿A qué categoría pertenece el monitor?",
        respuesta: "salida",
        explicacion: "El monitor muestra imágenes y resultados de la computadora."
    },
    {
        icono: "⌨️",
        pregunta: "¿A qué categoría pertenece el teclado?",
        respuesta: "entrada",
        explicacion: "El teclado permite introducir letras, números e instrucciones."
    },
    {
        icono: "🖱️",
        pregunta: "¿A qué categoría pertenece el mouse?",
        respuesta: "entrada",
        explicacion: "El mouse envía movimientos y selecciones a la computadora."
    },
    {
        icono: "🖨️",
        pregunta: "¿A qué categoría pertenece la impresora?",
        respuesta: "salida",
        explicacion: "La impresora entrega documentos e imágenes en papel."
    },
    {
        icono: "📱",
        pregunta: "¿A qué categoría pertenece una pantalla táctil?",
        respuesta: "ambos",
        explicacion: "La pantalla táctil muestra información y también recibe instrucciones mediante el tacto."
    }
];

let preguntaActual = 0;
let puntos = 0;
let respondida = false;

function mostrarPregunta() {
    const pregunta = preguntasReto[preguntaActual];

    document.getElementById("numero-pregunta").textContent =
        `Pregunta ${preguntaActual + 1} de ${preguntasReto.length}`;

    document.getElementById("puntos-reto").textContent =
        `⭐ ${puntos} puntos`;

    document.getElementById("avance-reto").style.width =
        `${((preguntaActual + 1) / preguntasReto.length) * 100}%`;

    document.getElementById("icono-pregunta").textContent = pregunta.icono;
    document.getElementById("pregunta-reto").textContent = pregunta.pregunta;
    document.getElementById("resultado-reto").textContent = "";

    document.querySelector(".opciones-reto").hidden = false;
    document.getElementById("siguiente-reto").hidden = true;
    document.getElementById("final-reto").hidden = true;

    respondida = false;
}

function responderReto(opcion) {
    if (respondida) return;

    respondida = true;

    const pregunta = preguntasReto[preguntaActual];
    const resultado = document.getElementById("resultado-reto");

    if (opcion === pregunta.respuesta) {
        puntos++;
        resultado.textContent = "¡Correcto! ⭐ " + pregunta.explicacion;
    } else {
        resultado.textContent = "¡Casi! La respuesta correcta es " +
            pregunta.respuesta + ". " + pregunta.explicacion;
    }

    document.getElementById("puntos-reto").textContent =
        `⭐ ${puntos} puntos`;

    document.querySelector(".opciones-reto").hidden = true;

    if (preguntaActual < preguntasReto.length - 1) {
        document.getElementById("siguiente-reto").hidden = false;
    } else {
        document.getElementById("final-reto").hidden = false;
        document.getElementById("mensaje-final").textContent =
            `Obtuviste ${puntos} de ${preguntasReto.length} puntos. ¡Buen trabajo!`;
    }
}

function siguientePregunta() {
    preguntaActual++;
    mostrarPregunta();
}

function reiniciarReto() {
    preguntaActual = 0;
    puntos = 0;
    mostrarPregunta();
}

mostrarPregunta();