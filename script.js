document.addEventListener('DOMContentLoaded', function() {
    createConfetti();
    animateNumbers();
    createAnimatedStars();
    createFloatingPetals();
    initTypingEffect();
});

function createConfetti() {
    const confettiContainer = document.querySelector('.confetti');
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#ffd93d', '#6bcf7f', '#e056fd'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = Math.random() * 10 + 5 + 'px';
        confetti.style.height = Math.random() * 10 + 5 + 'px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.opacity = Math.random() * 0.8 + 0.2;
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear infinite`;
        confetti.style.animationDelay = Math.random() * 3 + 's';
        
        confettiContainer.appendChild(confetti);
    }
}

function surprise() {
    const modal = document.getElementById('surprise-modal');
    modal.classList.remove('hidden');
    
    createFireworks();
    playSound();
    
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
}

function closeSurprise() {
    const modal = document.getElementById('surprise-modal');
    modal.style.opacity = '0';
    
    setTimeout(() => {
        modal.classList.add('hidden');
        removeFireworks();
    }, 300);
}

function createFireworks() {
    const modalContent = document.querySelector('.modal-content');
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.className = 'firework';
            firework.style.position = 'absolute';
            firework.style.width = '4px';
            firework.style.height = '4px';
            firework.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
            firework.style.borderRadius = '50%';
            firework.style.left = '50%';
            firework.style.top = '50%';
            firework.style.pointerEvents = 'none';
            
            modalContent.appendChild(firework);
            
            const angle = (Math.PI * 2 * i) / 20;
            const velocity = 200 + Math.random() * 100;
            const duration = 1 + Math.random() * 0.5;
            
            firework.animate([
                {
                    transform: 'translate(-50%, -50%) scale(1)',
                    opacity: 1
                },
                {
                    transform: `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity}px) scale(0)`,
                    opacity: 0
                }
            ], {
                duration: duration * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });
            
            setTimeout(() => {
                firework.remove();
            }, duration * 1000);
        }, i * 100);
    }
}

function removeFireworks() {
    const fireworks = document.querySelectorAll('.firework');
    fireworks.forEach(firework => firework.remove());
}

function animateNumbers() {
    const age = Math.floor(Math.random() * 30) + 18;
    const ageElement = document.createElement('div');
    ageElement.className = 'age-display';
    ageElement.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 8rem;
        font-weight: bold;
        color: rgba(255, 107, 107, 0.1);
        pointer-events: none;
        z-index: -1;
        animation: pulse 2s ease-in-out infinite;
    `;
    ageElement.textContent = age;
    
    document.body.appendChild(ageElement);
    
    setTimeout(() => {
        ageElement.style.transition = 'opacity 1s';
        ageElement.style.opacity = '0';
        setTimeout(() => ageElement.remove(), 1000);
    }, 3000);
}

function playSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((frequency, index) => {
        setTimeout(() => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = frequency;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
        }, index * 200);
    });
}

document.addEventListener('click', function(e) {
    if (e.target.classList.contains('balloon')) {
        popBalloon(e.target);
    }
});

function popBalloon(balloon) {
    balloon.style.transition = 'all 0.3s ease';
    balloon.style.transform = 'scale(1.5)';
    balloon.style.opacity = '0';
    
    const popSound = new AudioContext();
    const oscillator = popSound.createOscillator();
    const gainNode = popSound.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(popSound.destination);
    
    oscillator.frequency.value = 200;
    oscillator.type = 'square';
    
    gainNode.gain.setValueAtTime(0.1, popSound.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, popSound.currentTime + 0.1);
    
    oscillator.start(popSound.currentTime);
    oscillator.stop(popSound.currentTime + 0.1);
    
    setTimeout(() => {
        balloon.remove();
    }, 300);
}

document.addEventListener('mousemove', function(e) {
    const candles = document.querySelectorAll('.candle .flame');
    candles.forEach(flame => {
        const rect = flame.getBoundingClientRect();
        const flameX = rect.left + rect.width / 2;
        const flameY = rect.top + rect.height / 2;
        
        const distance = Math.sqrt(
            Math.pow(e.clientX - flameX, 2) + 
            Math.pow(e.clientY - flameY, 2)
        );
        
        if (distance < 100) {
            const angle = Math.atan2(e.clientY - flameY, e.clientX - flameX);
            flame.style.transform = `translateX(-50%) rotate(${angle}rad) scale(${1.2 - distance / 500})`;
        } else {
            flame.style.transform = 'translateX(-50%) rotate(0deg) scale(1)';
        }
    });
});

function createAnimatedStars() {
    const starsContainer = document.createElement('div');
    starsContainer.className = 'animated-stars';
    starsContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
    `;
    
    for (let i = 0; i < 30; i++) {
        const star = document.createElement('div');
        star.textContent = '✨';
        star.style.cssText = `
            position: absolute;
            font-size: ${Math.random() * 1.5 + 0.5}rem;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: twinkle ${Math.random() * 3 + 2}s ease-in-out infinite;
            animation-delay: ${Math.random() * 3}s;
            opacity: ${Math.random() * 0.7 + 0.3};
        `;
        starsContainer.appendChild(star);
    }
    
    document.body.appendChild(starsContainer);
}

function createFloatingPetals() {
    const petalsContainer = document.createElement('div');
    petalsContainer.className = 'petals-container';
    petalsContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
    `;
    
    const petals = ['🌸', '🌺', '🌹', '🌷', '🌻'];
    
    for (let i = 0; i < 15; i++) {
        const petal = document.createElement('div');
        petal.textContent = petals[Math.floor(Math.random() * petals.length)];
        petal.style.cssText = `
            position: absolute;
            font-size: ${Math.random() * 1.5 + 1}rem;
            left: ${Math.random() * 100}%;
            top: -50px;
            animation: petal-fall ${Math.random() * 10 + 10}s linear infinite;
            animation-delay: ${Math.random() * 10}s;
            opacity: ${Math.random() * 0.6 + 0.4};
        `;
        petalsContainer.appendChild(petal);
    }
    
    document.body.appendChild(petalsContainer);
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes petal-fall {
            0% {
                transform: translateY(-50px) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

function initTypingEffect() {
    const message = document.querySelector('.special');
    if (message) {
        const text = message.textContent;
        message.textContent = '';
        message.style.borderRight = '2px solid #ff1493';
        message.style.animation = 'typing 3s steps(40, end), blink-caret 0.75s step-end infinite';
        
        let index = 0;
        const typeInterval = setInterval(() => {
            if (index < text.length) {
                message.textContent += text.charAt(index);
                index++;
            } else {
                clearInterval(typeInterval);
                setTimeout(() => {
                    message.style.borderRight = 'none';
                    message.style.animation = 'glow 2s ease-in-out infinite alternate';
                }, 1000);
            }
        }, 100);
    }
    
    const typingStyle = document.createElement('style');
    typingStyle.textContent = `
        @keyframes typing {
            from { width: 0; }
            to { width: 100%; }
        }
        @keyframes blink-caret {
            from, to { border-color: transparent; }
            50% { border-color: #ff1493; }
        }
    `;
    document.head.appendChild(typingStyle);
}

window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.birthday-card');
    
    if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

