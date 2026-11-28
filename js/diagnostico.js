const casosPC = [
    {
        pregunta: "La pantalla está negra, pero la computadora parece estar encendida. ¿Qué revisas primero?",
        opciones: [
            "La conexión y alimentación del monitor",
            "Cambiar el procesador",
            "Borrar los archivos"
        ],
        correcta: 0,
        explicacion: "¡Correcto! Primero comprueba que el monitor esté conectado y encendido."
    },
    {
        pregunta: "La computadora está muy lenta cuando abres muchos programas. ¿Qué puedes hacer?",
        opciones: [
            "Golpear el teclado",
            "Cerrar los programas que no estás utilizando",
            "Desconectar la memoria RAM"
        ],
        correcta: 1,
        explicacion: "¡Muy bien! Cerrar programas innecesarios puede liberar recursos."
    },
    {
        pregunta: "Intentas guardar un documento, pero aparece un aviso de espacio insuficiente. ¿Qué haces?",
        opciones: [
            "Eliminar el sistema operativo",
            "Desconectar el monitor",
            "Revisar y liberar espacio de almacenamiento"
        ],
        correcta: 2,
        explicacion: "¡Exacto! Debes revisar el almacenamiento y liberar espacio de forma segura."
    },
    {
        pregunta: "No escuchas ningún sonido de la computadora. ¿Qué compruebas?",
        opciones: [
            "El volumen y el dispositivo de salida de audio",
            "La impresora",
            "La placa madre inmediatamente"
        ],
        correcta: 0,
        explicacion: "¡Correcto! Revisa el volumen, la salida seleccionada y la conexión de los parlantes."
    },
    {
        pregunta: "El teclado no responde. ¿Cuál es una primera comprobación?",
        opciones: [
            "Cambiar el disco duro",
            "Revisar su conexión o sus baterías",
            "Apagar el monitor"
        ],
        correcta: 1,
        explicacion: "¡Muy bien! Comprueba la conexión USB o las baterías si es inalámbrico."
    }
];

let casoActual = 0;
let puntosDiagnostico = 0;
let respondido = false;
let opcionesMezcladas = [];

function mezclarOpcionesDiagnostico(caso) {
    const opciones = caso.opciones.map((texto, indice) => ({
        texto: texto,
        esCorrecta: indice === caso.correcta
    }));

    for (let i = opciones.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [opciones[i], opciones[j]] =
        [opciones[j], opciones[i]];
    }

    return opciones;
}

function iniciarDiagnostico() {
    casoActual = 0;
    puntosDiagnostico = 0;
    respondido = false;

    mostrarCaso();
}

function mostrarCaso() {
    const zona = document.getElementById("zona-juego");

    if (casoActual >= casosPC.length) {
        mostrarResultado();
        return;
    }

    const caso = casosPC[casoActual];

    opcionesMezcladas = mezclarOpcionesDiagnostico(caso);

    zona.innerHTML = `
        <div class="diagnostico-juego">

            <span class="mini-etiqueta">DESAFÍO 03</span>

            <h2>🔎 Detective tecnológico</h2>

            <p class="subtitulo-diagnostico">
                Analiza cada situación y encuentra la solución.
            </p>

            <div class="diagnostico-marcador">
                <div>CASO <strong>${casoActual + 1} / ${casosPC.length}</strong></div>
                <div>PUNTOS <strong>${puntosDiagnostico}</strong></div>
            </div>

            <div class="caso-tarjeta">
                <div class="icono-detective">💻</div>

                <span class="etiqueta-caso">CASO POR RESOLVER</span>

                <h3>${caso.pregunta}</h3>

                <div class="opciones-diagnostico">
                    ${opcionesMezcladas.map((opcion, indice) => `
                        <button class="opcion-diagnostico"
                            onclick="responderDiagnostico(${indice})">
                            <span>${String.fromCharCode(65 + indice)}</span>
                            ${opcion.texto}
                        </button>
                    `).join("")}
                </div>

                <div id="respuestaDiagnostico">
                    Selecciona la respuesta que consideres correcta.
                </div>

                <button id="siguienteCaso" onclick="avanzarCaso()" disabled>
                    Siguiente caso →
                </button>
            </div>

            <button class="reiniciar-memoria"
                onclick="iniciarDiagnostico()">
                ↻ Reiniciar juego
            </button>

        </div>
    `;
}

function responderDiagnostico(indice) {
    if (respondido) return;

    respondido = true;

    const caso = casosPC[casoActual];
    const botones = document.querySelectorAll(".opcion-diagnostico");
    const mensaje = document.getElementById("respuestaDiagnostico");

    if (opcionesMezcladas[indice].esCorrecta) {
        puntosDiagnostico++;
        botones[indice].classList.add("respuesta-correcta");
        mensaje.textContent = "🎉 ¡Correcto! " + caso.explicacion;
    } else {
        botones[indice].classList.add("respuesta-incorrecta");

        const indiceCorrecto = opcionesMezcladas.findIndex(
            opcion => opcion.esCorrecta
        );

        botones[indiceCorrecto].classList.add("respuesta-correcta");
        mensaje.textContent = "¡Buen intento! " + caso.explicacion;
    }

    botones.forEach(boton => boton.disabled = true);

    document.getElementById("siguienteCaso").disabled = false;

    document.querySelector(".diagnostico-marcador div:nth-child(2) strong")
        .textContent = puntosDiagnostico;
}

function avanzarCaso() {
    casoActual++;
    respondido = false;
    mostrarCaso();
}

function mostrarResultado() {
    const zona = document.getElementById("zona-juego");

    let mensajeFinal = "";

    if (puntosDiagnostico === 5) {
        mensajeFinal = "¡Perfecto! Eres un excelente detective tecnológico.";
    } else if (puntosDiagnostico >= 3) {
        mensajeFinal = "¡Muy bien! Tienes buenos conocimientos tecnológicos.";
    } else {
        mensajeFinal = "¡Sigue practicando! Cada caso te ayuda a aprender.";
    }

    zona.innerHTML = `
        <div class="diagnostico-juego resultado-diagnostico">
            <div class="icono-detective">🏆</div>
            <h2>¡Desafío completado!</h2>
            <p class="subtitulo-diagnostico">${mensajeFinal}</p>

            <div class="puntuacion-final">
                ${puntosDiagnostico} / 5
            </div>

            <p>Casos resueltos correctamente</p>

            <button class="boton-diagnostico"
                onclick="iniciarDiagnostico()">
                ↻ Volver a jugar
            </button>
        </div>
    `;
}

console.log("El juego detective se cargó");