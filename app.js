// Lista de amigos ingresados
const listaAmigos = [];

// Elementos del DOM
const inputNombre = document.getElementById("amigo");
const listaAmigosHTML = document.getElementById("listaAmigos");
const resultadoHTML = document.getElementById("resultado");
const notificacion = document.getElementById("noti");


// Agregar un amigo a la lista
function agregarAmigo() {
    const nombre = inputNombre.value.trim();

    if (!nombre) {
        mostrarNoti("Por favor, ingresa un nombre válido.");
        return;
    }

    listaAmigos.push(nombre);
    agregarNombreALista(nombre);
    limpiarInput();
}

// Realizar el sorteo del amigo secreto
function sortearAmigo() {
    if (listaAmigos.length === 0) {
        mostrarNoti("Primero debes agregar al menos un nombre.");
        return;
    }

    if (listaAmigos.length === 1) {
        mostrarNoti("Debes ingresar al menos dos nombres para sortear.");
        return;
    }

    const nombreSorteado = obtenerNombreAleatorio();
    mostrarResultado(nombreSorteado);
    mostrarNoti(`El nombre secreto es: ${nombreSorteado}`);
}


// Agrega un nombre visualmente a la lista
function agregarNombreALista(nombre) {
    const li = document.createElement("li");
    li.textContent = nombre;
    listaAmigosHTML.appendChild(li);
}

// Muestra el resultado del sorteo en pantalla
function mostrarResultado(nombre) {
    resultadoHTML.innerHTML = 
        `<li>El nombre secreto es: <strong>${nombre}</strong></li>`;
}

// Limpia el campo de entrada
function limpiarInput() {
    inputNombre.value = "";
    inputNombre.focus();
}

// Muestra una notificación 
function mostrarNoti(mensaje) {
    notificacion.textContent = mensaje;
    notificacion.style.display = "block";

    setTimeout(() => {
        notificacion.style.display = "none";
    }, 2500);
}

// Devuelve un nombre aleatorio de la lista
function obtenerNombreAleatorio() {
    const indice = Math.floor(Math.random() * listaAmigos.length);
    return listaAmigos[indice];
}
