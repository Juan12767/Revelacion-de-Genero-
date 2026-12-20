
const numero = document.getElementById("countdown-number");

let cuenta = 3;

function actualizarCuenta() {

    if (!numero) return;

    numero.classList.remove("number-pop");

    // Reinicia la animación
    void numero.offsetWidth;

    numero.textContent = cuenta;
    numero.classList.add("number-pop");

    if (cuenta === 0) {

        setTimeout(() => {
            irALaRuleta();
        }, 900);

        return;
    }

    cuenta--;

    setTimeout(actualizarCuenta, 1000);
}

actualizarCuenta();
