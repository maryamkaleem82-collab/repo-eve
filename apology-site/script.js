// Image upload functionality
const imageUpload = document.getElementById('imageUpload');
const brotherImage = document.getElementById('brotherImage');

imageUpload.addEventListener('change', function(event) {
    const file = event.target.files[0];
    
    if (file) {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            brotherImage.src = e.target.result;
            brotherImage.style.animation = 'none';
            setTimeout(() => {
                brotherImage.style.animation = 'floatImage 3s ease-in-out infinite';
            }, 10);
        };
        
        reader.readAsDataURL(file);
    }
});

// Yes button functionality
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const buttonContainer = document.querySelector('.button-container');
const successMessage = document.getElementById('successMessage');
const messageBox = document.querySelector('.message-box');

yesBtn.addEventListener('click', function() {
    // Hide buttons and message box
    buttonContainer.style.display = 'none';
    messageBox.style.display = 'none';
    
    // Show success message
    successMessage.classList.remove('hidden');
    
    // Add celebration emojis floating animation
    createConfetti();
});

// No button - runs away when you try to click it
noBtn.addEventListener('mouseover', function() {
    moveNoButton();
});

noBtn.addEventListener('click', function(event) {
    event.preventDefault();
    moveNoButton();
});

// Touch support for mobile
noBtn.addEventListener('touchstart', function(event) {
    event.preventDefault();
    moveNoButton();
});

function moveNoButton() {
    // Generate random position
    const randomX = (Math.random() - 0.5) * 400; // Random X position between -200 and 200
    const randomY = (Math.random() - 0.5) * 300; // Random Y position between -150 and 150
    
    // Apply the transform with animation
    noBtn.style.transition = 'all 0.3s ease-out';
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
}

// Create confetti effect on yes
function createConfetti() {
    const emojis = ['❤️', '💕', '💖', '💝', '🎉', '✨', '🌈', '⭐'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-50px';
            confetti.style.fontSize = (Math.random() * 30 + 20) + 'px';
            confetti.style.opacity = '1';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';
            
            document.body.appendChild(confetti);
            
            // Animate falling
            let top = -50;
            const interval = setInterval(() => {
                top += Math.random() * 5 + 2;
                confetti.style.top = top + 'px';
                confetti.style.opacity = 1 - (top / window.innerHeight);
                
                if (top > window.innerHeight) {
                    clearInterval(interval);
                    confetti.remove();
                }
            }, 20);
        }, i * 50);
    }
}

// Keyboard accessibility
document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter' && !successMessage.classList.contains('hidden') === false) {
        yesBtn.click();
    }
});
