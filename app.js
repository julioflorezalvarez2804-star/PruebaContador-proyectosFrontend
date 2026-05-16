const rojo = document.getElementById('rojo');
const verde = document.getElementById('verde');
const azul = document.getElementById('azul');
const colorBox = document.getElementById('colorBox');
const rgbText = document.getElementById('rgbText');

function actualizarColor() {
  const r = rojo.value;
  const g = verde.value;
  const b = azul.value;
  const color = `rgb(${r},${g},${b})`;
  colorBox.style.backgroundColor = color;
  rgbText.textContent = color;
}

rojo.addEventListener('input', actualizarColor);
verde.addEventListener('input', actualizarColor);
azul.addEventListener('input', actualizarColor);

actualizarColor();
