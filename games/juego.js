// ============================================================
// JUEGO "ATERRIZAJE LUNAR" - LÓGICA COMPLETA
// ============================================================

(function() {
    'use strict';

    // ---- DOM Elements ----
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const thrustBtn = document.getElementById('thrustBtn');
    const resetBtn = document.getElementById('resetGameBtn');
    const gameMessage = document.getElementById('gameMessage');
    const levelDisplay = document.getElementById('levelDisplay');
    const altitudeDisplay = document.getElementById('altitudeDisplay');
    const speedDisplay = document.getElementById('speedDisplay');
    const fuelFill = document.getElementById('fuelFill');
    const fuelDisplay = document.getElementById('fuelDisplay');
    const medalsDisplay = document.getElementById('medalsDisplay');
    const pointsDisplay = document.getElementById('pointsDisplay');

    // Overlays
    const instructionsOverlay = document.getElementById('instructionsOverlay');
    const instructionsTitle = document.getElementById('instructionsTitle');
    const instructionsContent = document.getElementById('instructionsContent');
    const startMissionBtn = document.getElementById('startMissionBtn');

    const questionOverlay = document.getElementById('questionOverlay');
    const questionText = document.getElementById('questionText');
    const optionsContainer = document.getElementById('optionsContainer');
    const feedbackMessage = document.getElementById('feedbackMessage');

    // ---- Estado del juego ----
    let animId = null;
    let gameRunning = false;
    let thrustActive = false;
    let gameOver = false;
    let win = false;
    let level = 1;
    const MAX_LEVEL = 4;
    let totalPoints = 0;
    let medals = [];
    let correctAnswers = 0;
    let levelCompleted = false;
    let missionStarted = false;

    // Variables físicas
    let x, y, vy, fuel;
    const THRUST_POWER = 0.28;
    const GRAVITY_BASE = 0.15;

    // Obstáculos, enemigos y partículas
    let asteroids = [];
    let boss = null;
    let bossBullets = [];
    let platformX = 0;
    let platformSpeed = 0;
    let particles = [];

    // Configuración por nivel
    const levels = [
        {
            planetName: '🌙 Luna',
            gravity: 0.15,
            targetWidth: 100,
            groundY: 380,
            wind: 0,
            color: '#2d3436',
            fuelMax: 100,
            safeSpeed: 2.0,
            asteroidCount: 0,
            asteroidSpeed: 0,
            boss: false,
            movingPlatform: false,
            instructions: {
                title: '🌙 Misión: Aterrizaje Lunar',
                objective: 'Aterriza suavemente en la plataforma.',
                dangers: 'Ninguno por ahora. ¡Practica tu control!',
                controls: 'Presiona <kbd>ESPACIO</kbd> o haz clic en <strong>"Propulsores"</strong> para frenar.'
            },
            question: {
                text: '¿Qué magnitud física mide la rapidez con que cambia la posición?',
                options: ['Velocidad', 'Aceleración', 'Fuerza', 'Trabajo'],
                correct: 0
            }
        },
        {
            planetName: '🪐 Asteroides',
            gravity: 0.20,
            targetWidth: 80,
            groundY: 375,
            wind: 0.1,
            color: '#3d3d3d',
            fuelMax: 90,
            safeSpeed: 1.8,
            asteroidCount: 8,
            asteroidSpeed: 1.5,
            boss: false,
            movingPlatform: false,
            instructions: {
                title: '🪐 Misión: Esquiva Asteroides',
                objective: 'Aterriza en la plataforma esquivando los asteroides.',
                dangers: '¡Los asteroides dañan tu nave y consumen combustible!',
                controls: 'Usa <kbd>ESPACIO</kbd> para propulsarte y esquivar.'
            },
            question: {
                text: 'Según la primera ley de Newton, un objeto en movimiento rectilíneo uniforme...',
                options: ['Mantiene su velocidad si no actúa una fuerza neta', 'Siempre acelera', 'Se detiene por inercia', 'Necesita una fuerza para moverse'],
                correct: 0
            }
        },
        {
            planetName: '🌪️ Tormenta Solar',
            gravity: 0.30,
            targetWidth: 60,
            groundY: 370,
            wind: 0.6,
            color: '#e67e22',
            fuelMax: 80,
            safeSpeed: 1.5,
            asteroidCount: 10,
            asteroidSpeed: 2.0,
            boss: false,
            movingPlatform: true,
            instructions: {
                title: '🌪️ Misión: Tormenta Solar',
                objective: 'Aterriza en la plataforma móvil con viento lateral.',
                dangers: 'Viento fuerte que desvía tu nave y asteroides.',
                controls: 'Compensa el viento con movimientos laterales.'
            },
            question: {
                text: 'La fuerza neta sobre un cuerpo es igual a la masa por la aceleración. Esta es la...',
                options: ['Primera ley de Newton', 'Segunda ley de Newton', 'Tercera ley de Newton', 'Ley de gravitación universal'],
                correct: 1
            }
        },
        {
            planetName: '👾 Jefe Final',
            gravity: 0.40,
            targetWidth: 45,
            groundY: 365,
            wind: 0.8,
            color: '#8e44ad',
            fuelMax: 70,
            safeSpeed: 1.2,
            asteroidCount: 12,
            asteroidSpeed: 2.5,
            boss: true,
            movingPlatform: true,
            instructions: {
                title: '👾 Misión: Enfrenta al Jefe',
                objective: 'Esquiva al jefe y sus disparos, luego aterriza.',
                dangers: 'El jefe dispara proyectiles. ¡No te dejes alcanzar!',
                controls: 'Mantén la calma y usa los propulsores con precisión.'
            },
            question: {
                text: 'Si un objeto cae libremente, su aceleración es constante e igual a...',
                options: ['9.8 m/s²', '0 m/s²', 'Depende de la masa', '10 m/s²'],
                correct: 0
            }
        }
    ];

    let config = levels[0];
    let windOffset = 0;
    let bossTimer = 0;
    let bossDirection = 1;
    let questionActive = false;
    let questionAnswered = false;

    // ---- Funciones auxiliares ----
    // ====== CAMBIO: se adapta al tamaño real del CSS ======
    function resizeCanvas() {
        const w = canvas.clientWidth || 600;
        const h = canvas.clientHeight || 380;
        canvas.width = w;
        canvas.height = h;
        // Reajustar posiciones si el canvas cambia de tamaño
        if (config) {
            if (platformX === 0) platformX = w / 2;
        }
    }

    // ---- Sistema de partículas ----
    function spawnParticles(x, y, color, count = 20) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * 2 * Math.PI;
            const speed = 1 + Math.random() * 3;
            particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 1,
                life: 30 + Math.random() * 30,
                maxLife: 30 + Math.random() * 30,
                size: 2 + Math.random() * 4,
                color: color || '#f9a825'
            });
        }
    }

    function updateParticles() {
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.05;
            p.life--;
            if (p.life <= 0) particles.splice(i, 1);
        }
    }

    function drawParticles() {
        particles.forEach(p => {
            const alpha = p.life / p.maxLife;
            ctx.globalAlpha = alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.globalAlpha = 1;
    }

    // ---- Instrucciones ----
    function showInstructions() {
        instructionsTitle.textContent = config.instructions.title;
        instructionsContent.innerHTML = `
            <p><strong>🎯 Objetivo:</strong> ${config.instructions.objective}</p>
            <p><strong>⚠️ Peligros:</strong> ${config.instructions.dangers}</p>
            <p><strong>🎮 Controles:</strong> ${config.instructions.controls}</p>
        `;
        instructionsOverlay.classList.add('active');
        missionStarted = false;
        gameRunning = false;
    }

    function hideInstructions() {
        instructionsOverlay.classList.remove('active');
        missionStarted = true;
        gameRunning = true;
        gameMessage.textContent = `🚀 ${config.planetName} - ¡Adelante!`;
        gameMessage.className = 'game-message info';
    }

    // ---- Preguntas ----
    function showQuestion() {
        if (questionActive || levelCompleted) return;
        const q = config.question;
        if (!q) return;

        questionActive = true;
        questionAnswered = false;
        questionOverlay.classList.add('active');
        questionText.textContent = q.text;
        optionsContainer.innerHTML = '';
        feedbackMessage.textContent = '';
        feedbackMessage.className = 'feedback';

        q.options.forEach((opt, index) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = `${String.fromCharCode(65 + index)}. ${opt}`;
            btn.dataset.index = index;
            btn.addEventListener('click', () => handleAnswer(index, q.correct));
            optionsContainer.appendChild(btn);
        });
    }

    function handleAnswer(selected, correct) {
        if (questionAnswered) return;
        questionAnswered = true;
        const btns = optionsContainer.querySelectorAll('.option-btn');
        btns.forEach((btn, idx) => {
            btn.disabled = true;
            if (idx === correct) btn.classList.add('correct');
            else if (idx === selected && idx !== correct) btn.classList.add('wrong');
        });

        if (selected === correct) {
            feedbackMessage.textContent = '✅ ¡Correcto! +20% combustible y +50 puntos.';
            feedbackMessage.className = 'feedback correct';
            fuel = Math.min(config.fuelMax, fuel + config.fuelMax * 0.2);
            totalPoints += 50;
            correctAnswers++;
            gameMessage.textContent = '🎉 ¡Respuesta correcta! Has ganado combustible extra.';
            gameMessage.className = 'game-message bonus';
        } else {
            feedbackMessage.textContent = `❌ Incorrecto. La respuesta correcta era ${String.fromCharCode(65 + correct)}. Pierdes 10% de combustible.`;
            feedbackMessage.className = 'feedback wrong';
            fuel = Math.max(0, fuel - config.fuelMax * 0.1);
            gameMessage.textContent = '😓 Respuesta incorrecta. Has perdido combustible.';
            gameMessage.className = 'game-message fail';
        }
        updateHUD();

        setTimeout(() => {
            questionOverlay.classList.remove('active');
            questionActive = false;
            if (fuel <= 0) {
                gameOver = true;
                gameRunning = false;
                gameMessage.textContent = '💥 ¡Te quedaste sin combustible!';
                gameMessage.className = 'game-message fail';
                thrustBtn.disabled = true;
            } else {
                showInstructions();
            }
        }, 1800);
    }

    // ---- Inicialización del nivel ----
    function resetGame(lvl = level) {
        config = levels[lvl - 1];
        if (!config) { level = 1; config = levels[0]; }
        const canvasW = canvas.width;
        x = canvasW / 2;
        y = 50;
        vy = 0;
        fuel = config.fuelMax;
        windOffset = 0;
        gameOver = false;
        win = false;
        thrustActive = false;
        levelCompleted = false;
        questionActive = false;
        questionAnswered = false;
        missionStarted = false;
        asteroids = [];
        bossBullets = [];
        boss = null;
        bossTimer = 0;
        platformX = canvasW / 2;
        platformSpeed = 0;
        particles = [];

        for (let i = 0; i < config.asteroidCount; i++) {
            asteroids.push({
                x: Math.random() * canvasW,
                y: 50 + Math.random() * 200,
                r: 8 + Math.random() * 14,
                speedX: (Math.random() - 0.5) * config.asteroidSpeed * 2,
                speedY: (Math.random() - 0.5) * config.asteroidSpeed * 0.5,
                color: `hsl(0, 0%, ${30 + Math.random() * 40}%)`
            });
        }

        if (config.boss) {
            boss = {
                x: canvasW / 2,
                y: 80,
                w: 40,
                h: 30,
                health: 3,
                maxHealth: 3,
                speed: 1.8
            };
            bossDirection = 1;
        }

        updateHUD();
        gameMessage.textContent = `🪐 ${config.planetName} - Prepara la misión`;
        gameMessage.className = 'game-message info';
        thrustBtn.disabled = false;
        if (animId) cancelAnimationFrame(animId);
        gameLoop();

        setTimeout(() => {
            showQuestion();
        }, 400);
    }

    // ---- HUD ----
    function updateHUD() {
        levelDisplay.textContent = level;
        altitudeDisplay.textContent = Math.max(0, Math.round((config.groundY - y) * 10) / 10) + ' m';
        speedDisplay.textContent = vy.toFixed(1) + ' m/s';
        const fuelPercent = Math.max(0, (fuel / config.fuelMax) * 100);
        fuelFill.style.width = fuelPercent + '%';
        fuelDisplay.textContent = Math.round(fuelPercent) + '%';
        medalsDisplay.textContent = medals.length > 0 ? medals.join(' ') : '🌙';
        pointsDisplay.textContent = totalPoints;
        if (Math.abs(vy) > config.safeSpeed * 1.5) {
            speedDisplay.style.color = '#ff4757';
        } else if (Math.abs(vy) > config.safeSpeed) {
            speedDisplay.style.color = '#feca57';
        } else {
            speedDisplay.style.color = '#2ed573';
        }
    }

    // ---- Física ----
    function updatePhysics() {
        if (!gameRunning || gameOver || win || questionActive || !missionStarted) return;

        const gravity = config.gravity;
        const wind = config.wind;
        const canvasW = canvas.width;

        vy += gravity;
        if (thrustActive && fuel > 0) {
            vy -= THRUST_POWER;
            fuel -= 0.5;
            if (fuel < 0) fuel = 0;
            spawnParticles(x, y + 10, '#ff6b6b', 2);
        }
        if (wind > 0) {
            windOffset += (Math.random() - 0.5) * 0.2;
            windOffset = Math.max(-3, Math.min(3, windOffset));
            x += wind * 0.3 + windOffset * 0.05;
        }
        if (config.movingPlatform) {
            platformSpeed = (Math.random() - 0.5) * 1.8;
            platformX += platformSpeed;
            if (platformX < 40 + config.targetWidth / 2) platformX = 40 + config.targetWidth / 2;
            if (platformX > canvasW - 40 - config.targetWidth / 2) platformX = canvasW - 40 - config.targetWidth / 2;
        } else {
            platformX = canvasW / 2;
        }

        y += vy;
        if (x < 20) x = 20;
        if (x > canvasW - 20) x = canvasW - 20;

        // Colisiones con asteroides
        for (let i = asteroids.length - 1; i >= 0; i--) {
            const a = asteroids[i];
            a.x += a.speedX;
            a.y += a.speedY;
            if (a.x < 0 || a.x > canvasW) a.speedX *= -1;
            if (a.y < 0 || a.y > config.groundY - 20) a.speedY *= -1;
            const dx = x - a.x;
            const dy = (y - 15) - a.y;
            if (Math.sqrt(dx * dx + dy * dy) < a.r + 12) {
                fuel -= 20;
                if (fuel < 0) fuel = 0;
                spawnParticles(a.x, a.y, '#ff6b6b', 30);
                asteroids.splice(i, 1);
                if (fuel <= 0) {
                    gameOver = true;
                    gameRunning = false;
                    gameMessage.textContent = '💥 ¡Sin combustible! Has chocado con un asteroide.';
                    gameMessage.className = 'game-message fail';
                    thrustBtn.disabled = true;
                    spawnParticles(x, y, '#ff0000', 50);
                    return;
                }
                updateHUD();
            }
        }

        // Jefe
        if (boss) {
            bossTimer++;
            boss.y += bossDirection * boss.speed;
            if (boss.y < 60 || boss.y > 150) bossDirection *= -1;
            if (bossTimer % 80 === 0) {
                bossBullets.push({
                    x: boss.x,
                    y: boss.y + 15,
                    w: 8,
                    h: 8,
                    speedY: 2.8,
                    speedX: (Math.random() - 0.5) * 1.8
                });
            }
        }

        // Balas del jefe
        for (let i = bossBullets.length - 1; i >= 0; i--) {
            const b = bossBullets[i];
            b.x += b.speedX;
            b.y += b.speedY;
            if (b.y > config.groundY || b.x < 0 || b.x > canvasW) {
                bossBullets.splice(i, 1);
                continue;
            }
            const dx = x - b.x;
            const dy = (y - 15) - b.y;
            if (Math.abs(dx) < 12 && Math.abs(dy) < 12) {
                fuel -= 30;
                if (fuel < 0) fuel = 0;
                spawnParticles(b.x, b.y, '#ff6b6b', 20);
                bossBullets.splice(i, 1);
                if (fuel <= 0) {
                    gameOver = true;
                    gameRunning = false;
                    gameMessage.textContent = '💥 ¡Impacto de proyectil!';
                    gameMessage.className = 'game-message fail';
                    thrustBtn.disabled = true;
                    spawnParticles(x, y, '#ff0000', 50);
                    return;
                }
                updateHUD();
            }
        }

        // Aterrizaje
        if (y >= config.groundY) {
            y = config.groundY;
            const targetX = platformX;
            const halfTarget = config.targetWidth / 2;
            const distToTarget = Math.abs(x - targetX);
            if (distToTarget <= halfTarget) {
                if (Math.abs(vy) <= config.safeSpeed) {
                    win = true;
                    gameRunning = false;
                    const bonus = Math.round((fuel / config.fuelMax) * 50);
                    const pts = 100 + bonus + (level === 4 ? 200 : 0);
                    totalPoints += pts;
                    const medalEmojis = ['🥉', '🥈', '🥇', '👾'];
                    medals.push(medalEmojis[level - 1] || '⭐');
                    spawnParticles(x, config.groundY, '#2ed573', 60);
                    gameMessage.textContent = `🎉 ¡NIVEL ${level} COMPLETADO! +${pts} pts`;
                    gameMessage.className = 'game-message success';
                    thrustBtn.disabled = true;
                    updateHUD();
                    if (level < MAX_LEVEL) {
                        setTimeout(() => {
                            level++;
                            resetGame(level);
                        }, 2500);
                    } else {
                        gameMessage.textContent = '🏆 ¡HAS COMPLETADO TODOS LOS NIVELES! Eres un gran piloto. 🏆';
                    }
                    return;
                } else {
                    gameOver = true;
                    gameRunning = false;
                    gameMessage.textContent = `💥 ¡CHOQUE! Velocidad: ${vy.toFixed(2)} m/s (Máx: ${config.safeSpeed})`;
                    gameMessage.className = 'game-message fail';
                    thrustBtn.disabled = true;
                    spawnParticles(x, config.groundY, '#ff4757', 50);
                    return;
                }
            } else {
                gameOver = true;
                gameRunning = false;
                gameMessage.textContent = `❌ ¡Caíste fuera de la plataforma!`;
                gameMessage.className = 'game-message fail';
                thrustBtn.disabled = true;
                spawnParticles(x, config.groundY, '#ff4757', 40);
                return;
            }
        }
        if (fuel <= 0 && y < config.groundY) fuel = 0;
        updateHUD();
        updateParticles();
    }

    // ---- Dibujo ----
    function draw() {
        const canvasW = canvas.width;
        const canvasH = canvas.height;

        // Fondo
        const grad = ctx.createLinearGradient(0, 0, 0, canvasH);
        grad.addColorStop(0, '#0a0f1a');
        grad.addColorStop(0.6, '#1a1a2e');
        grad.addColorStop(1, '#16213e');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvasW, canvasH);

        // Estrellas
        if (!draw._stars) {
            draw._stars = [];
            for (let i = 0; i < 120; i++) {
                draw._stars.push({
                    x: Math.random() * canvasW,
                    y: Math.random() * canvasH * 0.75,
                    r: Math.random() * 2 + 0.5,
                    a: Math.random() * 0.8 + 0.2
                });
            }
        }
        ctx.fillStyle = '#fff';
        draw._stars.forEach(s => {
            ctx.globalAlpha = s.a;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.globalAlpha = 1;

        // Suelo
        ctx.fillStyle = config.color;
        ctx.fillRect(0, config.groundY, canvasW, canvasH - config.groundY);
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.fillRect(0, config.groundY - 2, canvasW, 4);

        // Plataforma
        const targetX = platformX;
        const halfTarget = config.targetWidth / 2;
        ctx.shadowColor = '#2ed573';
        ctx.shadowBlur = 25;
        ctx.fillStyle = '#2ed573';
        ctx.fillRect(targetX - halfTarget, config.groundY - 8, config.targetWidth, 8);
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#feca57';
        ctx.fillRect(targetX - halfTarget, config.groundY - 12, 6, 12);
        ctx.fillRect(targetX + halfTarget - 6, config.groundY - 12, 6, 12);
        const blink = Math.sin(Date.now() / 300) > 0;
        if (blink) {
            ctx.fillStyle = '#ff6b6b';
            ctx.shadowBlur = 15;
            ctx.shadowColor = '#ff6b6b';
            ctx.fillRect(targetX - halfTarget + 8, config.groundY - 4, 4, 4);
            ctx.fillRect(targetX + halfTarget - 12, config.groundY - 4, 4, 4);
            ctx.shadowBlur = 0;
        }

        // Asteroides
        asteroids.forEach(a => {
            ctx.shadowBlur = 10;
            ctx.shadowColor = 'rgba(0,0,0,0.5)';
            ctx.fillStyle = a.color;
            ctx.beginPath();
            ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        });

        // Jefe
        if (boss) {
            ctx.shadowBlur = 20;
            ctx.shadowColor = '#ff0000';
            ctx.fillStyle = '#ff3333';
            ctx.fillRect(boss.x - boss.w / 2, boss.y - boss.h / 2, boss.w, boss.h);
            ctx.fillStyle = '#ffaa00';
            ctx.fillRect(boss.x - 10, boss.y - 15, 20, 5);
            ctx.fillRect(boss.x - 5, boss.y - 25, 10, 10);
            ctx.fillStyle = '#333';
            ctx.fillRect(boss.x - 30, boss.y - boss.h / 2 - 12, 60, 6);
            ctx.fillStyle = '#ff0000';
            ctx.fillRect(boss.x - 30, boss.y - boss.h / 2 - 12, (boss.health / boss.maxHealth) * 60, 6);
            ctx.shadowBlur = 0;
            bossBullets.forEach(b => {
                ctx.fillStyle = '#ff6b6b';
                ctx.shadowBlur = 15;
                ctx.shadowColor = '#ff6b6b';
                ctx.fillRect(b.x - b.w / 2, b.y - b.h / 2, b.w, b.h);
                ctx.shadowBlur = 0;
            });
        }

        // Nave
        const shipX = x;
        const shipY = y - 15;
        if (thrustActive && fuel > 0 && !gameOver && !win) {
            ctx.shadowBlur = 40;
            ctx.shadowColor = '#ff6b6b';
            ctx.fillStyle = 'rgba(255, 107, 107, 0.6)';
            ctx.beginPath();
            ctx.moveTo(shipX - 12, shipY + 12);
            ctx.lineTo(shipX, shipY + 28 + Math.random() * 8);
            ctx.lineTo(shipX + 12, shipY + 12);
            ctx.fill();
            ctx.shadowBlur = 0;
        }
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(255,255,255,0.2)';
        ctx.fillStyle = '#dfe6e9';
        ctx.beginPath();
        ctx.moveTo(shipX, shipY - 18);
        ctx.lineTo(shipX - 16, shipY + 10);
        ctx.lineTo(shipX + 16, shipY + 10);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#b2bec3';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#74b9ff';
        ctx.beginPath();
        ctx.arc(shipX, shipY - 6, 8, 0, Math.PI);
        ctx.fill();
        ctx.fillStyle = '#fdcb6e';
        ctx.fillRect(shipX - 4, shipY + 4, 8, 4);
        ctx.strokeStyle = '#636e72';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(shipX - 12, shipY + 10);
        ctx.lineTo(shipX - 18, shipY + 18);
        ctx.moveTo(shipX + 12, shipY + 10);
        ctx.lineTo(shipX + 18, shipY + 18);
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Partículas
        drawParticles();

        // Mensajes en pantalla
        if (fuel <= 0 && !gameOver && !win && y < config.groundY) {
            ctx.fillStyle = '#ff4757';
            ctx.font = 'bold 18px monospace';
            ctx.fillText('⛽ ¡SIN COMBUSTIBLE!', canvasW / 2 - 100, 60);
        }
        if (config.wind > 0) {
            ctx.fillStyle = 'rgba(255,255,255,0.2)';
            ctx.font = '14px sans-serif';
            ctx.fillText('🌬️ Viento lateral', 20, 30);
        }
        if (boss) {
            ctx.fillStyle = '#ff4444';
            ctx.font = 'bold 14px sans-serif';
            ctx.fillText('👾 JEFE', canvasW - 100, 30);
        }
    }

    // ---- Bucle del juego ----
    function gameLoop() {
        if (!gameRunning && !gameOver && !win) {
            draw();
            animId = requestAnimationFrame(gameLoop);
            return;
        }
        if (!gameOver && !win && !questionActive) updatePhysics();
        draw();
        animId = requestAnimationFrame(gameLoop);
    }

    // ---- Inicio ----
    function startGame() {
        if (animId) cancelAnimationFrame(animId);
        if (canvas.width === 0) canvas.width = 600;
        if (canvas.height === 0) canvas.height = 380;
        level = 1;
        totalPoints = 0;
        medals = [];
        correctAnswers = 0;
        resetGame(1);
    }

    // ---- Event Listeners ----
    window.addEventListener('load', () => {
        resizeCanvas();
        startGame();
    });
    window.addEventListener('resize', resizeCanvas);

    document.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Space') {
            e.preventDefault();
            if (!gameOver && !win && gameRunning && !questionActive && missionStarted) {
                thrustActive = true;
                thrustBtn.style.transform = 'scale(0.95)';
            }
        }
    });
    document.addEventListener('keyup', (e) => {
        if (e.key === ' ' || e.key === 'Space') {
            e.preventDefault();
            thrustActive = false;
            thrustBtn.style.transform = 'scale(1)';
        }
    });

    thrustBtn.addEventListener('mousedown', () => {
        if (!gameOver && !win && gameRunning && !questionActive && missionStarted) {
            thrustActive = true;
            thrustBtn.style.transform = 'scale(0.95)';
        }
    });
    thrustBtn.addEventListener('mouseup', () => {
        thrustActive = false;
        thrustBtn.style.transform = 'scale(1)';
    });
    thrustBtn.addEventListener('mouseleave', () => {
        thrustActive = false;
        thrustBtn.style.transform = 'scale(1)';
    });
    thrustBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        if (!gameOver && !win && gameRunning && !questionActive && missionStarted) thrustActive = true;
    });
    thrustBtn.addEventListener('touchend', (e) => {
        e.preventDefault();
        thrustActive = false;
    });

    resetBtn.addEventListener('click', () => {
        if (gameOver || win || !gameRunning) resetGame(level);
        else resetGame(level);
    });

    startMissionBtn.addEventListener('click', hideInstructions);

    console.log('🚀 Juego Aterrizaje Lunar cargado correctamente');
})();