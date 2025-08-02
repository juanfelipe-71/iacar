// Sistema de gestión de estado global
class LovePageManager {
    constructor() {
        this.state = {
            lastVisit: localStorage.getItem('lastVisit'),
            totalVisits: parseInt(localStorage.getItem('totalVisits')) || 0
        };
        
        this.elements = {};
        this.audioContext = null;
        this.particles = [];
        this.romanticMessages = [
            "Eres la luz de mis días ✨",
            "Mi corazón late solo por ti 💓",
            "Contigo el tiempo se detiene ⏰",
            "Eres mi sueño hecho realidad 🌟",
            "Tu sonrisa ilumina mi mundo 😊",
            "Eres mi alma gemela 💫",
            "Mi amor por ti es infinito ∞",
            "Eres mi razón de ser 🌹",
            "Contigo soy completo 💖",
            "Eres mi para siempre 💍"
        ];
        
        this.init();
    }
    
    init() {
        this.cacheElements();
        this.setupEventListeners();
        this.initializeState();
        this.startParticleSystem();
        this.showWelcomeMessage();
        this.updateVisitCount();
    }
    
    cacheElements() {
        this.elements = {
            heartButton: document.getElementById('heartButton'),
            heartsContainer: document.getElementById('heartsContainer'),
            letterModal: document.getElementById('letterModal'),
            closeLetter: document.getElementById('closeLetter'),
            randomMessage: document.getElementById('randomMessage'),
            particlesContainer: document.getElementById('particlesContainer'),
            notificationContainer: document.getElementById('notificationContainer'),
            audioPlayer: document.getElementById('audioPlayer'),
            playButton: document.getElementById('playButton')
        };
    }
    
    setupEventListeners() {
        // Botón principal
        this.elements.heartButton.addEventListener('click', (e) => this.handleHeartClick(e));
        
        // Modal de carta
        this.elements.closeLetter.addEventListener('click', () => this.hideLetter());
        this.elements.letterModal.addEventListener('click', (e) => {
            if (e.target === this.elements.letterModal) this.hideLetter();
        });
        
        // Eventos de teclado
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        
        // Efectos de hover mejorados
        this.elements.heartButton.addEventListener('mouseenter', () => this.addHoverEffect());
        this.elements.heartButton.addEventListener('mouseleave', () => this.removeHoverEffect());
        
        // Eventos de mouse para efectos de parallax
        document.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        
        // Botón de música
        this.elements.playButton.addEventListener('click', () => this.toggleMusic());
    }
    
    initializeState() {
        // Mostrar mensaje aleatorio inicial
        this.showRandomMessage();
        
        // Aplicar animaciones de entrada
        this.applyEntranceAnimations();
    }
    
    handleHeartClick(e) {
        if (this.elements.heartButton.disabled) return;
        
        this.elements.heartButton.disabled = true;
        
        // Efectos visuales y sonoros
        this.addButtonEffect();
        this.createHeartBurst(e);
        this.playHeartSound();
        this.showRandomMessage();
        
        // Mostrar carta después de un delay
        setTimeout(() => {
            this.showLetter();
        }, 800);
        
        // Reactivar botón
        setTimeout(() => {
            this.elements.heartButton.disabled = false;
        }, 500);
    }
    
    createHeartBurst(e) {
        const numberOfHearts = 12 + Math.floor(Math.random() * 8);
        const buttonRect = this.elements.heartButton.getBoundingClientRect();
        const centerX = buttonRect.left + buttonRect.width / 2;
        const centerY = buttonRect.top + buttonRect.height / 2;
        
        for (let i = 0; i < numberOfHearts; i++) {
            setTimeout(() => {
                this.createFloatingHeart(centerX, centerY);
            }, i * 80);
        }
    }
    
    createFloatingHeart(startX, startY) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        
        const heartTypes = ['❤️', '💖', '💕', '💗', '💓', '💝', '💘', '💞', '🌹', '💐'];
        const heartClasses = ['heart-1', 'heart-2', 'heart-3', 'heart-4'];
        
        const randomHeartType = heartTypes[Math.floor(Math.random() * heartTypes.length)];
        const randomHeartClass = heartClasses[Math.floor(Math.random() * heartClasses.length)];
        
        heart.textContent = randomHeartType;
        heart.classList.add(randomHeartClass);
        
        // Posición con variación
        const offsetX = (Math.random() - 0.5) * 300;
        const offsetY = (Math.random() - 0.5) * 100;
        
        heart.style.left = (startX + offsetX) + 'px';
        heart.style.top = (startY + offsetY) + 'px';
        
        // Variación en animación
        const randomDelay = Math.random() * 0.5;
        const randomDuration = 2.5 + Math.random() * 2;
        
        heart.style.animationDelay = randomDelay + 's';
        heart.style.animationDuration = randomDuration + 's';
        
        this.elements.heartsContainer.appendChild(heart);
        
        // Remover después de la animación
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, (randomDuration + randomDelay) * 1000);
    }
    
    playHeartSound() {
        try {
            if (!this.audioContext) {
                this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            }
            
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            // Crear un sonido más musical
            oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(400, this.audioContext.currentTime + 0.3);
            
            gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);
            
            oscillator.type = 'sine';
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.3);
        } catch (error) {
            console.log('Audio no disponible');
        }
    }
    
    addButtonEffect() {
        this.elements.heartButton.style.transform = 'scale(0.95)';
        this.elements.heartButton.style.boxShadow = '0 5px 20px rgba(255, 65, 108, 0.8)';
        
        setTimeout(() => {
            this.elements.heartButton.style.transform = '';
            this.elements.heartButton.style.boxShadow = '';
        }, 150);
    }
    
    showLetter() {
        this.elements.letterModal.classList.add('show');
        document.body.style.overflow = 'hidden';
        this.showNotification('💌 Una carta especial para ti');
    }
    
    hideLetter() {
        this.elements.letterModal.classList.remove('show');
        document.body.style.overflow = '';
    }
    
    
    showRandomMessage() {
        const message = this.romanticMessages[Math.floor(Math.random() * this.romanticMessages.length)];
        this.elements.randomMessage.textContent = message;
        this.elements.randomMessage.classList.remove('show');
        
        setTimeout(() => {
            this.elements.randomMessage.classList.add('show');
        }, 100);
        
        // Ocultar después de 3 segundos
        setTimeout(() => {
            this.elements.randomMessage.classList.remove('show');
        }, 3000);
    }
    
    
    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        this.elements.notificationContainer.appendChild(notification);
        
        // Mostrar notificación
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        // Ocultar y remover notificación
        setTimeout(() => {
            notification.classList.add('hide');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 400);
        }, 3000);
    }
    
    startParticleSystem() {
        this.createParticles();
        
        // Crear partículas periódicamente
        setInterval(() => {
            if (Math.random() < 0.3) {
                this.createRandomParticle();
            }
        }, 2000);
    }
    
    createParticles() {
        const particleCount = 20;
        
        for (let i = 0; i < particleCount; i++) {
            setTimeout(() => {
                this.createRandomParticle();
            }, i * 200);
        }
    }
    
    createRandomParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const types = ['star', 'petal', 'sparkle'];
        const symbols = {
            star: ['✨', '⭐', '🌟'],
            petal: ['🌸', '🌺', '🌹', '🌷'],
            sparkle: ['✨', '💫', '⚡']
        };
        
        const type = types[Math.floor(Math.random() * types.length)];
        const symbol = symbols[type][Math.floor(Math.random() * symbols[type].length)];
        
        particle.classList.add(type);
        particle.textContent = symbol;
        
        // Posición aleatoria
        particle.style.left = Math.random() * window.innerWidth + 'px';
        particle.style.top = Math.random() * window.innerHeight + 'px';
        
        // Duración aleatoria
        const duration = 4 + Math.random() * 4;
        particle.style.animationDuration = duration + 's';
        
        this.elements.particlesContainer.appendChild(particle);
        
        // Remover después de la animación
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, duration * 1000);
    }
    
    
    triggerSpecialEffect() {
        // Crear una explosión de partículas especial
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                this.createFloatingHeart(
                    window.innerWidth / 2 + (Math.random() - 0.5) * 400,
                    window.innerHeight / 2 + (Math.random() - 0.5) * 300
                );
            }, i * 50);
        }
        
        // Cambiar temporalmente el fondo
        document.body.style.background = 'linear-gradient(135deg, #ff6b9d, #c44569, #f8b500, #ff6b9d)';
        document.body.style.backgroundSize = '400% 400%';
        document.body.style.animation = 'gradientShift 2s ease-in-out';
        
        setTimeout(() => {
            document.body.style.animation = '';
            document.body.style.backgroundSize = '';
        }, 2000);
    }
    
    addHoverEffect() {
        this.elements.heartButton.style.transform = 'translateY(-8px) scale(1.05)';
    }
    
    removeHoverEffect() {
        if (!this.elements.heartButton.disabled) {
            this.elements.heartButton.style.transform = '';
        }
    }
    
    handleMouseMove(e) {
        // Efecto parallax sutil
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        const particles = document.querySelectorAll('.particle');
        particles.forEach((particle, index) => {
            const speed = (index % 3 + 1) * 0.5;
            const x = (mouseX - 0.5) * speed;
            const y = (mouseY - 0.5) * speed;
            
            particle.style.transform = `translate(${x}px, ${y}px)`;
        });
    }
    
    handleKeyPress(e) {
        switch(e.key) {
            case 'Escape':
                if (this.elements.letterModal.classList.contains('show')) {
                    this.hideLetter();
                }
                break;
            case ' ':
                e.preventDefault();
                this.handleHeartClick(e);
                break;
        }
    }
    
    handleVisibilityChange() {
        if (document.hidden && this.state.musicPlaying) {
            this.stopMusic();
        }
    }
    
    applyEntranceAnimations() {
        const elements = [
            this.elements.heartButton,
            document.querySelector('.main-title'),
            document.querySelector('.audio-controls')
        ];
        
        elements.forEach((element, index) => {
            if (element) {
                element.style.opacity = '0';
                element.style.transform = 'translateY(50px)';
                
                setTimeout(() => {
                    element.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, index * 200);
            }
        });
    }
    
    showWelcomeMessage() {
        const now = new Date().toDateString();
        const isFirstVisit = !this.state.lastVisit;
        const isNewDay = this.state.lastVisit !== now;
        
        if (isFirstVisit) {
            setTimeout(() => {
                this.showNotification('💖 ¡Bienvenido a nuestra página del amor!');
            }, 1000);
        } else if (isNewDay) {
            setTimeout(() => {
                this.showNotification('🌅 ¡Buenos días, mi amor!');
            }, 1000);
        } else {
            setTimeout(() => {
                this.showNotification('💕 ¡Qué alegría verte de nuevo!');
            }, 1000);
        }
        
        localStorage.setItem('lastVisit', now);
    }
    
    updateVisitCount() {
        this.state.totalVisits++;
        localStorage.setItem('totalVisits', this.state.totalVisits);
        
        if (this.state.totalVisits % 10 === 0) {
            setTimeout(() => {
                this.showNotification(`🎊 ¡Visita número ${this.state.totalVisits}!`);
            }, 2000);
        }
    }
    
    toggleMusic() {
        const audio = this.elements.audioPlayer;
        const playButton = this.elements.playButton;
        const playIcon = playButton.querySelector('.play-icon');
        const playText = playButton.querySelector('.play-text');
        
        if (audio.paused) {
            // Reproducir música
            audio.play().then(() => {
                playIcon.textContent = '⏸️';
                playText.textContent = 'Pausar Música';
                playButton.classList.add('playing');
                this.showNotification('🎵 Reproduciendo música romántica');
            }).catch((error) => {
                console.log('Error al reproducir audio:', error);
                this.showNotification('❌ Error al reproducir música');
            });
        } else {
            // Pausar música
            audio.pause();
            playIcon.textContent = '▶️';
            playText.textContent = 'Reproducir Música';
            playButton.classList.remove('playing');
            this.showNotification('⏸️ Música pausada');
        }
    }
}

// Funciones de utilidad adicionales
const Utils = {
    // Generar colores aleatorios románticos
    getRandomRomanticColor() {
        const colors = ['#ff6b9d', '#c44569', '#f8b500', '#ff416c', '#ff4757', '#ffb6c1', '#ffd700'];
        return colors[Math.floor(Math.random() * colors.length)];
    },
    
    // Crear efecto de ondas
    createRippleEffect(element, e) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    },
    
    // Formatear números con estilo
    formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }
};

// Agregar estilos CSS dinámicos
const dynamicStyles = `
    @keyframes gradientShift {
        0%, 100% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;

// Inyectar estilos dinámicos
const styleSheet = document.createElement('style');
styleSheet.textContent = dynamicStyles;
document.head.appendChild(styleSheet);

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Crear instancia del gestor principal
    window.lovePageManager = new LovePageManager();
    
    // Mensaje de consola especial
    console.log(`
    💖💖💖💖💖💖💖💖💖💖💖💖💖💖💖
    💖                           💖
    💖   Página cargada con      💖
    💖   todo el amor para       💖
    💖        MERLY              💖
    💖                           💖
    💖💖💖💖💖💖💖💖💖💖💖💖💖💖💖
    
    Atajos de teclado:
    - Espacio: Hacer clic en el corazón
    - M: Alternar música
    - T: Cambiar tema
    - G: Abrir galería
    - Escape: Cerrar modales
    `);
    
    // Easter egg en consola
    console.log('%c¡Merly, eres el amor de mi vida! 💖', 'color: #ff6b9d; font-size: 20px; font-weight: bold;');
});

// Manejar errores globales
window.addEventListener('error', (e) => {
    console.log('Error capturado:', e.error);
});

// Optimización de rendimiento
window.addEventListener('beforeunload', () => {
    // Limpiar recursos antes de cerrar
    if (window.lovePageManager) {
        if (window.lovePageManager.audioContext) {
            window.lovePageManager.audioContext.close();
        }
    }
});
