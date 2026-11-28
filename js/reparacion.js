const casosReparacion = [
    {
        cliente: "Cliente 1",
        problema: "Mi computadora no enciende.",
        pista: "El equipo no muestra señales de encendido.",
        inspecciones: [
            { texto: "Cable de alimentación desconectado", correcta: true },
            { texto: "Memoria RAM", correcta: false },
            { texto: "Monitor", correcta: false }
        ],
        reparaciones: [
            { texto: "Verificar la conexión del cable de alimentación", correcta: true, costo: 0 },
            { texto: "Reemplazar el procesador", correcta: false, costo: 40 },
            { texto: "Cambiar el teclado", correcta: false, costo: 20 }
        ],
        explicacion: "La primera revisión era comprobar la conexión del cable de alimentación."
    },
    {
        cliente: "Cliente 2",
        problema: "La computadora enciende, pero no muestra imagen.",
        pista: "El equipo parece funcionar, pero el monitor permanece sin imagen.",
        inspecciones: [
            { texto: "Conexión del monitor", correcta: true },
            { texto: "Unidad SSD", correcta: false },
            { texto: "Teclado", correcta: false }
        ],
        reparaciones: [
            { texto: "Comprobar la conexión y alimentación del monitor", correcta: true, costo: 0 },
            { texto: "Cambiar la unidad SSD", correcta: false, costo: 35 },
            { texto: "Reemplazar los parlantes", correcta: false, costo: 20 }
        ],
        explicacion: "Primero había que comprobar la conexión y alimentación del monitor."
    },
    {
        cliente: "Cliente 3",
        problema: "Mi computadora está muy lenta.",
        pista: "El equipo tarda mucho en responder cuando se abren varios programas.",
        inspecciones: [
            { texto: "Programas abiertos y uso de memoria", correcta: true },
            { texto: "Cable HDMI", correcta: false },
            { texto: "Parlantes", correcta: false }
        ],
        reparaciones: [
            { texto: "Cerrar programas innecesarios y revisar los recursos", correcta: true, costo: 0 },
            { texto: "Cambiar el monitor", correcta: false, costo: 30 },
            { texto: "Reemplazar el mouse", correcta: false, costo: 15 }
        ],
        explicacion: "Era necesario revisar los programas abiertos y el uso de recursos."
    }
];

let casoReparacionActual = 0;
let presupuestoReparacion = 100;
let puntosReparacion = 0;
let tiempoReparacion = 90;
let temporizadorReparacion = null;
let faseReparacion = "inspeccion";
let juegoReparacionTerminado = false;

function iniciarReparacion() {
    clearInterval(temporizadorReparacion);

    casoReparacionActual = 0;
    presupuestoReparacion = 100;
    puntosReparacion = 0;
    tiempoReparacion = 90;
    faseReparacion = "inspeccion";
    juegoReparacionTerminado = false;

    mostrarCasoReparacion();

    temporizadorReparacion = setInterval(() => {
        tiempoReparacion--;

        const reloj = document.getElementById("relojReparacion");

        if (reloj) {
            reloj.textContent = tiempoReparacion + " s";
        }

        if (tiempoReparacion <= 0) {
            finalizarReparacion();
        }
    }, 1000);
}

function mostrarCasoReparacion() {
    const zona = document.getElementById("zona-juego");

    if (casoReparacionActual >= casosReparacion.length) {
        finalizarReparacion();
        return;
    }

    const caso = casosReparacion[casoReparacionActual];

    faseReparacion = "inspeccion";

    zona.innerHTML = `
        <div class="diagnostico-juego reparacion-juego">

            <span class="mini-etiqueta">DESAFÍO 04</span>

            <h2>🛠️ Taller de Reparación Express</h2>

            <p class="subtitulo-diagnostico">
                Investiga las fallas y ayuda a tus clientes.
            </p>

            <div class="diagnostico-marcador">
                <div>TIEMPO <strong id="relojReparacion">90 s</strong></div>
                <div>PRESUPUESTO <strong id="dineroReparacion">$100</strong></div>
            </div>

            <div class="caso-tarjeta">
                <div class="icono-detective">👩‍🔧</div>

                <span class="etiqueta-caso">${caso.cliente}</span>

                <h3>${caso.problema}</h3>

                <p>${caso.pista}</p>

                <h3>🔍 Paso 1: Inspecciona el equipo</h3>

                <p>Selecciona qué elemento revisarías primero.</p>

                <div class="opciones-diagnostico">
                    ${caso.inspecciones.map((opcion, indice) => `
                        <button class="opcion-diagnostico"
                            onclick="inspeccionarReparacion(${indice})">
                            ${opcion.texto}
                        </button>
                    `).join("")}
                </div>

                <div id="mensajeReparacion">
                    ¡Usa tu lupa o herramienta de diagnóstico simulada!
                </div>

                <div id="zonaReparacion"></div>
            </div>

            <button class="reiniciar-memoria"
                onclick="iniciarReparacion()">
                ↻ Reiniciar juego
            </button>

        </div>
    `;
}

function inspeccionarReparacion(indice) {
    if (faseReparacion !== "inspeccion" || juegoReparacionTerminado) return;

    const caso = casosReparacion[casoReparacionActual];
    const opcion = caso.inspecciones[indice];
    const mensaje = document.getElementById("mensajeReparacion");
    const botones = document.querySelectorAll(".opciones-diagnostico button");

    botones.forEach(boton => boton.disabled = true);

    if (opcion.correcta) {
        puntosReparacion += 10;
        botones[indice].classList.add("respuesta-correcta");

        mensaje.textContent = "¡Excelente inspección! Encontraste la posible causa.";

        faseReparacion = "reparacion";
        mostrarOpcionesReparacion();
    } else {
        presupuestoReparacion -= 5;
        botones[indice].classList.add("respuesta-incorrecta");

        mensaje.textContent = "Esa no parece ser la causa. Perdiste $5 del presupuesto.";

        actualizarPresupuestoReparacion();

        if (presupuestoReparacion <= 0) {
            finalizarReparacion();
            return;
        }

        setTimeout(() => {
            if (juegoReparacionTerminado) return;

            botones.forEach(boton => {
                boton.disabled = false;
                boton.classList.remove("respuesta-incorrecta");
            });

            mensaje.textContent = "Inténtalo de nuevo. ¡Analiza otra opción!";
        }, 900);
    }
}

function mostrarOpcionesReparacion() {
    const caso = casosReparacion[casoReparacionActual];
    const zona = document.getElementById("zonaReparacion");

    zona.innerHTML = `
        <h3>🔧 Paso 2: Elige la solución</h3>

        <p>¿Qué harías para resolver el problema?</p>

        <div class="opciones-diagnostico">
            ${caso.reparaciones.map((opcion, indice) => `
                <button class="opcion-diagnostico"
                    onclick="elegirReparacion(${indice})">
                    ${opcion.texto}
                    <span> $${opcion.costo}</span>
                </button>
            `).join("")}
        </div>
    `;
}

function elegirReparacion(indice) {
    if (faseReparacion !== "reparacion" || juegoReparacionTerminado) return;

    const caso = casosReparacion[casoReparacionActual];
    const opcion = caso.reparaciones[indice];
    const botones = document.querySelectorAll("#zonaReparacion button");
    const mensaje = document.getElementById("mensajeReparacion");

    botones.forEach(boton => boton.disabled = true);

    if (opcion.correcta) {
        presupuestoReparacion -= opcion.costo;
        puntosReparacion += 20;

        botones[indice].classList.add("respuesta-correcta");
        mensaje.textContent = "🎉 ¡Reparación exitosa! " + caso.explicacion;

    } else {
        presupuestoReparacion -= opcion.costo + 15;

        botones[indice].classList.add("respuesta-incorrecta");
        mensaje.textContent = "Esa solución no era adecuada. " + caso.explicacion;
    }

    actualizarPresupuestoReparacion();

    if (presupuestoReparacion <= 0) {
        setTimeout(finalizarReparacion, 1000);
        return;
    }

    faseReparacion = "terminado";

    const botonSiguiente = document.createElement("button");
    botonSiguiente.textContent = "Siguiente cliente →";
    botonSiguiente.className = "boton-diagnostico";
    botonSiguiente.onclick = siguienteClienteReparacion;

    document.getElementById("zonaReparacion").appendChild(botonSiguiente);
}

function actualizarPresupuestoReparacion() {
    const dinero = document.getElementById("dineroReparacion");

    if (dinero) {
        dinero.textContent = "$" + presupuestoReparacion;
    }
}

function siguienteClienteReparacion() {
    if (juegoReparacionTerminado) return;

    casoReparacionActual++;

    if (casoReparacionActual >= casosReparacion.length) {
        finalizarReparacion();
    } else {
        mostrarCasoReparacion();
    }
}

function finalizarReparacion() {
    if (juegoReparacionTerminado) return;

    juegoReparacionTerminado = true;
    clearInterval(temporizadorReparacion);

    const zona = document.getElementById("zona-juego");

    let mensajeFinal = "";

    if (puntosReparacion >= 90) {
        mensajeFinal = "¡Excelente trabajo! Eres un gran técnico.";
    } else if (puntosReparacion >= 40) {
        mensajeFinal = "¡Buen trabajo! Continúa practicando.";
    } else {
        mensajeFinal = "¡Sigue aprendiendo! Cada diagnóstico cuenta.";
    }

    zona.innerHTML = `
        <div class="diagnostico-juego resultado-diagnostico">

            <div class="icono-detective">🏆</div>

            <h2>¡Turno terminado!</h2>

            <p class="subtitulo-diagnostico">${mensajeFinal}</p>

            <div class="puntuacion-final">
                ${puntosReparacion} puntos
            </div>

            <p>Presupuesto restante: $${presupuestoReparacion}</p>

            <p>Clientes atendidos: ${casoReparacionActual + (faseReparacion === "terminado" ? 1 : 0)} / 3</p>

            <button class="boton-diagnostico"
                onclick="iniciarReparacion()">
                ↻ Volver a jugar
            </button>

        </div>
    `;
}