const flowerContainer = document.getElementById('flower-container');

const flowers = ["🌸", "🌺", "❤️", "🌷", "💕"];

function createFlower() {
    const flower = document.createElement('div');
    flower.classList.add('flower');

    const xPos = Math.random() * window.innerWidth;
    flower.style.left = `${xPos}px`;

    const duration = Math.random() * 5 + 3; 
    flower.style.animationDuration = `${duration}s`;

    const size = Math.random() * 30 + 20; 
    flower.style.fontSize = `${size}px`;

    const randomFlower = flowers[Math.floor(Math.random() * flowers.length)];
    flower.textContent = randomFlower;

    flowerContainer.appendChild(flower);

    setTimeout(() => {
        flower.remove();
    }, duration * 1000);
}

setInterval(createFlower, 200);