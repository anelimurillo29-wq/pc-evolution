// ======================================
// JUEGO 1: MEMORIA DE COMPONENTES
// ======================================

const parejasMemoria = [
    { id: 1, texto: "Placa madre", icono: "🖥️", pareja: "Conecta los componentes" },
    { id: 2, texto: "Procesador (CPU)", icono: "🧠", pareja: "Ejecuta instrucciones" },
    { id: 3, texto: "Memoria RAM", icono: "⚡", pareja: "Almacena datos temporales" },
    { id: 4, texto: "Disco SSD", icono: "💾", pareja: "Guarda información" },
    { id: 5, texto: "Fuente de poder", icono: "🔌", pareja: "Suministra energía" }
];

let tarjetasMemoria = [];
let seleccionadas = [];
let parejasEncontradas = 0;
let intentosMemoria = 0;
let bloqueado = false;

function iniciarMemoria() {
    tarjetasMemoria = [];

    parejasMemoria.forEach(item => {
        tarjetasMemoria.push({
            id: item.id,
            tipo: "componente",
            contenido: item.texto,
            icono: item.icono
        });

        tarjetasMemoria.push({
            id: item.id,
            tipo: "funcion",
            contenido: item.pareja,
            icono: "✦"
        });
    });

    tarjetasMemoria.sort(() => Math.random() - 0.5);

    seleccionadas = [];
    parejasEncontradas = 0;
    intentosMemoria = 0;
    bloqueado = false;

    mostrarMemoria();
    actualizarMarcador();
}

function mostrarMemoria() {
    const tablero = document.getElementById("tablero-memoria");

    if (!tablero) return;

    tablero.innerHTML = "";

    tarjetasMemoria.forEach((tarjeta, indice) => {
        const boton = document.createElement("button");

        boton.className = "tarjeta-memoria";
        boton.type = "button";

        boton.innerHTML = `
            <span class="parte-oculta">?</span>
            <span class="parte-visible">
                <span class="memoria-icono">${tarjeta.icono}</span>
                <span>${tarjeta.contenido}</span>
            </span>
        `;

        boton.addEventListener("click", () => {
            voltearMemoria(indice, boton);
        });

        tablero.appendChild(boton);
    });
}

function voltearMemoria(indice, boton) {
    if (
        bloqueado ||
        boton.classList.contains("encontrada") ||
        seleccionadas.some(item => item.indice === indice)
    ) {
        return;
    }

    boton.classList.add("volteada");

    seleccionadas.push({
        indice: indice,
        tarjeta: tarjetasMemoria[indice],
        boton: boton
    });

    if (seleccionadas.length === 2) {
        intentosMemoria++;
        actualizarMarcador();

        const [primera, segunda] = seleccionadas;

        const esPareja =
            primera.tarjeta.id === segunda.tarjeta.id &&
            primera.tarjeta.tipo !== segunda.tarjeta.tipo;

        if (esPareja) {
            primera.boton.classList.add("encontrada");
            segunda.boton.classList.add("encontrada");

            parejasEncontradas++;
            seleccionadas = [];

            actualizarMarcador();

            document.getElementById("mensaje-memoria").textContent =
                "¡Muy bien! Encontraste una pareja.";

            if (parejasEncontradas === parejasMemoria.length) {
                document.getElementById("mensaje-memoria").textContent =
                    "🎉 ¡Excelente! Completaste el juego.";
            }

        } else {
            bloqueado = true;

            document.getElementById("mensaje-memoria").textContent =
                "No coinciden. ¡Inténtalo otra vez!";

            setTimeout(() => {
                primera.boton.classList.remove("volteada");
                segunda.boton.classList.remove("volteada");

                seleccionadas = [];
                bloqueado = false;
            }, 900);
        }
    }
}

function actualizarMarcador() {
    const intentos = document.getElementById("intentos-memoria");
    const parejas = document.getElementById("parejas-memoria");

    if (intentos) intentos.textContent = intentosMemoria;

    if (parejas) {
        parejas.textContent =
            parejasEncontradas + " / " + parejasMemoria.length;
    }
}


// ======================================
// FUNCIÓN PARA MOSTRAR LOS JUEGOS
// ======================================

function iniciarJuego(tipo) {

    if (tipo === "memoria") {

        document.getElementById("zona-juego").innerHTML = `
            <div class="memoria-juego">

                <span class="mini-etiqueta">DESAFÍO 01</span>

                <h2>Memoria de componentes</h2>

                <p>
                    Relaciona cada componente con la función que realiza.
                </p>

                <div class="marcador-memoria">
                    <div>
                        Intentos:
                        <strong id="intentos-memoria">0</strong>
                    </div>

                    <div>
                        Parejas:
                        <strong id="parejas-memoria">0 / 5</strong>
                    </div>
                </div>

                <div id="tablero-memoria" class="tablero-memoria"></div>

                <p id="mensaje-memoria">
                    ¡Encuentra las cinco parejas!
                </p>

                <button class="reiniciar-memoria" onclick="iniciarMemoria()">
                    ↻ Volver a jugar
                </button>

            </div>
        `;

        iniciarMemoria();

        document.getElementById("zona-juego").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } else if (tipo === "arma") {

        iniciarArmaPC();

        document.getElementById("zona-juego").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } else if (tipo === "diagnostico") {

        iniciarDiagnostico();

        document.getElementById("zona-juego").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }
}