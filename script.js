function guardarNombre() {
    const input = document.getElementById("nombre");
    if (!input) return;

    const nombre = input.value;

    if (nombre === "") {
        alert("Por favor escribe tu nombre");
        return;
    }

    localStorage.setItem("nombreUsuario", nombre);
    window.location.href = "bienvenido.html";
}

document.addEventListener("DOMContentLoaded", () => {

    const mensaje = document.getElementById("mensaje");
    if (mensaje) {
        const nombre = localStorage.getItem("nombreUsuario");
        mensaje.textContent = "Bienvenido/a, " + nombre;
    }

    const espera = document.getElementById("espera");
    if (espera) {
        espera.textContent = "Espera 5 segundos...";
        setTimeout(() => {
            window.location.href = "pagina3.html";
        }, 5000);
    }
});
document.addEventListener("DOMContentLoaded", () => {
    const nombreSpan = document.getElementById("nombreUsuario");

    if (nombreSpan) {
        const nombre = localStorage.getItem("nombreUsuario");
        if (nombre) {
            nombreSpan.textContent = nombre;
        }
    }
});


