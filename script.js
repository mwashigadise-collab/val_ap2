const yesButton = document.getElementById('yesButton');
const noButton = document.getElementById('noButton');
const displayImage = document.getElementById('display-image');
const questionText = document.getElementById('question');

let noClickCount = 0;
const phrases = [
    "No",
    "Are you sure?",
    "Really sure??",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You might regret this!",
    "Give it another thought!",
    "Are you absolutely sure?",
    "This could be a mistake!",
    "Have a heart!",
    "Don't be so cold!",
    "Change of mind?",
    "Is that your final answer?",
    "You're breaking my heart ;("
];

noButton.addEventListener('click', () => {
    noClickCount++;
    
    // 1. Change "No" button text
    if (noClickCount < phrases.length) {
        noButton.textContent = phrases[noClickCount];
    } else {
        noButton.textContent = "Yes (Alternative)";
    }

    // 2. Make "Yes" button bigger
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
    yesButton.style.padding = `${parseFloat(yesButton.style.padding || 10) * 1.2}px ${parseFloat(yesButton.style.padding || 25) * 1.2}px`;
});

yesButton.addEventListener('click', () => {
    // Final Success State
    document.querySelector('.buttons').style.display = 'none';
    questionText.textContent = "YAYYY!!! I love you Marion❤  ";
    displayImage.src = "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ3Vta3VqaTdvZnI2N2IwcnQ4Ym40cGg0Zno4azRwMTN1NDBmZWoxdCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/buPHaNvgiNdCGPnrbG/giphy.gif"; // Fireworks/Success GIF
});