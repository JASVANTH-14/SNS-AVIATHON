// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initCustomCursor();
    initParticles();
    initCountdown();
    initSmoothScroll();
    initScrollAnimations();
    initTiltEffect();
    initMobileMenu();
    initParallaxEffect();
    initRobotHover();
});

// Custom Cursor
function initCustomCursor() {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    
    if (!cursorDot || !cursorOutline) return;
    
    document.addEventListener('mousemove', (e) => {
        // Update cursor position
        cursorDot.style.left = `${e.clientX}px`;
        cursorDot.style.top = `${e.clientY}px`;
        
        // Add delay to outline for smooth effect
        setTimeout(() => {
            cursorOutline.style.left = `${e.clientX}px`;
            cursorOutline.style.top = `${e.clientY}px`;
        }, 80);
        
        // Add background movement effect
        const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
        document.body.style.backgroundPosition = `${50 + moveX}% ${50 + moveY}%`;
    });
    
    // Cursor hover effects
    const interactiveElements = document.querySelectorAll('a, button, .card, .stat-item, .track-card, .btn');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorDot.style.transform = 'scale(2)';
            cursorOutline.style.transform = 'scale(1.5)';
            cursorOutline.style.borderColor = '#EE6E4D';
        });
        
        el.addEventListener('mouseleave', () => {
            cursorDot.style.transform = 'scale(1)';
            cursorOutline.style.transform = 'scale(1)';
            cursorOutline.style.borderColor = '#EE6E4D';
        });
    });
}

// Background Particles
function initParticles() {
    const container = document.querySelector('.particles-container');
    if (!container) return;
    
    const particleCount = 50;
    const colors = ['#EE6E4D', '#FF8C69', '#FFA07A'];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random properties
        const size = Math.random() * 4 + 1;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        
        // Set styles
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.backgroundColor = color;
        particle.style.borderRadius = '50%';
        particle.style.position = 'absolute';
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        particle.style.opacity = Math.random() * 0.5 + 0.2;
        particle.style.boxShadow = `0 0 ${size * 2}px ${color}`;
        particle.style.pointerEvents = 'none';
        
        // Add floating animation
        particle.style.animation = `floatParticle ${duration}s ease-in-out ${delay}s infinite`;
        
        container.appendChild(particle);
    }
    
    // Add CSS for particle animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatParticle {
            0%, 100% { transform: translate(0, 0) scale(1); }
            25% { transform: translate(${Math.random() * 20 - 10}px, ${Math.random() * 20 - 10}px) scale(1.1); }
            50% { transform: translate(${Math.random() * 30 - 15}px, ${Math.random() * 30 - 15}px) scale(0.9); }
            75% { transform: translate(${Math.random() * 20 - 10}px, ${Math.random() * 20 - 10}px) scale(1.05); }
        }
    `;
    document.head.appendChild(style);
}

// Countdown Timer
function initCountdown() {
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;
    
    // Set target date (30 days from now)
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 30);
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;
        
        // Calculate days, hours, minutes, seconds
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Update display with leading zeros
        daysEl.textContent = days.toString().padStart(2, '0');
        hoursEl.textContent = hours.toString().padStart(2, '0');
        minutesEl.textContent = minutes.toString().padStart(2, '0');
        secondsEl.textContent = seconds.toString().padStart(2, '0');
        
        // Add pulsing animation to seconds
        secondsEl.style.transform = 'scale(1.1)';
        setTimeout(() => {
            secondsEl.style.transform = 'scale(1)';
        }, 500);
        
        // If countdown is finished
        if (distance < 0) {
            clearInterval(countdownInterval);
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
        }
    }
    
    // Update immediately and then every second
    updateCountdown();
    const countdownInterval = setInterval(updateCountdown, 1000);
}

// Smooth Scroll
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link, .footer-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#' || !targetId.startsWith('#')) return;
            
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;
            
            // Calculate position
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            // Smooth scroll
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            const navbar = document.querySelector('.navbar');
            if (navbar.classList.contains('active')) {
                navbar.classList.remove('active');
            }
        });
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe all cards and sections
    const elementsToAnimate = document.querySelectorAll('.about-card, .goal-card, .rewards-card, .track-card, .timeline-card, .eligibility-card, .judging-card, .coordinator-card, .qr-card, .location-card, .stat-item, .section-title');
    
    elementsToAnimate.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .animate-on-scroll {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .animate-in {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
}

// 3D Tilt Effect
function initTiltEffect() {
    const cards = document.querySelectorAll('.about-card, .goal-card, .rewards-card, .track-card, .timeline-card, .eligibility-card, .judging-card, .coordinator-card, .qr-card, .location-card, .stat-item');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const cardRect = card.getBoundingClientRect();
            const cardCenterX = cardRect.left + cardRect.width / 2;
            const cardCenterY = cardRect.top + cardRect.height / 2;
            
            const mouseX = e.clientX - cardCenterX;
            const mouseY = e.clientY - cardCenterY;
            
            const rotateX = (mouseY / cardRect.height) * -10;
            const rotateY = (mouseX / cardRect.width) * 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            
            // Add glow effect based on mouse position
            const glow = card.querySelector('.card-glow');
            if (glow) {
                const glowX = (mouseX / cardRect.width) * 100;
                const glowY = (mouseY / cardRect.height) * 100;
                glow.style.background = `radial-gradient(circle at ${glowX}% ${glowY}%, var(--card-glow), transparent 70%)`;
            }
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            
            // Reset glow position
            const glow = card.querySelector('.card-glow');
            if (glow) {
                glow.style.background = `radial-gradient(circle at 50% 0%, var(--card-glow), transparent 70%)`;
            }
        });
    });
}

// Mobile Menu Toggle
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navbar = document.querySelector('.navbar');
    
    if (!menuBtn || !navbar) return;
    
    menuBtn.addEventListener('click', () => {
        navbar.classList.toggle('active');
        
        // Change icon
        const icon = menuBtn.querySelector('i');
        if (navbar.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target) && !menuBtn.contains(e.target) && navbar.classList.contains('active')) {
            navbar.classList.remove('active');
            const icon = menuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// Parallax Effect
function initParallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-title,');
        
        parallaxElements.forEach(el => {
            const speed = el.dataset.speed || 0.5;
            const yPos = -(scrolled * speed);
            el.style.transform = `translateY(${yPos}px)`;
        });
        
        // Header background on scroll
        const header = document.querySelector('.header');
        if (scrolled > 100) {
            header.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
            header.style.backdropFilter = 'blur(15px)';
        } else {
            header.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
            header.style.backdropFilter = 'blur(10px)';
        }
    });
}

// Robot Hover Effect
function initRobotHover() {
    const robotImg = document.querySelector('.robot-img');
    const robotContainer = document.querySelector('.robot-container');
    
    if (!robotImg || !robotContainer) return;
    
    robotContainer.addEventListener('mousemove', (e) => {
        const rect = robotContainer.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateY = (x - centerX) / 25;
        const rotateX = (centerY - y) / 25;
        
        robotImg.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
        
        // Update glow position
        const glow = document.querySelector('.robot-glow');
        if (glow) {
            glow.style.transform = `translate(${rotateY * 5}px, ${rotateX * 5}px)`;
        }
    });
    
    robotContainer.addEventListener('mouseleave', () => {
        robotImg.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        
        // Reset glow
        const glow = document.querySelector('.robot-glow');
        if (glow) {
            glow.style.transform = 'translate(0, 0)';
        }
    });
}

// Add ambient glow to page
function addAmbientGlow() {
    const glow = document.createElement('div');
    glow.className = 'ambient-glow';
    document.body.appendChild(glow);
    
    // Add CSS for ambient glow
    const style = document.createElement('style');
    style.textContent = `
        .ambient-glow {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 0;
            background: radial-gradient(ellipse at 20% 20%, rgba(238, 110, 77, 0.1) 0%, transparent 50%),
                       radial-gradient(ellipse at 80% 80%, rgba(238, 110, 77, 0.05) 0%, transparent 50%);
        }
    `;
    document.head.appendChild(style);
}

// Initialize ambient glow
addAmbientGlow();







// Back to Top Button
function initBackToTop() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    document.body.appendChild(backToTopBtn);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}


// Floating Register Button
function initFloatingRegisterBtn() {
    const floatingBtn = document.createElement('a');
    floatingBtn.href = 'https://forms.gle/9bEoGi7VZYntqfgS7';
    floatingBtn.target = '_blank';
    floatingBtn.className = 'floating-register-btn';
    floatingBtn.innerHTML = '<i class="fas fa-user-plus"></i><span>Register</span>';
    document.body.appendChild(floatingBtn);
    
    setTimeout(() => {
        floatingBtn.classList.add('show');
    }, 1000);
    
    // Show only on mobile
    function checkScreenSize() {
        if (window.innerWidth <= 768) {
            floatingBtn.style.display = 'flex';
        } else {
            floatingBtn.style.display = 'none';
        }
    }
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
}

// Notification Toast
function initNotificationToast() {
    const toast = document.createElement('div');
    toast.className = 'notification-toast';
    toast.innerHTML = `
        <div class="toast-icon">
            <i class="fas fa-bell"></i>
        </div>
        <div class="toast-content">
            <div class="toast-title">Registration Open!</div>
            <div class="toast-message">Limited seats available. Register now to secure your spot!</div>
        </div>
        <button class="toast-close">&times;</button>
    `;
    document.body.appendChild(toast);
    
    // Show toast after 2 seconds
    setTimeout(() => {
        toast.classList.add('show');
    }, 2000);
    
    // Close toast on button click
    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 500);
    });
    
    // Auto close after 10 seconds
    setTimeout(() => {
        if (toast.classList.contains('show')) {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 500);
        }
    }, 10000);
}

// Scroll Progress Bar
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Particle Trail
function initParticleTrail() {
    const particles = [];
    const particleCount = 5;
    
    document.addEventListener('mousemove', (e) => {
        for (let i = 0; i < particleCount; i++) {
            setTimeout(() => {
                createParticle(e.clientX, e.clientY);
            }, i * 50);
        }
    });
    
    function createParticle(x, y) {
        const particle = document.createElement('div');
        particle.className = 'particle-trail';
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        
        // Random size and color variation
        const size = Math.random() * 6 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.backgroundColor = `hsl(${Math.random() * 20 + 15}, 70%, 60%)`;
        
        document.body.appendChild(particle);
        
        // Animate
        particle.animate([
            { opacity: 0.8, transform: 'scale(1)' },
            { opacity: 0, transform: 'scale(0)' }
        ], {
            duration: 600,
            easing: 'ease-out'
        });
        
        // Remove after animation
        setTimeout(() => particle.remove(), 600);
    }
}

// Enhanced Stats Counter Animation
function initAnimatedStats() {
    const statValues = document.querySelectorAll('.stat-value');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statValue = entry.target;
                const finalValue = parseInt(statValue.textContent);
                let currentValue = 0;
                const increment = finalValue / 50;
                const duration = 2000;
                const stepTime = duration / 50;
                
                const timer = setInterval(() => {
                    currentValue += increment;
                    if (currentValue >= finalValue) {
                        statValue.textContent = finalValue + '+';
                        clearInterval(timer);
                    } else {
                        statValue.textContent = Math.floor(currentValue) + '+';
                    }
                }, stepTime);
                
                observer.unobserve(statValue);
            }
        });
    }, { threshold: 0.5 });
    
    statValues.forEach(value => observer.observe(value));
}

// Initialize all new features
document.addEventListener('DOMContentLoaded', function() {
    // Existing initializations...
    
    // New features
    initBackToTop();
    initLoadingScreen();
    initFloatingRegisterBtn();
    initNotificationToast();
    initScrollProgress();
    initParticleTrail();
    initAnimatedStats();
});

// Add this to the existing DOMContentLoaded event listener
// Replace the existing DOMContentLoaded function with:

document.addEventListener('DOMContentLoaded', function() {
    initCustomCursor();
    initParticles();
    initCountdown();
    initSmoothScroll();
    initScrollAnimations();
    initTiltEffect();
    initMobileMenu();
    initParallaxEffect();
    initRobotHover();
    
    // New features
    setTimeout(() => {
        initBackToTop();
        initLoadingScreen();
        initFloatingRegisterBtn();
        initNotificationToast();
        initScrollProgress();
        initParticleTrail();
        initAnimatedStats();
    }, 100);
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // 'R' key for registration
    if (e.key === 'r' || e.key === 'R') {
        window.open('https://forms.gle/9bEoGi7VZYntqfgS7', '_blank');
    }
    
    // Escape key to close notifications
    if (e.key === 'Escape') {
        const toast = document.querySelector('.notification-toast');
        if (toast && toast.classList.contains('show')) {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 500);
        }
    }
    
    // Space bar to scroll to next section
    if (e.key === ' ' && !e.target.matches('input, textarea')) {
        e.preventDefault();
        const currentScroll = window.pageYOffset;
        const windowHeight = window.innerHeight;
        const nextScroll = Math.ceil(currentScroll / windowHeight) * windowHeight;
        
        window.scrollTo({
            top: nextScroll,
            behavior: 'smooth'
        });
    }
});

// Add network status indicator
window.addEventListener('online', () => {
    showStatusToast('You are back online!', 'success');
});

window.addEventListener('offline', () => {
    showStatusToast('You are offline. Some features may not work.', 'error');
});

function showStatusToast(message, type) {
    const toast = document.createElement('div');
    toast.className = `status-toast ${type}`;
    toast.innerHTML = `
        <div class="status-icon">
            <i class="fas fa-${type === 'success' ? 'wifi' : 'exclamation-triangle'}"></i>
        </div>
        <div class="status-message">${message}</div>
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// Add CSS for status toast
const statusToastCSS = `
.status-toast {
    position: fixed;
    top: 100px;
    right: 30px;
    background: rgba(30, 30, 30, 0.95);
    backdrop-filter: blur(10px);
    border-radius: 10px;
    padding: 15px 20px;
    display: flex;
    align-items: center;
    gap: 15px;
    transform: translateX(400px);
    opacity: 0;
    transition: all 0.3s ease;
    z-index: 1001;
    border: 1px solid;
}

.status-toast.success {
    border-color: rgba(46, 204, 113, 0.3);
}

.status-toast.error {
    border-color: rgba(231, 76, 60, 0.3);
}

.status-toast.show {
    transform: translateX(0);
    opacity: 1;
}

.status-icon {
    font-size: 20px;
}

.status-toast.success .status-icon {
    color: #2ecc71;
}

.status-toast.error .status-icon {
    color: #e74c3c;
}

.status-message {
    color: var(--text-secondary);
    font-size: 0.9rem;
}
`;

const style = document.createElement('style');
style.textContent = statusToastCSS;
document.head.appendChild(style);