/* ============ НАВИГАЦИЯ ============ */
function nextScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(id);
    if (target) target.classList.add('active');
    window.scrollTo(0, 0);
}

/* ============ ПРОВЕРКА ОТВЕТА ============ */
function checkAnswer(btn, isCorrect) {
    if (isCorrect) {
        btn.classList.add('correct');
        const current = btn.closest('.screen');
        const nextBtn = current.querySelector('.nav-buttons button');
        if (nextBtn) nextBtn.style.display = 'inline-block';
        current.querySelectorAll('.answer-btn').forEach(b => b.disabled = true);
    } else {
        btn.classList.add('wrong');
        btn.disabled = true;
    }
}

/* ============ СПЕЦИАЛЬНЫЙ ОТВЕТ ПРО НАЧАЛЬНИКА ============ */
function checkBossAnswer(btn) {
    btn.classList.add('wrong');
    btn.disabled = true;

    const current = btn.closest('.screen');
    current.querySelectorAll('.answer-btn').forEach(b => b.disabled = true);

    showBossMessage();
}

function showBossMessage() {
    const overlay = document.createElement('div');
    overlay.className = 'boss-overlay';
    overlay.innerHTML = `
        <div class="boss-message">
            <h2>😳 Нам нужно перестать общаться</h2>
            <button class="btn-small" onclick="this.closest('.boss-overlay').remove()">Ладно, я пошутил</button>
        </div>
    `;
    document.body.appendChild(overlay);

    const nextBtn = document.getElementById('next2');
    if (nextBtn) nextBtn.style.display = 'inline-block';

    setTimeout(() => {
        if (overlay.parentNode) overlay.remove();
    }, 6000);
}

/* ============ ПОЛЗУНОК ВЕСЕЛЬЯ ============ */
function updateFun() {
    const val = document.getElementById('funSlider').value;
    const el = document.getElementById('funValue');
    if (val < 30) el.textContent = val + '% (мало, но засчитано 😏)';
    else if (val < 70) el.textContent = val + '% (норм, но можно больше)';
    else if (val < 100) el.textContent = val + '% (вот это по-нашему!)';
    else el.textContent = '100% и даже больше — МАКСИМУМ! 🔥';
}

/* ============ ТАЙМЕР НА ФИНАЛЕ ============ */
const TIMER_MINUTES = 30;
let timerStarted = false;

const finalObserver = new MutationObserver(() => {
    const finalScreen = document.getElementById('screen-final');
    if (finalScreen && finalScreen.classList.contains('active') && !timerStarted) {
        timerStarted = true;
        startTimer(TIMER_MINUTES * 60);
    }
});

window.addEventListener('DOMContentLoaded', () => {
    const finalScreen = document.getElementById('screen-final');
    if (finalScreen) {
        finalObserver.observe(finalScreen, { attributes: true, attributeFilter: ['class'] });
    }
});

function startTimer(totalSeconds) {
    const el = document.getElementById('timer');
    let remaining = totalSeconds;
    const tick = () => {
        const m = Math.floor(remaining / 60).toString().padStart(2, '0');
        const s = (remaining % 60).toString().padStart(2, '0');
        el.textContent = `${m}:${s}`;
        if (remaining <= 0) {
            el.textContent = 'ВЫХОДИ! 🎉';
            el.style.fontSize = '3em';
            return;
        }
        remaining--;
        setTimeout(tick, 1000);
    };
    tick();
}

/* ============ КОНФЕТТИ ============ */
const canvas = document.getElementById('confetti');
const ctx = canvas ? canvas.getContext('2d') : null;
let particles = [];

function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const colors = ['#ff416c', '#ff4b2b', '#f7b733', '#6dd5ed', '#764ba2', '#667eea', '#4caf50', '#ffd700', '#ec4899'];

function createParticle() {
    return {
        x: Math.random() * canvas.width,
        y: -20,
        size: Math.random() * 8 + 4,
        speedY: Math.random() * 2 + 1,
        speedX: Math.random() * 2 - 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.2
    };
}

if (canvas) {
    for (let i = 0; i < 80; i++) {
        const p = createParticle();
        p.y = Math.random() * canvas.height;
        particles.push(p);
    }

    const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.y += p.speedY;
            p.x += p.speedX;
            p.rotation += p.rotSpeed;
            if (p.y > canvas.height + 20) {
                p.y = -20;
                p.x = Math.random() * canvas.width;
            }
            if (p.x < -20) p.x = canvas.width;
            if (p.x > canvas.width + 20) p.x = 0;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
            ctx.restore();
        });
        requestAnimationFrame(animate);
    };
    animate();
}

/* ============ КАСТОМНЫЙ КУРСОР (только если есть мышь) ============ */
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');

const hasMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

if (cursor && cursorDot && hasMouse && !isTouch) {
    document.body.classList.add('custom-cursor-on');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    });

    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.18;
        cursorY += (mouseY - cursorY) * 0.18;
        cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) translate(-50%, -50%)`;
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    document.addEventListener('mouseover', (e) => {
        if (e.target.closest('button, input, a, .answer-btn, .gallery img')) {
            cursor.classList.add('hover');
        }
    });
    document.addEventListener('mouseout', (e) => {
        if (e.target.closest('button, input, a, .answer-btn, .gallery img')) {
            cursor.classList.remove('hover');
        }
    });

    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        cursorDot.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
        cursorDot.style.opacity = '1';
    });

} else {
    if (cursor) cursor.remove();
    if (cursorDot) cursorDot.remove();
}

/* ============ МАГНИТНЫЕ КНОПКИ (3D-tilt) — только для мыши ============ */
if (hasMouse && !isTouch) {
    document.querySelectorAll('.btn, .btn-small, .answer-btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;
            const dx = (x - cx) / cx;
            const dy = (y - cy) / cy;
            btn.style.transform = `perspective(600px) rotateX(${dy * -6}deg) rotateY(${dx * 6}deg) translateY(-3px) scale(1.02)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
}

/* ============ ПАРАЛЛАКС НА ФОНЕ (только мышь) ============ */
if (hasMouse && !isTouch) {
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        document.querySelectorAll('.blob').forEach((blob, i) => {
            const depth = (i + 1) * 15;
            blob.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
        });
    });
}