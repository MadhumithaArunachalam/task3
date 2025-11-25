const button = document.getElementById("colorBtn");
const colorText = document.getElementById("colorValue");

function generateHexColor() {
    const hex = Math.floor(Math.random() * 0xffffff).toString(16);
    return `#${hex.padStart(6, "0")}`;
}

button.addEventListener("click", () => {
    const newColor = generateHexColor();
    document.body.style.backgroundColor = newColor;
    colorText.textContent = `Current Color: ${newColor}`;
});
