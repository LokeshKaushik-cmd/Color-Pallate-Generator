const formatSelect = document.getElementById('format');
const toneSelect = document.getElementById('tone');
const generateBtn = document.getElementById('generateBtn');
const platte = document.getElementById('palette');

function randomRGB(tone) {
    let min = 0;
    let max = 255;

    if (tone === 'light') {
        min = 150;
        max = 255;
    }
    else if (tone === 'dark') {
        min = 0;
        max = 125;
    }
    const r = Math.floor(Math.random() * (max - min + 1)) + min;
    const g = Math.floor(Math.random() * (max - min + 1)) + min;
    const b = Math.floor(Math.random() * (max - min + 1)) + min;
    return { r, g, b };
}


function rgbToHex(r, g, b) {
    return '#'+ [r,g,b].map((x) => x.toString(16).padStart(2, '0')).join('');
 }



function generatePalette() { 
    platte.innerHTML = '';
    for (let i = 0; i < 5; i++) {
        const { r, g, b } = randomRGB(toneSelect.value);
        let color;

        if (formatSelect.value === 'hex') {
            color = rgbToHex(r, g, b);
        }
        else {
            color = `rgb(${r}, ${g}, ${b})`;
        }

        const colorDiv = document.createElement('div');
        colorDiv.classList.add('color');

        colorDiv.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
        colorDiv.textContent = color;
        platte.appendChild(colorDiv);
    }
}

generateBtn.addEventListener('click', generatePalette);