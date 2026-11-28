const componentesPC = [
    { id: "placa", nombre: "Placa madre", icono: "🟩", destino: "zona1" },
    { id: "cpu", nombre: "Procesador", icono: "🧠", destino: "zona2" },
    { id: "ram", nombre: "Memoria RAM", icono: "⚡", destino: "zona3" },
    { id: "ssd", nombre: "Unidad SSD", icono: "💾", destino: "zona4" },
    { id: "fuente", nombre: "Fuente de poder", icono: "🔌", destino: "zona5" }
];

let piezaSeleccionada = null;
let piezasCorrectas = 0;
let intentosPC = 0;

function iniciarArmaPC() {
    piezaSeleccionada = null;
    piezasCorrectas = 0;
    intentosPC = 0;

    document.getElementById("zona-juego").innerHTML = `
        <div class="arma-juego">

            <span class="mini-etiqueta">DESAFÍO 02</span>
            <h2>¡Arma la PC!</h2>
            <p>Selecciona las piezas y encuentra su lugar.</p>

            <div class="arma-marcador">
                <div>Intentos: <strong id="intentosPC">0</strong></div>
                <div>Piezas: <strong id="piezasPC">0 / 5</strong></div>
            </div>

            <div class="arma-distribucion">

                <div class="lista-piezas">
                    <h3>Selecciona una pieza</h3>
                    <div id="bancoPC"></div>
                </div>

                <div class="computadora-abierta">
                    <div class="titulo-torre">MI COMPUTADORA</div>

                    <div class="placa-visual">
                        <button class="zona-pc" data-zona="zona1">1</button>
                        <button class="zona-pc" data-zona="zona2">2</button>
                        <button class="zona-pc" data-zona="zona3">3</button>
                        <button class="zona-pc" data-zona="zona4">4</button>
                        <button class="zona-pc" data-zona="zona5">5</button>
                    </div>
                </div>

                <div class="instruccionesPC">
                    <h3>¿Cómo jugar?</h3>
                    <p><b>1.</b> Elige una pieza de la lista.</p>
                    <p><b>2.</b> Pulsa el espacio donde crees que va.</p>
                    <p><b>3.</b> Completa las cinco ubicaciones.</p>
                    <div id="mensajePC">¡Comencemos!</div>
                </div>

            </div>

            <button class="reiniciar-memoria" onclick="iniciarArmaPC()">
                ↻ Volver a jugar
            </button>

        </div>
    `;

    mostrarPiezasPC();

    document.querySelectorAll(".zona-pc").forEach(zona => {
        zona.addEventListener("click", () => colocarPiezaPC(zona));
    });

    actualizarMarcadorPC();
}

function mostrarPiezasPC() {
    const banco = document.getElementById("bancoPC");

    // Mezclar las piezas en cada partida
    const piezasMezcladas = [...componentesPC];

    for (let i = piezasMezcladas.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [piezasMezcladas[i], piezasMezcladas[j]] =
        [piezasMezcladas[j], piezasMezcladas[i]];
    }

    piezasMezcladas.forEach(pieza => {
        const boton = document.createElement("button");

        boton.className = "pieza-pc";
        boton.innerHTML = `
            <span>${pieza.icono}</span>
            <strong>${pieza.nombre}</strong>
        `;

        boton.addEventListener("click", () => {
            if (boton.classList.contains("pieza-usada")) return;

            document.querySelectorAll(".pieza-pc").forEach(p => {
                p.classList.remove("pieza-seleccionada");
            });

            piezaSeleccionada = pieza;
            boton.classList.add("pieza-seleccionada");

            document.getElementById("mensajePC").textContent =
                "Ahora selecciona una ubicación.";
        });

        banco.appendChild(boton);
    });
}

function colocarPiezaPC(zona) {
    const mensaje = document.getElementById("mensajePC");

    if (!piezaSeleccionada) {
        mensaje.textContent = "Primero selecciona una pieza.";
        return;
    }

    if (zona.classList.contains("zona-correcta")) return;

    intentosPC++;

    if (zona.dataset.zona === piezaSeleccionada.destino) {

        zona.classList.add("zona-correcta");
        zona.textContent = piezaSeleccionada.icono;

        const botones = document.querySelectorAll(".pieza-pc");

        botones.forEach(boton => {
            if (boton.textContent.includes(piezaSeleccionada.nombre)) {
                boton.classList.add("pieza-usada");
                boton.classList.remove("pieza-seleccionada");
            }
        });

        piezasCorrectas++;
        mensaje.textContent = "¡Muy bien! Esa pieza está en su lugar.";

        piezaSeleccionada = null;

    } else {
        mensaje.textContent = "¡Inténtalo otra vez! Busca otra ubicación.";
    }

    actualizarMarcadorPC();

    if (piezasCorrectas === 5) {
        mensaje.textContent = "🎉 ¡Excelente! Completaste el armado.";
    }
}

function actualizarMarcadorPC() {
    document.getElementById("intentosPC").textContent = intentosPC;
    document.getElementById("piezasPC").textContent =
        piezasCorrectas + " / 5";
}

console.log("El juego arma la PC se cargó");