
// ========================================
// TRANSICIÓN DE NAVEGACIÓN
// ========================================

function navegarConTransicion(destino) {

    // Evitar pulsaciones repetidas
    if (window.navegando) return;

    window.navegando = true;

    const capa = document.createElement("div");
    capa.className = "page-transition";

    document.body.appendChild(capa);

    // Activar el fundido
    requestAnimationFrame(() => {
        capa.classList.add("active");
    });

    // Cambiar de página
    setTimeout(() => {
        window.location.href = destino;
    }, 550);
}


// ========================================
// BOTONES DE NAVEGACIÓN
// ========================================

function iniciarExperiencia() {
    navegarConTransicion("cuenta-regresiva.html");
}

function irALaRuleta() {
    navegarConTransicion("ruleta.html");
}
