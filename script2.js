const flowerContainer = document.getElementById('flower-container');

// Array of flower emojis
const flowers = ["🌸", "🌺", "❤️", "🌷", "💕"];

function createFlower() {
    const flower = document.createElement('div');
    flower.classList.add('flower');

    // Randomize the horizontal position
    const xPos = Math.random() * window.innerWidth;
    flower.style.left = `${xPos}px`;

    // Randomize the animation duration to make flowers fall at different speeds
    const duration = Math.random() * 5 + 3; // Between 3 and 8 seconds
    flower.style.animationDuration = `${duration}s`;

    // Randomize the size of the flower
    const size = Math.random() * 30 + 20; // Between 20px and 50px
    flower.style.fontSize = `${size}px`;

    // Randomly pick a flower emoji from the array
    const randomFlower = flowers[Math.floor(Math.random() * flowers.length)];
    flower.textContent = randomFlower;

    // Add the flower to the container
    flowerContainer.appendChild(flower);

    // Remove the flower after it falls off the screen
    setTimeout(() => {
        flower.remove();
    }, duration * 1000);
}

// Create a new flower every 300ms
setInterval(createFlower, 300);