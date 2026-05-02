function generarColorHex() {
    const letras = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letras[Math.floor(Math.random() * 16)];
    }
    return color;
}

function cambiarColor() {
    const nuevoColor = generarColorHex();
    document.body.style.backgroundColor = nuevoColor;
    document.getElementById("colorCode").textContent = nuevoColor;
}
