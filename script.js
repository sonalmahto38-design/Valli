const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const question = document.getElementById('question');
const mainImage = document.getElementById('main-image');

const noTexts = [
    "No", "Are you sure?", "Really sure?", "Think again!", "Last chance!", 
    "Surely not?", "You might regret this!", "Give it another thought!",
    "Are you absolutely certain?", "This could be a mistake!", "Have a heart!", 
    "Don't be so cold!", "Change of heart?", "I wouldn't say no!",
    "So it's a no?", "Is that your final answer?", "You're breaking my heart ;("
];
let textIndex = 0;

function moveNoButton() {
    // 1. Change the text
    textIndex = (textIndex + 1) % noTexts.length;
    noBtn.innerText = noTexts[textIndex];

    // 2. Switch to absolute positioning so it can fly around
    // We use 'fixed' to make sure it's relative to the whole screen, not just the container
    noBtn.style.position = 'fixed'; 

    // 3. Calculate safe boundaries (Screen Size minus Button Size)
    const maxX = window.innerWidth - noBtn.offsetWidth - 20; // 20px buffer
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    // 4. Move it, ensuring it stays positive (on screen)
    noBtn.style.left = Math.max(10, randomX) + 'px';
    noBtn.style.top = Math.max(10, randomY) + 'px';
}

// Trigger move on Hover (PC) and Touch (Phone)
noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('touchstart', moveNoButton);

// Yes Button Logic
yesBtn.addEventListener('click', () => {
    // Update image and text
    mainImage.src = "kid-meme.gif"; 
    question.innerHTML = "YAY! I love you! 💖";
    
    // Hide buttons
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';
    
    // Launch fast hearts
    setInterval(createHeart, 100); 
});

// Background Heart Animation
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = Math.random() > 0.5 ? '❤️' : '💖';
    
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 10 + "px";
    heart.style.animationDuration = Math.random() * 2 + 3 + "s";
    
    document.body.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 5000);
}

// ... existing code ...

const song = document.getElementById('love-song'); // 1. Get the audio element

yesBtn.addEventListener('click', () => {
    mainImage.src = "kid-meme.gif"; 
    question.innerHTML = "YAY! I love you! 💖";
    
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';
    
    song.play(); // 2. Play the music!
    
    setInterval(createHeart, 200); 
});

// ... rest of your existing code ...

// Start hearts slowly
setInterval(createHeart, 300);
