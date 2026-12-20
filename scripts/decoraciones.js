
document.addEventListener("DOMContentLoaded", () => {

    // Evitar crear decoraciones en la pantalla de revelación.
    if (document.body.classList.contains("revelacion-page")) {
        return;
    }

    // Crear capa de decoraciones.
    const capa = document.createElement("div");
    capa.className = "ambient-layer";
    capa.setAttribute("aria-hidden", "true");

    document.body.appendChild(capa);

    // =====================================
    // PARTÍCULAS LUMINOSAS
    // =====================================

    for (let i = 0; i < 28; i++) {

        const particula = document.createElement("span");

        particula.className = "ambient-particle";

        particula.style.left = Math.random() * 100 + "%";
        particula.style.top = Math.random() * 100 + "%";

        particula.style.setProperty(
            "--size",
            (3 + Math.random() * 5) + "px"
        );

        particula.style.setProperty(
            "--duration",
            (5 + Math.random() * 7) + "s"
        );

        particula.style.animationDelay =
            (Math.random() * 7) + "s";

        capa.appendChild(particula);
    }

    // =====================================
    // DESTELLOS
    // =====================================

    const simbolos = ["✧", "✦", "⋆", "✧"];

    for (let i = 0; i < 12; i++) {

        const destello = document.createElement("span");

        destello.className = "ambient-sparkle";

        destello.textContent =
            simbolos[Math.floor(Math.random() * simbolos.length)];

        destello.style.left = Math.random() * 95 + "%";
        destello.style.top = Math.random() * 95 + "%";

        destello.style.setProperty(
            "--duration",
            (3 + Math.random() * 4) + "s"
        );

        destello.style.animationDelay =
            (Math.random() * 6) + "s";

        capa.appendChild(destello);
    }

});
