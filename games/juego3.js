// ============================================================
// JUEGO "SIMULADOR DE MOVIMIENTO" - CINEMÁTICA INTERACTIVA
// ============================================================

(function() {
    'use strict';

    // ---- DOM ----
    const pantallaInicio       = document.getElementById('pantalla3Inicio');
    const pantallaJuego        = document.getElementById('pantalla3Juego');
    const pantallaCompletado   = document.getElementById('pantalla3NivelCompletado');
    const pantallaGameOver     = document.getElementById('pantalla3GameOver');
    const pantallaFinal        = document.getElementById('pantalla3Final');

    const btnComenzar    = document.getElementById('btnComenzar3');
    const btnContinuar   = document.getElementById('btnContinuar3');
    const btnReintentar  = document.getElementById('btnReintentar3');
    const btnReiniciar   = document.getElementById('btnReiniciar3');
    const btnVolver      = document.getElementById('btnVolver3');

    const canvas = document.getElementById('canvas3');
    const ctx = canvas.getContext('2d');

    const nivel3El       = document.getElementById('nivel3');
    const velocidad3El   = document.getElementById('velocidad3');
    const aceleracion3El = document.getElementById('aceleracion3');
    const distancia3El   = document.getElementById('distancia3');
    const tiempo3El      = document.getElementById('tiempo3');
    const puntos3El      = document.getElementById('puntos3');
    const objetivoTexto3El = document.getElementById('objetivoTexto3');
    const completado3StatsEl = document.getElementById('completado3Stats');
    const gameover3RazonEl = document.getElementById('gameover3Razon');
    const puntaje3FinalEl = document.getElementById('puntaje3Final');

    const btnAcelerar        = document.getElementById('btnAcelerar3');
    const btnFrenar          = document.getElementById('btnFrenar3');
    const btnFrenoEmergencia = document.getElementById('btnFrenoEmergencia3');

    const modalPregunta       = document.getElementById('modal3Pregunta');
    const pregunta3TextoEl    = document.getElementById('pregunta3Texto');
    const opciones3Container  = document.getElementById('opciones3Container');
    const feedback3El         = document.getElementById('feedback3');

    // ---- Estado global ----
    let nivelIndex = 0;
    let puntos = 0;
    let juegoActivo = false;
    let animId = null;
    let esperandoPregunta = false;
    let ultimoTimestamp = 0;
    let finalizado = false;

    // ---- Constantes físicas ----
    const ACEL              = 8;    // m/s² al acelerar
    const FRENO             = 14;   // m/s² al frenar
    const FRENO_EMERGENCIA  = 25;   // m/s² con freno de emergencia
    const ROZAMIENTO        = 1.0;  // desaceleración natural
    const V_MAX_GLOBAL      = 150;  // límite duro
    const PX_PER_M          = 2.2;  // escala del mundo

    // ---- Jugador ----
    const jugador = { x: 0, v: 0, a: 0 };
    let controles = { acelerar: false, frenar: false, emergencia: false };

    // ---- Nivel actual ----
    let config = null;
    let tiempo = 0;
    let cameraX = 0;
    let obstaculos = [];

    // ============================================================
    // DEFINICIÓN DE NIVELES
    // ============================================================
    const niveles = [
        // -------- NIVEL 1: MRU --------
        {
            nombre: 'Túnel 1: MRU',
            objetivoTexto: '🎯 Llega a la meta (400 m) con velocidad ≥ 20 m/s',
            longitud: 400,
            limiteGlobal: 80,
            meta: 400,
            zonaLimite: null,
            obstaculos: [],
            tiempoMax: 30,
            condicionVictoria: (j) => j.x >= 400 && j.v >= 20,
            razonFallo: (j, t) => {
                if (t > 30) return '⏱️ ¡Se acabó el tiempo!';
                return null;
            },
            pregunta: {
                texto: '¿Qué significa que un objeto tenga Movimiento Rectilíneo Uniforme (MRU)?',
                opciones: [
                    'Se mueve con velocidad constante en línea recta',
                    'Aumenta su velocidad constantemente',
                    'Se mueve en círculos',
                    'Cambia de dirección todo el tiempo'
                ],
                correcta: 0
            }
        },
        // -------- NIVEL 2: LÍMITE DE VELOCIDAD --------
        {
            nombre: 'Túnel 2: Límite de Velocidad',
            objetivoTexto: '🎯 Llega a la meta (500 m) sin superar 50 m/s',
            longitud: 500,
            limiteGlobal: 50,
            meta: 500,
            zonaLimite: null,
            obstaculos: [],
            tiempoMax: 40,
            condicionVictoria: (j) => j.x >= 500,
            razonFallo: (j, t) => {
                if (j.v > 50.5) return '🚨 ¡Superaste el límite de 50 m/s!';
                if (t > 40) return '⏱️ ¡Se acabó el tiempo!';
                return null;
            },
            pregunta: {
                texto: 'La aceleración se define como:',
                opciones: [
                    'El cambio de posición en el tiempo',
                    'El cambio de velocidad en el tiempo',
                    'La fuerza por la masa',
                    'La distancia recorrida'
                ],
                correcta: 1
            }
        },
        // -------- NIVEL 3: ZONA RESTRINGIDA --------
        {
            nombre: 'Túnel 3: Zona Restringida',
            objetivoTexto: '🎯 No superes 25 m/s entre 200-350 m · Llega a 600 m',
            longitud: 600,
            limiteGlobal: 70,
            meta: 600,
            zonaLimite: { xStart: 200, xEnd: 350, maxSpeed: 25 },
            obstaculos: [],
            tiempoMax: 45,
            condicionVictoria: (j) => j.x >= 600,
            razonFallo: (j, t) => {
                if (j.x > 200 && j.x < 350 && j.v > 25.5) return '🚨 ¡Superaste 25 m/s en zona restringida!';
                if (j.v > 70.5) return '🚨 ¡Superaste el límite global de 70 m/s!';
                if (t > 45) return '⏱️ ¡Se acabó el tiempo!';
                return null;
            },
            pregunta: {
                texto: 'Si un auto acelera a 3 m/s² desde el reposo, ¿qué velocidad tendrá a los 5 s?',
                opciones: ['8 m/s', '15 m/s', '5 m/s', '3 m/s'],
                correcta: 1
            }
        },
        // -------- NIVEL 4: FRENADO PRECISO --------
        {
            nombre: 'Túnel 4: Frenado Preciso',
            objetivoTexto: '🎯 Detente en la meta (500 m) con v ≤ 3 m/s',
            longitud: 500,
            limiteGlobal: 70,
            meta: 500,
            zonaLimite: null,
            obstaculos: [],
            tiempoMax: 40,
            condicionVictoria: (j) => j.x >= 500 && j.v <= 3,
            razonFallo: (j, t) => {
                if (j.x > 500 && j.v > 3) return '💥 ¡Pasaste la meta demasiado rápido!';
                if (t > 40) return '⏱️ ¡Se acabó el tiempo!';
                return null;
            },
            pregunta: {
                texto: 'La distancia recorrida con aceleración constante se calcula con:',
                opciones: ['d = v · t', 'd = v₀·t + ½·a·t²', 'd = a · t', 'd = v²/t'],
                correcta: 1
            }
        },
        // -------- NIVEL 5: DESAFÍO FINAL --------
        {
            nombre: 'Túnel 5: Desafío Final',
            objetivoTexto: '🎯 Llega a 700 m con v ≤ 5 m/s · Respeta zonas y esquiva obstáculos',
            longitud: 700,
            limiteGlobal: 60,
            meta: 700,
            zonaLimite: { xStart: 250, xEnd: 400, maxSpeed: 20 },
            obstaculos: [
                { x: 150, w: 30 },
                { x: 500, w: 30 },
                { x: 620, w: 30 }
            ],
            tiempoMax: 60,
            condicionVictoria: (j) => j.x >= 700 && j.v <= 5,
            razonFallo: (j, t) => {
                if (j.x > 250 && j.x < 400 && j.v > 20.5) return '🚨 ¡Superaste 20 m/s en zona restringida!';
                if (j.v > 60.5) return '🚨 ¡Superaste el límite global de 60 m/s!';
                if (j.x > 700 && j.v > 5) return '💥 ¡Pasaste la meta demasiado rápido!';
                if (t > 60) return '⏱️ ¡Se acabó el tiempo!';
                return null;
            },
            pregunta: {
                texto: '¿Cuál es la unidad de la aceleración en el Sistema Internacional?',
                opciones: ['m/s', 'm/s²', 'm', 'kg·m/s²'],
                correcta: 1
            }
        }
    ];

    // ============================================================
    // UTILIDADES
    // ============================================================
    function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const w = Math.floor(rect.width);
        const h = Math.floor(rect.height);
        if (w > 0 && h > 0) {
            canvas.width = w;
            canvas.height = h;
        } else {
            canvas.width = 800;
            canvas.height = 380;
        }
    }

    function mostrarPantalla(pantalla) {
        document.querySelectorAll('.pantalla3').forEach(p => p.classList.remove('activa'));
        if (pantalla) pantalla.classList.add('activa');
    }

    // ============================================================
    // CARGA DE NIVEL
    // ============================================================
    function cargarNivel(index) {
        nivelIndex = index;
        config = niveles[index];
        obstaculos = config.obstaculos.map(o => ({ ...o, activo: true }));

        // Reset jugador
        jugador.x = 0;
        jugador.v = 0;
        jugador.a = 0;
        tiempo = 0;
        cameraX = 0;
        finalizado = false;
        controles.acelerar = false;
        controles.frenar = false;
        controles.emergencia = false;

        // HUD
        nivel3El.textContent = (index + 1);
        objetivoTexto3El.textContent = config.objetivoTexto;
        puntos3El.textContent = puntos;
        actualizarHUD();

        mostrarPantalla(pantallaJuego);

        // Esperar al layout para ajustar el canvas, luego mostrar la pregunta
        requestAnimationFrame(() => {
            resizeCanvas();
            esperandoPregunta = true;
            juegoActivo = false;
            mostrarPregunta(config.pregunta);
        });
    }

    function iniciarJuegoNivel() {
        juegoActivo = true;
        esperandoPregunta = false;
        ultimoTimestamp = performance.now();
        if (animId) cancelAnimationFrame(animId);
        animId = requestAnimationFrame(gameLoop);
    }

    // ============================================================
    // PREGUNTAS
    // ============================================================
    function mostrarPregunta(pregunta) {
        pregunta3TextoEl.textContent = pregunta.texto;
        opciones3Container.innerHTML = '';
        feedback3El.textContent = '';
        feedback3El.className = 'feedback3';

        pregunta.opciones.forEach((op, i) => {
            const btn = document.createElement('button');
            btn.className = 'opcion3-btn';
            btn.textContent = `${String.fromCharCode(65 + i)}. ${op}`;
            btn.addEventListener('click', () => responderPregunta(i, pregunta.correcta));
            opciones3Container.appendChild(btn);
        });

        modalPregunta.classList.add('activo');
    }

    function responderPregunta(seleccionada, correcta) {
        const btns = opciones3Container.querySelectorAll('.opcion3-btn');
        btns.forEach((btn, i) => {
            btn.disabled = true;
            if (i === correcta) btn.classList.add('correcta');
            else if (i === seleccionada) btn.classList.add('incorrecta');
        });

        if (seleccionada === correcta) {
            puntos += 50;
            feedback3El.textContent = '✅ ¡Correcto! +50 puntos';
            feedback3El.className = 'feedback3 correcto';
        } else {
            feedback3El.textContent = '❌ Incorrecto. +0 puntos';
            feedback3El.className = 'feedback3 incorrecto';
        }
        puntos3El.textContent = puntos;

        setTimeout(() => {
            modalPregunta.classList.remove('activo');
            iniciarJuegoNivel();
        }, 1500);
    }

    // ============================================================
    // FÍSICA
    // ============================================================
    function actualizarFisica(dt) {
        // Determinar aceleración
        let a = 0;
        if (controles.emergencia) {
            a = -FRENO_EMERGENCIA;
        } else if (controles.acelerar && !controles.frenar) {
            a = ACEL;
        } else if (controles.frenar && !controles.acelerar) {
            a = -FRENO;
        } else {
            // Rozamiento natural
            if (jugador.v > 0) a = -ROZAMIENTO;
            else if (jugador.v < 0) a = ROZAMIENTO;
        }

        if (jugador.v >= V_MAX_GLOBAL && a > 0) a = 0;

        jugador.a = a;

        // Integración
        jugador.v += a * dt;
        if (jugador.v < 0) jugador.v = 0;
        if (jugador.v > V_MAX_GLOBAL) jugador.v = V_MAX_GLOBAL;

        jugador.x += jugador.v * dt;
        tiempo += dt;

        // Cámara suave
        const viewportM = canvas.width / PX_PER_M;
        const objetivoCam = jugador.x - viewportM * 0.3;
        cameraX += (objetivoCam - cameraX) * 0.15;
        if (cameraX < 0) cameraX = 0;

        // Colisiones con obstáculos (nivel 5)
        for (const obs of obstaculos) {
            if (!obs.activo) continue;
            if (Math.abs(jugador.x - obs.x) < 12 && jugador.v > 10) {
                obs.activo = false;
                gameOver('💥 ¡Chocaste con un obstáculo a alta velocidad!');
                return;
            }
        }

        if (finalizado) return;

        // Verificar fin de nivel
        const razon = config.razonFallo(jugador, tiempo);
        if (razon) {
            gameOver(razon);
            return;
        }

        if (config.condicionVictoria(jugador, tiempo)) {
            victoria();
            return;
        }

        actualizarHUD();
    }

    function actualizarHUD() {
        velocidad3El.textContent = jugador.v.toFixed(1);
        aceleracion3El.textContent = jugador.a.toFixed(1);
        distancia3El.textContent = Math.round(jugador.x);
        tiempo3El.textContent = tiempo.toFixed(1);

        // Colores según velocidad
        velocidad3El.classList.remove('peligro', 'ok');
        if (config && config.zonaLimite &&
            jugador.x >= config.zonaLimite.xStart &&
            jugador.x <= config.zonaLimite.xEnd) {
            if (jugador.v > config.zonaLimite.maxSpeed) velocidad3El.classList.add('peligro');
            else velocidad3El.classList.add('ok');
        } else if (config && jugador.v > config.limiteGlobal * 0.95) {
            velocidad3El.classList.add('peligro');
        }
    }

    // ============================================================
    // DIBUJO
    // ============================================================
    function dibujar() {
        const W = canvas.width;
        const H = canvas.height;

        // Fondo
        const grad = ctx.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, '#0a1220');
        grad.addColorStop(0.5, '#0d1b2e');
        grad.addColorStop(1, '#0a1220');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        // Estrellas
        if (!dibujar._stars) {
            dibujar._stars = [];
            for (let i = 0; i < 100; i++) {
                dibujar._stars.push({
                    x: Math.random(),
                    y: Math.random(),
                    s: Math.random() * 1.5 + 0.3,
                    a: Math.random() * 0.7 + 0.2
                });
            }
        }
        dibujar._stars.forEach(s => {
            ctx.globalAlpha = s.a;
            ctx.fillStyle = '#fff';
            ctx.fillRect(s.x * W, s.y * H * 0.6, s.s, s.s);
        });
        ctx.globalAlpha = 1;

        // Pista
        const pistaY = H * 0.7;
        const pistaH = H * 0.25;

        ctx.fillStyle = '#1a2738';
        ctx.fillRect(0, pistaY, W, pistaH);

        // Línea central discontinua
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.lineWidth = 2;
        ctx.setLineDash([20, 15]);
        ctx.beginPath();
        ctx.moveTo(0, pistaY + pistaH * 0.5);
        ctx.lineTo(W, pistaY + pistaH * 0.5);
        ctx.stroke();
        ctx.setLineDash([]);

        // Marcadores de distancia cada 50 m
        const startM = Math.floor(cameraX / 50) * 50;
        const endM = cameraX + W / PX_PER_M;
        ctx.font = '11px sans-serif';
        ctx.textAlign = 'center';
        for (let m = startM; m <= endM; m += 50) {
            const px = (m - cameraX) * PX_PER_M;
            if (px < -30 || px > W + 30) continue;
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(px, pistaY);
            ctx.lineTo(px, pistaY + pistaH);
            ctx.stroke();
            ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
            ctx.fillText(m + 'm', px, pistaY + pistaH + 15);
        }

        // Zona de límite
        if (config && config.zonaLimite) {
            const zStartPx = (config.zonaLimite.xStart - cameraX) * PX_PER_M;
            const zEndPx = (config.zonaLimite.xEnd - cameraX) * PX_PER_M;
            if (zEndPx > 0 && zStartPx < W) {
                ctx.fillStyle = 'rgba(255, 152, 0, 0.2)';
                ctx.fillRect(zStartPx, pistaY, zEndPx - zStartPx, pistaH);

                ctx.fillStyle = '#ff9800';
                ctx.fillRect(zStartPx - 3, pistaY, 6, pistaH);
                ctx.fillRect(zEndPx - 3, pistaY, 6, pistaH);

                ctx.fillStyle = '#ffb74d';
                ctx.font = 'bold 12px sans-serif';
                ctx.textAlign = 'center';
                const midX = (zStartPx + zEndPx) / 2;
                if (midX > 0 && midX < W) {
                    ctx.fillText('⚠️ ZONA: máx ' + config.zonaLimite.maxSpeed + ' m/s', midX, pistaY - 12);
                }
                ctx.textAlign = 'left';
            }
        }

        // Obstáculos
        obstaculos.forEach(obs => {
            if (!obs.activo) return;
            const px = (obs.x - cameraX) * PX_PER_M;
            if (px < -40 || px > W + 40) return;

            ctx.fillStyle = '#ff5252';
            ctx.beginPath();
            ctx.moveTo(px, pistaY + pistaH * 0.75);
            ctx.lineTo(px - 15, pistaY + pistaH * 0.3);
            ctx.lineTo(px + 15, pistaY + pistaH * 0.3);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.moveTo(px - 6, pistaY + pistaH * 0.55);
            ctx.lineTo(px + 6, pistaY + pistaH * 0.55);
            ctx.lineTo(px + 3, pistaY + pistaH * 0.45);
            ctx.lineTo(px - 3, pistaY + pistaH * 0.45);
            ctx.closePath();
            ctx.fill();
        });

        // Meta
        const metaPx = (config.meta - cameraX) * PX_PER_M;
        if (metaPx > -50 && metaPx < W + 50) {
            ctx.fillStyle = '#fff';
            ctx.fillRect(metaPx, pistaY - 40, 3, pistaH + 40);

            const cuadros = 4;
            const flagW = 30, flagH = 30;
            const tw = flagW / cuadros, th = flagH / cuadros;
            for (let i = 0; i < cuadros; i++) {
                for (let j = 0; j < cuadros; j++) {
                    ctx.fillStyle = (i + j) % 2 === 0 ? '#fff' : '#000';
                    ctx.fillRect(metaPx + 3 + i * tw, pistaY - 40 + j * th, tw, th);
                }
            }

            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(metaPx, pistaY);
            ctx.lineTo(metaPx, pistaY + pistaH);
            ctx.stroke();
        }

        // Jugador
        const playerPx = (jugador.x - cameraX) * PX_PER_M;
        const playerY = pistaY + pistaH * 0.4;

        // Líneas de velocidad
        if (jugador.v > 15) {
            ctx.strokeStyle = `rgba(79, 195, 247, ${Math.min(0.6, jugador.v / 100)})`;
            ctx.lineWidth = 2;
            for (let i = 0; i < 5; i++) {
                const ly = playerY - 8 + i * 4;
                const lw = 20 + Math.random() * 30;
                ctx.beginPath();
                ctx.moveTo(playerPx - 18, ly);
                ctx.lineTo(playerPx - 18 - lw, ly);
                ctx.stroke();
            }
        }

        // Cuerpo del vehículo
        ctx.save();
        ctx.translate(playerPx, playerY);
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#4fc3f7';

        ctx.fillStyle = '#4fc3f7';
        ctx.beginPath();
        ctx.moveTo(-20, 0);
        ctx.lineTo(-15, -10);
        ctx.lineTo(15, -10);
        ctx.lineTo(25, 0);
        ctx.lineTo(20, 10);
        ctx.lineTo(-15, 10);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#0288d1';
        ctx.fillRect(-5, -8, 15, 6);

        ctx.fillStyle = '#b3e5fc';
        ctx.beginPath();
        ctx.arc(5, -4, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.restore();

        // Flecha de aceleración / freno
        if (controles.acelerar && !controles.frenar && !controles.emergencia) {
            ctx.fillStyle = '#66bb6a';
            ctx.beginPath();
            ctx.moveTo(playerPx + 32, playerY);
            ctx.lineTo(playerPx + 22, playerY - 8);
            ctx.lineTo(playerPx + 22, playerY + 8);
            ctx.closePath();
            ctx.fill();
        }
        if (controles.frenar || controles.emergencia) {
            ctx.fillStyle = '#ff5252';
            ctx.beginPath();
            ctx.moveTo(playerPx - 32, playerY);
            ctx.lineTo(playerPx - 22, playerY - 8);
            ctx.lineTo(playerPx - 22, playerY + 8);
            ctx.closePath();
            ctx.fill();
        }

        // Barra de progreso sobre el canvas
        const progreso = Math.min(1, jugador.x / config.meta);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(20, 20, W - 40, 8);
        ctx.fillStyle = '#4fc3f7';
        ctx.fillRect(20, 20, (W - 40) * progreso, 8);

        ctx.fillStyle = '#fff';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`${Math.round(progreso * 100)}%`, 20, 15);
        ctx.textAlign = 'right';
        ctx.fillText(`Meta: ${config.meta} m`, W - 20, 15);

        // Velocidad grande
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText(`${jugador.v.toFixed(1)} m/s`, W - 20, 55);
        ctx.font = '12px sans-serif';
        ctx.fillStyle = '#6a8bb0';
        ctx.fillText('Velocidad', W - 20, 70);
        ctx.textAlign = 'left';
    }

    // ============================================================
    // BUCLE DEL JUEGO
    // ============================================================
    function gameLoop(now) {
        if (!juegoActivo) return;

        const dt = Math.min(0.05, (now - ultimoTimestamp) / 1000);
        ultimoTimestamp = now;

        if (!finalizado) {
            actualizarFisica(dt);
        }
        dibujar();

        if (juegoActivo) {
            animId = requestAnimationFrame(gameLoop);
        }
    }

    // ============================================================
    // VICTORIA / DERROTA
    // ============================================================
    function victoria() {
        finalizado = true;
        juegoActivo = false;
        if (animId) cancelAnimationFrame(animId);

        const bonusTiempo = Math.max(0, Math.round((config.tiempoMax - tiempo) * 5));
        const bonusVel = Math.max(0, Math.round(jugador.v * 2));
        const puntosNivel = 100 + bonusTiempo + bonusVel;
        puntos += puntosNivel;
        puntos3El.textContent = puntos;

        completado3StatsEl.innerHTML = `
            ⏱️ Tiempo: <strong>${tiempo.toFixed(2)} s</strong><br>
            🏁 Velocidad final: <strong>${jugador.v.toFixed(2)} m/s</strong><br>
            💎 Bonus tiempo: <strong>+${bonusTiempo}</strong><br>
            ⚡ Bonus velocidad: <strong>+${bonusVel}</strong><br>
            🏆 Puntos del nivel: <strong>+${puntosNivel}</strong>
        `;

        mostrarPantalla(pantallaCompletado);
    }

    function gameOver(razon) {
        finalizado = true;
        juegoActivo = false;
        if (animId) cancelAnimationFrame(animId);

        gameover3RazonEl.textContent = razon;
        mostrarPantalla(pantallaGameOver);
    }

    // ============================================================
    // CONTROLES
    // ============================================================
    function setControl(nombre, valor) {
        if (!juegoActivo) return;
        controles[nombre] = valor;
    }

    document.addEventListener('keydown', (e) => {
        if (!juegoActivo) return;
        const k = e.key;
        if (k === 'ArrowRight' || k === 'd' || k === 'D') {
            e.preventDefault();
            controles.acelerar = true;
        } else if (k === 'ArrowLeft' || k === 'a' || k === 'A') {
            e.preventDefault();
            controles.frenar = true;
        } else if (k === ' ' || k === 'Space') {
            e.preventDefault();
            controles.emergencia = true;
        }
    });

    document.addEventListener('keyup', (e) => {
        const k = e.key;
        if (k === 'ArrowRight' || k === 'd' || k === 'D') controles.acelerar = false;
        else if (k === 'ArrowLeft' || k === 'a' || k === 'A') controles.frenar = false;
        else if (k === ' ' || k === 'Space') controles.emergencia = false;
    });

    function bindBoton(btn, nombre) {
        if (!btn) return;
        btn.addEventListener('mousedown', () => setControl(nombre, true));
        btn.addEventListener('mouseup', () => setControl(nombre, false));
        btn.addEventListener('mouseleave', () => setControl(nombre, false));
        btn.addEventListener('touchstart', (e) => { e.preventDefault(); setControl(nombre, true); }, { passive: false });
        btn.addEventListener('touchend',   (e) => { e.preventDefault(); setControl(nombre, false); }, { passive: false });
        btn.addEventListener('touchcancel',(e) => { e.preventDefault(); setControl(nombre, false); }, { passive: false });
    }

    bindBoton(btnAcelerar, 'acelerar');
    bindBoton(btnFrenar, 'frenar');
    bindBoton(btnFrenoEmergencia, 'emergencia');

    // ============================================================
    // BOTONES DE PANTALLAS
    // ============================================================
    if (btnComenzar) btnComenzar.addEventListener('click', () => {
        nivelIndex = 0;
        puntos = 0;
        cargarNivel(0);
    });

    if (btnContinuar) btnContinuar.addEventListener('click', () => {
        const siguiente = nivelIndex + 1;
        if (siguiente >= niveles.length) {
            puntaje3FinalEl.textContent = puntos;
            mostrarPantalla(pantallaFinal);
        } else {
            cargarNivel(siguiente);
        }
    });

    if (btnReintentar) btnReintentar.addEventListener('click', () => {
        cargarNivel(nivelIndex);
    });

    if (btnReiniciar) btnReiniciar.addEventListener('click', () => {
        nivelIndex = 0;
        puntos = 0;
        cargarNivel(0);
    });

    if (btnVolver) btnVolver.addEventListener('click', () => {
        window.location.href = '../html/index.html';
    });

    // ============================================================
    // EVENTOS GLOBALES
    // ============================================================
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('beforeunload', () => {
        if (animId) cancelAnimationFrame(animId);
    });

    // Inicializar canvas (por si acaso)
    resizeCanvas();

    console.log('🚀 Simulador de Movimiento cargado correctamente');
})();