function startJourney() {
    const introSection = document.getElementById('introSection');
    const flowerSection = document.getElementById('flowerSection');
    
    introSection.style.display = 'none';
    flowerSection.style.display = 'block';
    
    // Start creating floating hearts
    createHearts();
}

function revealGift() {
    const flowerSection = document.getElementById('flowerSection');
    const giftSection = document.getElementById('giftSection');
    
    flowerSection.style.display = 'none';
    giftSection.style.display = 'block';
}

function openGift() {
    const giftBox = document.getElementById('giftBox');
    const messageSection = document.getElementById('messageSection');
    const giftSection = document.getElementById('giftSection');
    
    giftBox.classList.add('opened');
    
    setTimeout(() => {
        giftSection.style.display = 'none';
        messageSection.style.display = 'block';
    }, 600);
}

function restart() {
    // Reset all sections
    document.getElementById('introSection').style.display = 'block';
    document.getElementById('flowerSection').style.display = 'none';
    document.getElementById('giftSection').style.display = 'none';
    document.getElementById('messageSection').style.display = 'none';
    document.getElementById('giftBox').classList.remove('opened');
    
    // Clear hearts
    document.getElementById('heartsContainer').innerHTML = '';
}

function createHearts() {
    const container = document.getElementById('heartsContainer');
    const heartCount = 15;
    
    for (let i = 0; i < heartCount; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerHTML = '❤️';
            
            const randomX = Math.random() * 100;
            heart.style.left = randomX + '%';
            heart.style.bottom = '-30px';
            heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
            
            container.appendChild(heart);
            
            // Remove the element after animation completes
            setTimeout(() => {
                heart.remove();
            }, (Math.random() * 2 + 3) * 1000);
        }, i * 200);
    }
    
    // Continue creating hearts at intervals
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤️';
        
        const randomX = Math.random() * 100;
        heart.style.left = randomX + '%';
        heart.style.bottom = '-30px';
        const duration = Math.random() * 2 + 3;
        heart.style.animationDuration = duration + 's';
        
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }, 500);
}

// Add keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const introSection = document.getElementById('introSection');
        const flowerSection = document.getElementById('flowerSection');
        const giftSection = document.getElementById('giftSection');
        
        if (introSection.style.display !== 'none') {
            startJourney();
        } else if (flowerSection.style.display !== 'none') {
            revealGift();
        } else if (giftSection.style.display !== 'none') {
            openGift();
        }
    }
});

// Smooth scroll behavior
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
        button.style.animation = 'none';
        setTimeout(() => {
            button.style.animation = '';
        }, 10);
    });
});
