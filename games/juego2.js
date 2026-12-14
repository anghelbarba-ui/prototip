// ============================================================
// JUEGO "FUERZA EN ACCIÓN" - VERSIÓN COMPLETA Y CORREGIDA
// ============================================================

(function () {
    'use strict';

    // ============================================================
    // 1) DOM
    // ============================================================
    const pantallaInicio     = document.getElementById('pantallaInicio');
    const pantallaJuego      = document.getElementById('pantallaJuego');
    const pantallaCompletado = document.getElementById('pantallaCompletado');
    const pantallaGameOver   = document.getElementById('pantallaGameOver');

    const btnComenzar            = document.getElementById('btnComenzarJuego');
    const btnReiniciar           = document.getElementById('btnReiniciarJuego');
    const btnVolverIndex         = document.getElementById('btnVolverIndex');
    const btnReintentar          = document.getElementById('btnReintentar');
    const btnVolverIndexGameOver = document.getElementById('btnVolverIndexGameOver');

    const nivelActualSpan        = document.getElementById('nivelActual');
    const puntosActualSpan       = document.getElementById('puntosActual');
    const vidasActualSpan        = document.getElementById('vidasActual');
    const barraProgreso          = document.getElementById('barraProgreso');
    const progresoTexto          = document.getElementById('progresoTexto');
    const puntuacionFinalSpan    = document.getElementById('puntuacionFinal');
    const puntuacionGameOverSpan = document.getElementById('puntuacionGameOver');
    const mensajeContexto        = document.getElementById('mensajeContexto');

    const canvas = document.getElementById('gameCanvas');
    const ctx    = canvas.getContext('2d');

    const modalPregunta     = document.getElementById('modalPregunta');
    const preguntaTextoEl   = document.getElementById('preguntaTexto');
    const opcionesContainer = document.getElementById('opcionesContainer');
    const feedbackPregunta  = document.getElementById('feedbackPregunta');

    const btnIzq    = document.getElementById('btnIzq');
    const btnDer    = document.getElementById('btnDer');
    const btnSaltar = document.getElementById('btnSaltar');

    // ============================================================
    // 2) CONSTANTES
    // ============================================================
    const ANCHO       = canvas.width;   // 800
    const ALTO        = canvas.height;  // 400
    const ANCHO_NIVEL = 1600;
    const GRAVEDAD    = 0.6;
    const VEL         = 4;
    const SALTO       = -13;

    // ============================================================
    // 3) ESTADO
    // ============================================================
    let nivel        = 1;
    let puntos       = 0;
    let vidas        = 3;
    let jugador      = null;
    let nivelData    = null;
    let camaraX      = 0;
    let teclas       = {};
    let juegoActivo  = false;
    let animId       = null;
    let pausado      = false;
    let bloqueActual = null;

    // ============================================================
    // 4) PREGUNTAS
    // ============================================================
    const PREGUNTAS = [
        [
            { p: '¿Cuál es la unidad de fuerza en el SI?',
              o: ['Newton (N)', 'Joule (J)', 'Watt (W)', 'Pascal (Pa)'], c: 0 },
            { p: '¿Qué ley dice que a toda acción corresponde una reacción?',
              o: ['1ª ley de Newton', '2ª ley de Newton', '3ª ley de Newton', 'Gravitación Universal'], c: 2 }
        ],
        [
            { p: 'La fórmula F = m·a corresponde a la...',
              o: ['1ª ley de Newton', '2ª ley de Newton', '3ª ley de Newton', 'Ley de Hooke'], c: 1 },
            { p: 'La fuerza es una magnitud de tipo...',
              o: ['Escalar', 'Vectorial', 'Adimensional', 'Derivada'], c: 1 }
        ],
        [
            { p: 'La fuerza de fricción se opone siempre al...',
              o: ['Peso', 'Movimiento', 'Empuje', 'Campo magnético'], c: 1 },
            { p: 'El peso de un cuerpo se calcula como...',
              o: ['m · g', 'm / v', 'm + a', 'm · v'], c: 0 }
        ],
        [
            { p: 'La energía cinética se expresa como...',
              o: ['m·v²/2', 'm·g·h', 'F·d', 'm·a'], c: 0 },
            { p: 'Según la ley de acción-reacción, las fuerzas son...',
              o: ['Iguales en magnitud y sentido', 'Nulas siempre',
                  'Igual magnitud y sentido opuesto', 'Solo de contacto'], c: 2 }
        ]
    ];

    // ============================================================
    // 5) NIVELES
    // ============================================================
    const NIVELES = [
        {
            plataformas: [
                { x: 0,    y: 360, w: 1600, h: 40 },
                { x: 260,  y: 280, w: 120,  h: 20 },
                { x: 500,  y: 240, w: 120,  h: 20 },
                { x: 760,  y: 280, w: 120,  h: 20 },
                { x: 1000, y: 240, w: 120,  h: 20 },
                { x: 1250, y: 300, w: 100,  h: 20 }
            ],
            enemigos: [
                { x: 380, y: 336, w: 24, h: 24, vx: 1.0, minX: 360, maxX: 480, vivo: true },
                { x: 880, y: 336, w: 24, h: 24, vx: 1.2, minX: 860, maxX: 980, vivo: true }
            ],
            cristales: [
                { x: 310,  y: 250, r: 10 },
                { x: 550,  y: 210, r: 10 },
                { x: 810,  y: 250, r: 10 },
                { x: 1050, y: 210, r: 10 }
            ],
            bloques: [
                { x: 620, y: 200, w: 32, h: 32, pregIdx: 0, respondida: false }
            ],
            bandera: { x: 1480, y: 300, w: 20, h: 60 },
            inicio:  { x: 40,   y: 320 }
        },
        {
            plataformas: [
                { x: 0,    y: 360, w: 1600, h: 40 },
                { x: 200,  y: 300, w: 100,  h: 20 },
                { x: 400,  y: 260, w: 100,  h: 20 },
                { x: 600,  y: 220, w: 100,  h: 20 },
                { x: 850,  y: 280, w: 120,  h: 20 },
                { x: 1050, y: 240, w: 120,  h: 20 },
                { x: 1300, y: 300, w: 100,  h: 20 }
            ],
            enemigos: [
                { x: 300,  y: 336, w: 24, h: 24, vx: 1.5, minX: 280,  maxX: 420,  vivo: true },
                { x: 700,  y: 336, w: 24, h: 24, vx: 1.8, minX: 680,  maxX: 820,  vivo: true },
                { x: 1100, y: 336, w: 24, h: 24, vx: 1.6, minX: 1080, maxX: 1220, vivo: true }
            ],
            cristales: [
                { x: 250,  y: 270, r: 10 },
                { x: 450,  y: 230, r: 10 },
                { x: 650,  y: 190, r: 10 },
                { x: 900,  y: 250, r: 10 },
                { x: 1100, y: 210, r: 10 }
            ],
            bloques: [
                { x: 500, y: 180, w: 32, h: 32, pregIdx: 0, respondida: false }
            ],
            bandera: { x: 1480, y: 300, w: 20, h: 60 },
            inicio:  { x: 40,   y: 320 }
        },
        {
            plataformas: [
                { x: 0,    y: 360, w: 1600, h: 40 },
                { x: 150,  y: 300, w: 80,   h: 20 },
                { x: 330,  y: 250, w: 80,   h: 20 },
                { x: 510,  y: 200, w: 80,   h: 20 },
                { x: 700,  y: 260, w: 100,  h: 20 },
                { x: 900,  y: 200, w: 100,  h: 20 },
                { x: 1150, y: 250, w: 100,  h: 20 },
                { x: 1350, y: 300, w: 80,   h: 20 }
            ],
            enemigos: [
                { x: 250,  y: 336, w: 24, h: 24, vx: 1.8, minX: 230,  maxX: 400,  vivo: true },
                { x: 600,  y: 336, w: 24, h: 24, vx: 2.0, minX: 580,  maxX: 780,  vivo: true },
                { x: 1000, y: 336, w: 24, h: 24, vx: 2.2, minX: 980,  maxX: 1150, vivo: true }
            ],
            cristales: [
                { x: 190,  y: 270, r: 10 },
                { x: 370,  y: 220, r: 10 },
                { x: 550,  y: 170, r: 10 },
                { x: 750,  y: 230, r: 10 },
                { x: 950,  y: 170, r: 10 },
                { x: 1200, y: 220, r: 10 }
            ],
            bloques: [
                { x: 420, y: 160, w: 32, h: 32, pregIdx: 0, respondida: false }
            ],
            bandera: { x: 1480, y: 300, w: 20, h: 60 },
            inicio:  { x: 40,   y: 320 }
        },
        {
            plataformas: [
                { x: 0,    y: 360, w: 1600, h: 40 },
                { x: 180,  y: 290, w: 80,   h: 20 },
                { x: 350,  y: 240, w: 80,   h: 20 },
                { x: 520,  y: 190, w: 80,   h: 20 },
                { x: 720,  y: 250, w: 80,   h: 20 },
                { x: 900,  y: 200, w: 80,   h: 20 },
                { x: 1080, y: 240, w: 80,   h: 20 },
                { x: 1250, y: 280, w: 100,  h: 20 }
            ],
            enemigos: [
                { x: 260,  y: 336, w: 24, h: 24, vx: 2.0, minX: 240,  maxX: 400,  vivo: true },
                { x: 600,  y: 336, w: 24, h: 24, vx: 2.2, minX: 580,  maxX: 800,  vivo: true },
                { x: 950,  y: 336, w: 24, h: 24, vx: 2.5, minX: 930,  maxX: 1150, vivo: true },
                { x: 1300, y: 336, w: 24, h: 24, vx: 2.5, minX: 1280, maxX: 1450, vivo: true }
            ],
            cristales: [
                { x: 220,  y: 260, r: 10 },
                { x: 390,  y: 210, r: 10 },
                { x: 560,  y: 160, r: 10 },
                { x: 760,  y: 220, r: 10 },
                { x: 940,  y: 170, r: 10 },
                { x: 1120, y: 210, r: 10 },
                { x: 1300, y: 250, r: 10 }
            ],
            bloques: [
                { x: 460,  y: 150, w: 32, h: 32, pregIdx: 0, respondida: false },
                { x: 1000, y: 160, w: 32, h: 32, pregIdx: 1, respondida: false }
            ],
            bandera: { x: 1480, y: 300, w: 20, h: 60 },
            inicio:  { x: 40,   y: 320 }
        }
    ];

    // ============================================================
    // 6) UTILIDADES
    // ============================================================
    function aabb(a, b) {
        return a.x < b.x + b.w && a.x + a.w > b.x &&
               a.y < b.y + b.h && a.y + a.h > b.y;
    }
    function circuloRect(c, r) {
        const cx = Math.max(r.x, Math.min(c.x, r.x + r.w));
        const cy = Math.max(r.y, Math.min(c.y, r.y + r.h));
        const dx = c.x - cx, dy = c.y - cy;
        return dx * dx + dy * dy <= c.r * c.r;
    }
    function mostrarPantalla(p) {
        [pantallaInicio, pantallaJuego, pantallaCompletado, pantallaGameOver]
            .forEach(x => x.classList.remove('activa'));
        p.classList.add('activa');
    }

    // ============================================================
    // 7) HUD
    // ============================================================
    function actualizarHUD() {
        nivelActualSpan.textContent  = nivel;
        puntosActualSpan.textContent = puntos;
        vidasActualSpan.textContent  = '❤️'.repeat(Math.max(0, vidas)) || '💀';

        const totalOriginal = NIVELES[nivel - 1].cristales.length;
        const restantes     = nivelData.cristales.length;
        const recogidos     = totalOriginal - restantes;
        const pct           = Math.round((recogidos / totalOriginal) * 100);
        barraProgreso.style.width = pct + '%';
        progresoTexto.textContent = pct + '%';
    }

    // ============================================================
    // 8) CARGA DE NIVEL
    // ============================================================
    function cargarNivel(n) {
        nivel = n;
        nivelData = JSON.parse(JSON.stringify(NIVELES[n - 1]));
        jugador = {
            x: nivelData.inicio.x,
            y: nivelData.inicio.y,
            w: 24, h: 32,
            vx: 0, vy: 0,
            enSuelo: false
        };
        camaraX      = 0;
        pausado      = false;
        bloqueActual = null;
        actualizarHUD();
        mensajeContexto.textContent = '🌍 Mundo ' + n + ' — ¡Encuentra la bandera!';
    }

    // ============================================================
    // 9) PREGUNTAS
    // ============================================================
    function abrirPregunta(bloque) {
        if (pausado || bloque.respondida) return;
        const preg = PREGUNTAS[nivel - 1][bloque.pregIdx];
        if (!preg) { bloque.respondida = true; return; }

        bloqueActual = bloque;
        pausado = true;
        feedbackPregunta.textContent = '';
        feedbackPregunta.className = 'feedback-pregunta';
        preguntaTextoEl.textContent = preg.p;
        opcionesContainer.innerHTML = '';

        preg.o.forEach((op, idx) => {
            const btn = document.createElement('button');
            btn.className = 'opcion-btn-pregunta';
            btn.textContent = `${String.fromCharCode(65 + idx)}. ${op}`;
            btn.addEventListener('click', () => responderPregunta(idx, preg.c));
            opcionesContainer.appendChild(btn);
        });

        modalPregunta.classList.add('activo');
    }

    function responderPregunta(sel, correcta) {
        const botones = opcionesContainer.querySelectorAll('.opcion-btn-pregunta');
        botones.forEach((b, i) => {
            b.disabled = true;
            if (i === correcta) b.classList.add('correcta');
            else if (i === sel) b.classList.add('incorrecta');
        });

        if (sel === correcta) {
            puntos += 25;
            feedbackPregunta.textContent = '✅ ¡Correcto! +25 puntos';
            feedbackPregunta.className = 'feedback-pregunta feedback-correcto';
        } else {
            feedbackPregunta.textContent = '❌ Incorrecto. La respuesta era ' +
                String.fromCharCode(65 + correcta) + '.';
            feedbackPregunta.className = 'feedback-pregunta feedback-incorrecto';
        }
        actualizarHUD();

        setTimeout(() => {
            modalPregunta.classList.remove('activo');
            pausado = false;
            if (bloqueActual) bloqueActual.respondida = true;
            bloqueActual = null;
        }, 1600);
    }

    // ============================================================
    // 10) VIDA / NIVEL
    // ============================================================
    function perderVida() {
        vidas--;
        actualizarHUD();
        if (vidas <= 0) {
            juegoActivo = false;
            puntuacionGameOverSpan.textContent = puntos;
            mostrarPantalla(pantallaGameOver);
        } else {
            jugador.x = nivelData.inicio.x;
            jugador.y = nivelData.inicio.y;
            jugador.vx = 0;
            jugador.vy = 0;
            mensajeContexto.textContent = '💔 ¡Vida perdida! Te quedan ' + vidas;
        }
    }

    function completarNivel() {
        puntos += 100;
        actualizarHUD();
        if (nivel < 4) {
            mensajeContexto.textContent = '🎉 ¡Mundo ' + nivel + ' completado!';
            juegoActivo = false;
            setTimeout(() => {
                cargarNivel(nivel + 1);
                juegoActivo = true;
                loop();
            }, 1200);
        } else {
            juegoActivo = false;
            puntuacionFinalSpan.textContent = puntos;
            mostrarPantalla(pantallaCompletado);
        }
    }

    // ============================================================
    // 11) ACTUALIZACIÓN
    // ============================================================
    function actualizar() {
        if (!juegoActivo || pausado) return;

        const izq = teclas['ArrowLeft'] || teclas['a'] || teclas['A'];
        const der = teclas['ArrowRight'] || teclas['d'] || teclas['D'];
        const sal = teclas[' '] || teclas['ArrowUp'] || teclas['w'] || teclas['W'];

        jugador.vx = izq ? -VEL : der ? VEL : 0;

        if (sal && jugador.enSuelo) {
            jugador.vy = SALTO;
            jugador.enSuelo = false;
        }

        jugador.vy += GRAVEDAD;
        if (jugador.vy > 15) jugador.vy = 15;

        jugador.x += jugador.vx;
        jugador.y += jugador.vy;

        if (jugador.x < 0) jugador.x = 0;
        if (jugador.x + jugador.w > ANCHO_NIVEL)
            jugador.x = ANCHO_NIVEL - jugador.w;

        jugador.enSuelo = false;
        for (const p of nivelData.plataformas) {
            if (jugador.vy >= 0 &&
                jugador.x + jugador.w > p.x &&
                jugador.x < p.x + p.w &&
                jugador.y + jugador.h >= p.y &&
                jugador.y + jugador.h <= p.y + p.h + 12) {
                jugador.y = p.y - jugador.h;
                jugador.vy = 0;
                jugador.enSuelo = true;
            }
        }

        if (jugador.y > ALTO + 200) {
            perderVida();
            return;
        }

        camaraX = jugador.x - ANCHO / 2 + jugador.w / 2;
        if (camaraX < 0) camaraX = 0;
        if (camaraX > ANCHO_NIVEL - ANCHO) camaraX = ANCHO_NIVEL - ANCHO;

        for (const e of nivelData.enemigos) {
            if (!e.vivo) continue;
            e.x += e.vx;
            if (e.x < e.minX || e.x + e.w > e.maxX) e.vx *= -1;
            if (aabb(jugador, e)) {
                perderVida();
                return;
            }
        }

        for (let i = nivelData.cristales.length - 1; i >= 0; i--) {
            if (circuloRect(nivelData.cristales[i], jugador)) {
                nivelData.cristales.splice(i, 1);
                puntos += 10;
                actualizarHUD();
            }
        }

        for (const b of nivelData.bloques) {
            if (!b.respondida && aabb(jugador, b)) {
                abrirPregunta(b);
                break;
            }
        }

        if (aabb(jugador, nivelData.bandera)) {
            completarNivel();
        }
    }

    // ============================================================
    // 12) DIBUJO
    // ============================================================
    function dibujar() {
        const grad = ctx.createLinearGradient(0, 0, 0, ALTO);
        grad.addColorStop(0, '#87CEEB');
        grad.addColorStop(1, '#c8e6f5');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, ANCHO, ALTO);

        ctx.save();
        ctx.translate(-camaraX, 0);

        for (const p of nivelData.plataformas) {
            ctx.fillStyle = '#5d4037';
            ctx.fillRect(p.x, p.y, p.w, p.h);
            ctx.fillStyle = '#2e7d32';
            ctx.fillRect(p.x, p.y, p.w, 6);
        }

        for (const c of nivelData.cristales) {
            ctx.save();
            ctx.translate(c.x, c.y);
            ctx.rotate(Math.PI / 4);
            ctx.fillStyle = '#a29bfe';
            ctx.shadowBlur = 15;
            ctx.shadowColor = '#6c5ce7';
            ctx.fillRect(-c.r, -c.r, c.r * 2, c.r * 2);
            ctx.shadowBlur = 0;
            ctx.restore();
        }

        for (const b of nivelData.bloques) {
            ctx.fillStyle = b.respondida ? '#7f8c8d' : '#f9a825';
            ctx.fillRect(b.x, b.y, b.w, b.h);
            ctx.strokeStyle = '#5d4037';
            ctx.lineWidth = 3;
            ctx.strokeRect(b.x, b.y, b.w, b.h);
            if (!b.respondida) {
                ctx.fillStyle = '#fff';
                ctx.font = 'bold 20px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('?', b.x + b.w / 2, b.y + b.h / 2);
            }
        }

        for (const e of nivelData.enemigos) {
            if (!e.vivo) continue;
            ctx.fillStyle = '#e74c3c';
            ctx.fillRect(e.x, e.y, e.w, e.h);
            ctx.fillStyle = '#fff';
            ctx.fillRect(e.x + 5,  e.y + 6, 6, 6);
            ctx.fillRect(e.x + 13, e.y + 6, 6, 6);
            ctx.fillStyle = '#000';
            ctx.fillRect(e.x + 7,  e.y + 8, 3, 3);
            ctx.fillRect(e.x + 15, e.y + 8, 3, 3);
        }

        const f = nivelData.bandera;
        ctx.fillStyle = '#555';
        ctx.fillRect(f.x, f.y, 4, f.h);
        ctx.fillStyle = '#2ed573';
        ctx.beginPath();
        ctx.moveTo(f.x + 4, f.y);
        ctx.lineTo(f.x + 4 + 30, f.y + 12);
        ctx.lineTo(f.x + 4, f.y + 24);
        ctx.fill();

        if (jugador) {
            ctx.fillStyle = '#2980b9';
            ctx.fillRect(jugador.x, jugador.y, jugador.w, jugador.h);
            ctx.fillStyle = '#f5cba7';
            ctx.fillRect(jugador.x + 4, jugador.y - 8, jugador.w - 8, 10);
            ctx.fillStyle = '#000';
            ctx.fillRect(jugador.x + 7,  jugador.y - 5, 3, 3);
            ctx.fillRect(jugador.x + 14, jugador.y - 5, 3, 3);
        }

        ctx.restore();
    }

    // ============================================================
    // 13) BUCLE
    // ============================================================
    function loop() {
        if (!juegoActivo) return;
        actualizar();
        dibujar();
        animId = requestAnimationFrame(loop);
    }

    // ============================================================
    // 14) INICIO
    // ============================================================
    function iniciarJuego() {
        nivel = 1;
        puntos = 0;
        vidas = 3;
        cargarNivel(1);
        juegoActivo = true;
        mostrarPantalla(pantallaJuego);
        if (animId) cancelAnimationFrame(animId);
        loop();
    }

    // ============================================================
    // 15) EVENTOS
    // ============================================================
    btnComenzar.addEventListener('click', iniciarJuego);
    btnReiniciar.addEventListener('click', iniciarJuego);
    btnReintentar.addEventListener('click', iniciarJuego);

    btnVolverIndex.addEventListener('click', () => {
        window.location.href = 'index.html';
    });
    btnVolverIndexGameOver.addEventListener('click', () => {
        window.location.href = 'index.html';
    });

    document.addEventListener('keydown', (e) => {
        teclas[e.key] = true;
        if ([' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
            e.preventDefault();
        }
    });
    document.addEventListener('keyup', (e) => {
        teclas[e.key] = false;
    });

    function bindHold(btn, key) {
        if (!btn) return;
        const on  = (e) => { e.preventDefault(); teclas[key] = true;  };
        const off = (e) => { e.preventDefault(); teclas[key] = false; };
        btn.addEventListener('touchstart', on,  { passive: false });
        btn.addEventListener('touchend',   off, { passive: false });
        btn.addEventListener('mousedown',  on);
        btn.addEventListener('mouseup',    off);
        btn.addEventListener('mouseleave', off);
    }
    bindHold(btnIzq, 'ArrowLeft');
    bindHold(btnDer, 'ArrowRight');
    bindHold(btnSaltar, ' ');

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            juegoActivo = false;
        } else if (!pausado && pantallaJuego.classList.contains('activa')) {
            juegoActivo = true;
            loop();
        }
    });

    dibujar();

    console.log('⚡ Juego "Fuerza en Acción" cargado correctamente');
})();