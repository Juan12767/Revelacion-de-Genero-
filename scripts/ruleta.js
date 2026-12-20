
const wheel = document.getElementById("wheel");
const spinButton = document.getElementById("spin-button");
const spinMessage = document.getElementById("spin-message");

let yaGiro = false;

spinButton.addEventListener("click", () => {

    if (yaGiro) return;

    yaGiro = true;

    spinButton.disabled = true;
    spinButton.textContent = "¡La sorpresa está en camino!";
    spinMessage.textContent = "Descubramos el resultado... ♡";

    // Elegimos al azar una de las 10 casillas.
    const casilla = Math.floor(Math.random() * 10);

    // Las casillas pares son niña y las impares son niño.
    const resultado = casilla % 2 === 0 ? "nina" : "nino";

    // Cada casilla ocupa 36 grados.
    const gradosPorCasilla = 36;

    // Calculamos el centro de la casilla elegida.
    const centroCasilla = casilla * gradosPorCasilla + 18;

    // Varias vueltas completas más el ajuste del resultado.
    const vueltas = 8 * 360;
    const giroFinal = vueltas + (360 - centroCasilla);

    wheel.style.transform = `rotate(${giroFinal}deg)`;

    setTimeout(() => {

        navegarConTransicion(`revelacion.html?resultado=${resultado}`);

    }, 5500);

});
