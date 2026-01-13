// Global variables
let currentStep = 1;
let heartsClicked = 0;
const correctPassword = "🥺💗";
let musicStarted = false;

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Start background music
    startBackgroundMusic();
    
    // Initialize all components
    initEnvelopeHearts();
    initGiftBox();
    initPasswordSystem();
    initPhotoSlider();
    initFinalButton();
    
    // Show first step
    showStep(1);
});

// Start background music
function startBackgroundMusic() {
    const music = document.getElementById('backgroundMusic');
    if (music) {
        music.volume = 0.3;
        music.play().then(() => {
            musicStarted = true;
            console.log("Background music started from song/background.mp3");
        }).catch(error => {
            console.log("Music autoplay prevented:", error);
            showNotification("Click anywhere to enable background music");
        });
    }
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--gradient);
        color: white;
        padding: 12px 24px;
        border-radius: 20px;
        z-index: 10000;
        font-weight: 500;
        animation: slideDown 0.5s ease;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    `;
    
    document.body.appendChild(notification);
    
    // Add animation
    if (!document.querySelector('#slideDown')) {
        const style = document.createElement('style');
        style.id = 'slideDown';
        style.textContent = `
            @keyframes slideDown {
                from {
                    transform: translate(-50%, -100%);
                    opacity: 0;
                }
                to {
                    transform: translate(-50%, 0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    setTimeout(() => {
        notification.style.animation = 'slideDown 0.5s ease reverse';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Show specific step
function showStep(stepNumber) {
    // Hide all steps
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Show current step
    const stepElement = document.getElementById(`step${stepNumber}`);
    if (stepElement) {
        stepElement.classList.add('active');
        currentStep = stepNumber;
        
        // Start animations for specific steps
        switch(stepNumber) {
            case 2:
                startTypingAnimation();
                break;
            case 3:
                startPandaAnimation();
                break;
            case 4:
                startCoupleAnimation();
                break;
            case 5:
                break; // Password system already initialized
            case 6:
                simulateWhatsApp();
                break;
            case 7:
                updateDaysCounter();
                break;
            case 8:
                startPhotoAutoSlide();
                break;
            case 9:
                startWordsAnimation();
                break;
            case 10:
                startPercentageAnimation();
                break;
            case 11:
                startRabbitAnimation();
                break;
            case 12:
                break; // Special note photo
            case 13:
                startFallingHearts();
                break;
        }
    }
}

// Step 1: Envelope hearts
function initEnvelopeHearts() {
    const hearts = document.querySelectorAll('.unlock-heart');
    const envelopeFlap = document.querySelector('.envelope-flap');
    
    hearts.forEach(heart => {
        heart.addEventListener('click', function() {
            if (!this.classList.contains('clicked')) {
                this.classList.add('clicked');
                heartsClicked++;
                
                // Create explosion effect
                createExplosion(this);
                
                // If all hearts clicked
                if (heartsClicked === 3) {
                    // Open envelope
                    envelopeFlap.style.transform = 'rotateX(180deg)';
                    
                    // Proceed to next step
                    setTimeout(() => {
                        showStep(2);
                    }, 1500);
                }
            }
        });
    });
}

function createExplosion(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Create explosion particles
    for (let i = 0; i < 6; i++) {
        const particle = document.createElement('div');
        particle.innerHTML = '💖';
        particle.style.cssText = `
            position: fixed;
            font-size: 20px;
            left: ${centerX}px;
            top: ${centerY}px;
            z-index: 1000;
            pointer-events: none;
        `;
        
        const angle = (Math.PI * 2 * i) / 6;
        const distance = 80;
        
        const animation = particle.animate([
            {
                transform: 'translate(0, 0) scale(1)',
                opacity: 1
            },
            {
                transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`,
                opacity: 0
            }
        ], {
            duration: 1000,
            easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
        });
        
        document.body.appendChild(particle);
        animation.onfinish = () => particle.remove();
    }
}

// Step 2: Typing animation
function startTypingAnimation() {
    const message = "I Love You Imalka";
    const messageElement = document.getElementById('mainMessage');
    let index = 0;
    
    messageElement.textContent = '';
    
    function type() {
        if (index < message.length) {
            messageElement.textContent += message.charAt(index);
            index++;
            setTimeout(type, 150);
        } else {
            // Auto-proceed after 3 seconds
            setTimeout(() => {
                showStep(3);
            }, 3000);
        }
    }
    
    type();
}

// Step 3: Panda gift
function initGiftBox() {
    const gift = document.getElementById('pandaGift');
    if (gift) {
        gift.addEventListener('click', function() {
            // Animate gift
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'float 3s ease-in-out infinite';
            }, 10);
            
            // Create sparkles
            createSparkles(this);
            
            // Proceed to next step
            setTimeout(() => {
                showStep(4);
            }, 1000);
        });
    }
}

function startPandaAnimation() {
    const panda = document.querySelector('.panda');
    if (panda) {
        panda.style.animation = 'float 3s ease-in-out infinite';
    }
}

function createSparkles(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: white;
            border-radius: 50%;
            left: ${centerX}px;
            top: ${centerY}px;
            z-index: 1000;
            pointer-events: none;
        `;
        
        const angle = Math.random() * Math.PI * 2;
        const distance = 40 + Math.random() * 40;
        
        const animation = sparkle.animate([
            {
                transform: 'translate(0, 0) scale(1)',
                opacity: 1
            },
            {
                transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`,
                opacity: 0
            }
        ], {
            duration: 1000,
            easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
        });
        
        document.body.appendChild(sparkle);
        animation.onfinish = () => sparkle.remove();
    }
}

// Step 4: Couple animation
function startCoupleAnimation() {
    const heart = document.querySelector('.forming-heart');
    if (heart) {
        heart.style.animation = 'pulse 2s infinite';
    }
    
    // Next button
    const nextBtn = document.getElementById('goToPassword');
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            showStep(5);
        });
    }
}

// Step 5: Password system
function initPasswordSystem() {
    const passwordInput = document.getElementById('passwordField');
    const emojiButtons = document.querySelectorAll('.emoji-option');
    const hintBtn = document.getElementById('getHint');
    const hintMessage = document.getElementById('hintMessage');
    const passwordResult = document.getElementById('passwordResult');
    const getPasswordLink = document.getElementById('getPasswordLink');
    
    // Emoji buttons
    emojiButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const emoji = this.getAttribute('data-emoji');
            passwordInput.value = emoji;
            checkPassword();
        });
    });
    
    // Show hint
    hintBtn.addEventListener('click', function() {
        hintMessage.style.display = 'block';
        
        // Auto-fill after showing hint
        setTimeout(() => {
            passwordInput.value = correctPassword;
            checkPassword();
        }, 2000);
    });
    
    // Get password link
    getPasswordLink.addEventListener('click', function() {
        // Create WhatsApp message
        const phoneNumber = "+94 74 153 8385";
        const message = `I Love You Imalka! 💕\n\nOur secret password is: ${correctPassword}`;
        const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        
        // Show result
        passwordResult.textContent = '✓ WhatsApp message prepared! Check your downloads.';
        passwordResult.className = 'password-result success';
        
        // Create download file
        const blob = new Blob([`Message to Imalka:\n\n${message}\n\nSent via Love Website`], 
            { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'message_for_imalka.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        // Create confetti
        createConfetti();
        
        // Auto-proceed
        setTimeout(() => {
            showStep(6);
        }, 2000);
    });
    
    function checkPassword() {
        const password = passwordInput.value;
        
        if (password === correctPassword) {
            passwordResult.textContent = '✓ Correct! Our love is the perfect combination.';
            passwordResult.className = 'password-result success';
            
            // Create confetti
            createConfetti();
            
            // Auto-proceed
            setTimeout(() => {
                showStep(6);
            }, 1500);
        } else if (password.length >= 2) {
            passwordResult.textContent = '✗ Not quite right. Try again or get hint.';
            passwordResult.className = 'password-result error';
        }
    }
}

// Step 6: WhatsApp simulation
function simulateWhatsApp() {
    const typingIndicator = document.querySelector('.typing-indicator');
    const nextBtn = document.getElementById('nextToDate');
    
    // Show typing indicator
    setTimeout(() => {
        if (typingIndicator) {
            typingIndicator.style.display = 'inline-flex';
            
            // Hide after 2 seconds and show next button
            setTimeout(() => {
                typingIndicator.style.display = 'none';
                
                if (nextBtn) {
                    nextBtn.addEventListener('click', () => {
                        showStep(7);
                    });
                }
            }, 2000);
        }
    }, 1000);
}

// Step 7: Days counter
function updateDaysCounter() {
    const startDate = new Date('2025-01-07');
    const today = new Date();
    const diffTime = today - startDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    const daysElement = document.getElementById('daysCount');
    if (daysElement) {
        // Animate counting
        let current = 0;
        const increment = Math.ceil(diffDays / 50);
        
        function update() {
            if (current < diffDays) {
                current = Math.min(current + increment, diffDays);
                daysElement.textContent = current;
                setTimeout(update, 30);
            } else {
                // Auto-proceed
                setTimeout(() => {
                    showStep(8);
                }, 2000);
            }
        }
        
        update();
    }
}

// Step 8: Photo slider
function initPhotoSlider() {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.photo-slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
        currentSlide = index;
    }
    
    function nextSlide() {
        showSlide((currentSlide + 1) % slides.length);
    }
    
    function prevSlide() {
        showSlide((currentSlide - 1 + slides.length) % slides.length);
    }
    
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => showSlide(index));
    });
}

function startPhotoAutoSlide() {
    let autoSlide = setInterval(() => {
        const slides = document.querySelectorAll('.photo-slide');
        const indicators = document.querySelectorAll('.indicator');
        let currentIndex = 0;
        
        slides.forEach((slide, index) => {
            if (slide.classList.contains('active')) {
                currentIndex = index;
            }
        });
        
        const nextIndex = (currentIndex + 1) % slides.length;
        
        slides[currentIndex].classList.remove('active');
        slides[nextIndex].classList.add('active');
        
        indicators[currentIndex].classList.remove('active');
        indicators[nextIndex].classList.add('active');
    }, 5000);
    
    // Clear on step change
    const clearAuto = () => {
        clearInterval(autoSlide);
        document.removeEventListener('stepChange', clearAuto);
    };
    
    document.addEventListener('stepChange', clearAuto);
    
    // Auto-proceed
    setTimeout(() => {
        clearInterval(autoSlide);
        showStep(9);
    }, 15000);
}

// Step 9: Words animation
function startWordsAnimation() {
    const wordCards = document.querySelectorAll('.word-card');
    const progressFill = document.querySelector('.progress-fill');
    const currentNum = document.querySelector('.current');
    let currentIndex = 0;
    
    function showNextWord() {
        if (currentIndex < wordCards.length) {
            // Hide all words
            wordCards.forEach(card => card.classList.remove('active'));
            
            // Show current word
            wordCards[currentIndex].classList.add('active');
            
            // Update progress
            const progress = ((currentIndex + 1) / wordCards.length) * 100;
            progressFill.style.width = `${progress}%`;
            currentNum.textContent = currentIndex + 1;
            
            currentIndex++;
            
            // Schedule next word
            if (currentIndex < wordCards.length) {
                setTimeout(showNextWord, 3000);
            } else {
                setTimeout(() => {
                    showStep(10);
                }, 3000);
            }
        }
    }
    
    showNextWord();
}

// Step 10: Percentage animation
function startPercentageAnimation() {
    const lovePercent = document.getElementById('lovePercent');
    const missPercent = document.getElementById('missPercent');
    const loveCircle = document.querySelector('.love-circle');
    const missCircle = document.querySelector('.miss-circle');
    
    // Animate love percentage
    animateCircle(lovePercent, loveCircle, 100, 0, () => {
        // Then animate miss percentage
        setTimeout(() => {
            animateCircle(missPercent, missCircle, 100, 100, () => {
                // Both complete, proceed
                setTimeout(() => {
                    showStep(11);
                }, 2000);
            });
        }, 500);
    });
}

function animateCircle(element, circle, target, delay, callback) {
    const circumference = 439.6; // 2 * π * r (r = 70)
    let current = 0;
    
    setTimeout(() => {
        const interval = setInterval(() => {
            if (current < target) {
                current++;
                element.textContent = `${current}%`;
                
                // Update circle
                const offset = circumference - (current / 100) * circumference;
                circle.style.strokeDashoffset = offset;
            } else {
                clearInterval(interval);
                if (callback) callback();
            }
        }, 20);
    }, delay);
}

// Step 11: Rabbit animation
function startRabbitAnimation() {
    const rabbit = document.querySelector('.rabbit');
    const bigHeart = document.querySelector('.big-heart');
    
    if (rabbit) {
        rabbit.style.animation = 'float 3s ease-in-out infinite';
    }
    
    if (bigHeart) {
        bigHeart.style.animation = 'pulse 2s infinite';
    }
    
    // Auto-proceed
    setTimeout(() => {
        showStep(12);
    }, 5000);
}

// Step 12: Special note (no special animation needed)

// Step 13: Falling hearts
function startFallingHearts() {
    const container = document.getElementById('fallingHeartsContainer');
    
    // Create initial hearts
    for (let i = 0; i < 15; i++) {
        createFallingHeart(container);
    }
    
    // Keep creating hearts
    const heartInterval = setInterval(() => {
        if (container.children.length < 30) {
            createFallingHeart(container);
        }
    }, 500);
    
    // Final button
    const finishBtn = document.getElementById('sendFinalWhatsApp');
    if (finishBtn) {
        finishBtn.addEventListener('click', () => {
            clearInterval(heartInterval);
            sendFinalWhatsApp();
            showStep(14);
        });
    }
}

function createFallingHeart(container) {
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.style.cssText = `
        position: absolute;
        font-size: ${Math.random() * 20 + 15}px;
        left: ${Math.random() * 100}%;
        top: -50px;
        opacity: ${Math.random() * 0.7 + 0.3};
        animation: fallHeart ${Math.random() * 5 + 5}s linear infinite;
        animation-delay: ${Math.random() * 2}s;
        color: ${Math.random() > 0.5 ? 'var(--primary-pink)' : 'var(--light-pink)'};
    `;
    
    container.appendChild(heart);
    
    // Add animation
    if (!document.querySelector('#fallHeart')) {
        const style = document.createElement('style');
        style.id = 'fallHeart';
        style.textContent = `
            @keyframes fallHeart {
                to {
                    transform: translateY(100vh) rotate(360deg);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Step 14: Final WhatsApp
function initFinalButton() {
    const restartBtn = document.getElementById('restartAll');
    if (restartBtn) {
        restartBtn.addEventListener('click', () => {
            location.reload();
        });
    }
}

function sendFinalWhatsApp() {
    const phoneNumber = "94742179316";
    const message = "I Love You Too 🥺💗";
    
    // Create message file
    const content = `Final WhatsApp Message\n\nTo: ${phoneNumber}\nMessage: ${message}\n\nThis represents my final message to you, Imalka. Every word comes straight from my heart. 💕`;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'final_message_for_imalka.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    // Create massive confetti
    createConfetti();
    setTimeout(createConfetti, 300);
    setTimeout(createConfetti, 600);
}

// Confetti effect
function createConfetti() {
    const colors = ['#ff6b9d', '#ff8fab', '#ffd700', '#ffffff'];
    const confettiCount = 100;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            top: -10px;
            left: ${Math.random() * 100}%;
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            z-index: 9999;
            pointer-events: none;
        `;
        
        document.body.appendChild(confetti);
        
        // Animation
        const animation = confetti.animate([
            { 
                transform: `translate(0, 0) rotate(0deg)`, 
                opacity: 1 
            },
            { 
                transform: `translate(${Math.random() * 200 - 100}px, 100vh) rotate(${Math.random() * 360}deg)`, 
                opacity: 0 
            }
        ], {
            duration: Math.random() * 3000 + 2000,
            easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
        });
        
        animation.onfinish = () => confetti.remove();
    }
}

// Custom event for step changes
const stepChangeEvent = new Event('stepChange');
document.addEventListener('stepChange', function() {
    // Clean up when changing steps
});