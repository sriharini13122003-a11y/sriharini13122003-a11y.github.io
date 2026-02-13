// Custom Cursor
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Cursor Hover Effects
const interactive = document.querySelectorAll('.interactive, .interactive-card, a, button, input, textarea');
interactive.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

// Particle Generation
function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    for (let i = 0; i < 20; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 5 + 2 + 'px';
        p.style.width = size; p.style.height = size;
        p.style.left = Math.random() * 100 + 'vw';
        p.style.top = Math.random() * 100 + 'vh';
        p.style.animationDelay = Math.random() * 20 + 's';
        p.style.animationDuration = Math.random() * 20 + 20 + 's';
        container.appendChild(p);
    }
}
createParticles();

// Scroll Effects
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    const scrollBar = document.getElementById('scroll-bar');
    const backToTop = document.getElementById('back-to-top');

    // Navbar
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');

    // Scroll Progress
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    if (scrollBar) scrollBar.style.width = scrolled + "%";

    // Back to top
    if (window.scrollY > 500) backToTop.style.display = 'flex';
    else backToTop.style.display = 'none';

    // Skill Bars Animation
    animateSkillBars();
});

// Typing Effect
const typedTextSpan = document.getElementById('typed-text');
const roles = ["Web Developer", "Computer Science Graduate", "Python Enthusiast", "MSc Holder"];
let roleIndex = 0; let charIndex = 0;

function type() {
    if (charIndex < roles[roleIndex].length) {
        typedTextSpan.textContent += roles[roleIndex].charAt(charIndex);
        charIndex++; setTimeout(type, 100);
    } else setTimeout(erase, 2000);
}
function erase() {
    if (charIndex > 0) {
        typedTextSpan.textContent = roles[roleIndex].substring(0, charIndex - 1);
        charIndex--; setTimeout(erase, 50);
    } else {
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(type, 100);
    }
}
if (typedTextSpan) setTimeout(type, 1000);

// Skill Bars Animation Logic
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            bar.style.width = bar.getAttribute('data-width');
        }
    });
}

// Project Modals
const modalBtns = document.querySelectorAll('.open-modal');
const closeBtns = document.querySelectorAll('.close-modal');
const modals = document.querySelectorAll('.modal');

modalBtns.forEach(btn => {
    btn.onclick = () => {
        const modalId = btn.getAttribute('data-modal');
        document.getElementById(modalId).style.display = "block";
    }
});

closeBtns.forEach(btn => {
    btn.onclick = () => {
        btn.closest('.modal').style.display = "none";
    }
});

window.onclick = (event) => {
    modals.forEach(modal => {
        if (event.target == modal) modal.style.display = "none";
    });
}

// Testimonial Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.testimonial-slide');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');

function showSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    slides[index].classList.add('active');
}

if (nextBtn) {
    nextBtn.onclick = () => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
}

if (prevBtn) {
    prevBtn.onclick = () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }
}

// Card Mouse Glow
const cards = document.querySelectorAll('.interactive-card');
cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--y', `${e.clientY - rect.top}px`);
    });
});

// UX Toggles
const toggleCursorBtn = document.getElementById('toggle-cursor');
const toggleParticlesBtn = document.getElementById('toggle-particles');

if (toggleCursorBtn) {
    toggleCursorBtn.onclick = () => {
        document.body.classList.toggle('standard-cursor');
        const isStandard = document.body.classList.contains('standard-cursor');
        toggleCursorBtn.querySelector('span').innerText = isStandard ? "CUSTOM CURSOR" : "STANDARD CURSOR";
    };
}

if (toggleParticlesBtn) {
    toggleParticlesBtn.onclick = () => {
        const pContainer = document.getElementById('particles');
        if (pContainer.style.display === "none") {
            pContainer.style.display = "block";
            toggleParticlesBtn.querySelector('span').innerText = "REDUCE MOTION";
        } else {
            pContainer.style.display = "none";
            toggleParticlesBtn.querySelector('span').innerText = "ENABLE MOTION";
        }
    };
}

// Dashboard Simulation Logic
const trafficChart = document.getElementById('traffic-chart');
const logFeed = document.getElementById('log-feed');
const threatGauge = document.getElementById('threat-gauge');
const threatVal = document.getElementById('threat-val');
const simulateBtn = document.getElementById('simulate-attack');
const resetBtn = document.getElementById('reset-dashboard');
const statusDot = document.querySelector('.status-dot');
const statusText = document.querySelector('.status-indicator span');

// Generate initial traffic chart bars
if (trafficChart) {
    for (let i = 0; i < 40; i++) {
        const bar = document.createElement('div');
        bar.className = 'chart-bar';
        bar.style.height = '10%';
        trafficChart.appendChild(bar);
    }
}

function updateDashboard() {
    if (!trafficChart) return;
    const bars = document.querySelectorAll('.chart-bar');
    bars.forEach((bar, index) => {
        // Shift heights
        if (index < bars.length - 1) {
            bar.style.height = bars[index + 1].style.height;
        } else {
            // Random new height
            const isCritical = document.body.classList.contains('attack-mode');
            const h = isCritical ? Math.random() * 80 + 20 : Math.random() * 30 + 10;
            bar.style.height = h + '%';
            if (isCritical) bar.classList.add('active');
            else bar.classList.remove('active');
        }
    });

    // Update system stats
    document.getElementById('cpu-load').innerText = Math.floor(Math.random() * 20 + (document.body.classList.contains('attack-mode') ? 60 : 5)) + '%';
    document.getElementById('mem-load').innerText = Math.floor(Math.random() * 10 + 40) + '%';
}

function addLog(msg, isAlert = false) {
    if (!logFeed) return;
    const entry = document.createElement('div');
    entry.className = 'log-entry' + (isAlert ? ' alert' : '');
    const time = new Date().toLocaleTimeString();
    entry.innerHTML = `[${time}] ${isAlert ? 'WARNING: ' : ''}${msg}`;
    logFeed.prepend(entry);
    if (logFeed.children.length > 10) logFeed.lastChild.remove();
}

let dashboardInterval = setInterval(updateDashboard, 100);

// Attack Simulation
if (simulateBtn) {
    simulateBtn.onclick = () => {
        document.body.classList.add('attack-mode');
        simulateBtn.innerText = 'ATTACK DETECTED';
        simulateBtn.disabled = true;
        statusDot.classList.add('red');
        statusText.innerText = 'ATTACK IN PROGRESS';

        // Gauge jump
        threatGauge.style.strokeDashoffset = '20';
        threatGauge.classList.add('critical');
        threatVal.innerText = '92%';
        threatVal.style.color = '#e74c3c';

        addLog("DDoS Signature Detected! Port 80 under stress.", true);
        addLog("Possible brute-force from 192.168.1.45", true);
    };
}

if (resetBtn) {
    resetBtn.onclick = () => {
        document.body.classList.remove('attack-mode');
        simulateBtn.innerText = 'SIMULATE ATTACK';
        simulateBtn.disabled = false;
        statusDot.classList.remove('red');
        statusText.innerText = 'SYSTEM SECURE';

        threatGauge.style.strokeDashoffset = '125';
        threatGauge.classList.remove('critical');
        threatVal.innerText = '0%';
        threatVal.style.color = 'var(--text-primary)';

        addLog("Manual System Restore Initiated...");
        addLog("NIDS Firewall Resetting...");
        addLog("System Clear.");
    };
}

// Reveal Animations
const revealElements = document.querySelectorAll('.reveal');
function revealOnScroll() {
    revealElements.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) el.classList.add('active');
    });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Back to Top
document.getElementById('back-to-top').onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

// Contact Form
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.onsubmit = (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        btn.innerText = 'SENDING...'; btn.disabled = true;
        setTimeout(() => {
            alert('Message Sent Successfully!'); contactForm.reset();
            btn.innerText = 'SEND MESSAGE'; btn.disabled = false;
        }, 1500);
    }
}
