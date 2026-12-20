
document.addEventListener("DOMContentLoaded", () => {

    const parametros = new URLSearchParams(window.location.search);
    const resultado = parametros.get("resultado");

    const titulo = document.getElementById("revelation-title");
    const imagen = document.getElementById("baby-image");
    const mensaje = document.getElementById("revelation-message");
    const contenedor = document.getElementById("baby-container");

    // =====================================
    // CONFIGURACIÓN DEL RESULTADO
    // =====================================

    let colores = [];

    if (resultado === "nina") {

        document.body.classList.add("resultado-nina");

        titulo.textContent = "¡Es una niña!";
        imagen.src = "../imagenes/bebe-nina.png";
        imagen.alt = "Bebé con traje rosa de dinosaurio";

        mensaje.textContent =
            "Una pequeña princesa llegará para llenar de amor nuestros corazones.";

        contenedor.style.background = "#f9d5e7";

        colores = [
            "#f7a9c8",
            "#f4c2d7",
            "#ec83b1",
            "#ffd6e7",
            "#ffffff",
            "#e9a1d0"
        ];

    } else if (resultado === "nino") {

        document.body.classList.add("resultado-nino");

        titulo.textContent = "¡Es un niño!";
        imagen.src = "../imagenes/bebe-nino.png";
        imagen.alt = "Bebé con traje verde de dinosaurio";

        mensaje.textContent =
            "Un pequeño príncipe llegará para llenar de amor nuestros corazones.";

        contenedor.style.background = "#cce8fa";

        colores = [
            "#91c9f4",
            "#b4ddfa",
            "#70b6e9",
            "#d5edff",
            "#ffffff",
            "#9bcff5"
        ];

    } else {

        titulo.textContent = "¡Una hermosa sorpresa!";
        mensaje.textContent =
            "Una nueva alegría está por llegar a nuestras vidas.";

        return;
    }

    // =====================================
    // ERROR DE IMAGEN
    // =====================================

    imagen.addEventListener("error", () => {
        console.error("No se pudo cargar la imagen del bebé.");
    });

    // =====================================
    // INICIAR CELEBRACIÓN
    // =====================================

    setTimeout(() => {
        crearCelebracion(colores);
    }, 600);


    function crearCelebracion(paleta) {

        const capa = document.getElementById("celebration-layer");

        if (!capa) {
            console.error("No se encontró celebration-layer.");
            return;
        }

        // GLOBOS
        for (let i = 0; i < 14; i++) {

            const globo = document.createElement("div");
            globo.className = "celebration-balloon";

            const cuerda = document.createElement("span");
            cuerda.className = "balloon-string";

            globo.appendChild(cuerda);

            globo.style.left = (Math.random() * 100) + "%";
            globo.style.background =
                paleta[Math.floor(Math.random() * paleta.length)];

            globo.style.setProperty(
                "--balloon-size",
                (35 + Math.random() * 20) + "px"
            );

            globo.style.setProperty(
                "--balloon-duration",
                (13 + Math.random() * 9) + "s"
            );

            globo.style.setProperty(
                "--balloon-delay",
                (Math.random() * 5) + "s"
            );

            globo.style.setProperty(
                "--balloon-drift",
                (-45 + Math.random() * 90) + "px"
            );

            capa.appendChild(globo);
        }

        // CONFETI
        for (let i = 0; i < 95; i++) {

            const pieza = document.createElement("span");
            pieza.className = "celebration-confetti";

            pieza.style.left = (Math.random() * 100) + "%";
            pieza.style.background =
                paleta[Math.floor(Math.random() * paleta.length)];

            pieza.style.setProperty(
                "--confetti-duration",
                (4 + Math.random() * 5) + "s"
            );

            pieza.style.setProperty(
                "--confetti-delay",
                (Math.random() * 3) + "s"
            );

            pieza.style.setProperty(
                "--confetti-drift",
                (-100 + Math.random() * 200) + "px"
            );

            pieza.style.setProperty(
                "--confetti-rotation",
                (360 + Math.random() * 720) + "deg"
            );

            pieza.style.width = (5 + Math.random() * 7) + "px";
            pieza.style.height = (8 + Math.random() * 10) + "px";

            capa.appendChild(pieza);
        }
    }

});
