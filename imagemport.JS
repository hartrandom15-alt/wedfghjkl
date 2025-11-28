const texto = document.getElementById("texto");
const img = document.getElementById("foto-computador");

function mudar() {
    if (texto.style.color === "red") {
        texto.style.color = "blue";
    } else {
        texto.style.color = "red";
    }
}

texto.addEventListener("click", mudar);

img.addEventListener('mouseenter', () => {
    img.style.transform = "scale(1.1)";
});

img.addEventListener('mouseleave', () => {
    img.style.transform = "scale(1)";
});
