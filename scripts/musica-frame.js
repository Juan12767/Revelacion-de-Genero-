
document.addEventListener("pointerdown", () => {

    if (
        window.parent &&
        window.parent !== window &&
        typeof window.parent.iniciarMusica === "function"
    ) {
        window.parent.iniciarMusica();
    }

}, { once: true });
