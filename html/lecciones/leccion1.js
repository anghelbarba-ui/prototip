// ============================================================
// LECCIÓN 1: CINEMÁTICA - VERSIÓN ROBUSTA
// ============================================================
(function() {
    'use strict';

    // ---------- DOM ----------
    const pantallaIntro     = document.getElementById('pantallaIntro');
    const pantallaSlide     = document.getElementById('pantallaSlide');
    const pantallaResultado = document.getElementById('pantallaResultado');
    const slideContenido    = document.getElementById('slideContenido');

    const btnEmpezar  = document.getElementById('btnEmpezar');
    const btnRepasar  = document.getElementById('btnRepasar');

    const resEmoji     = document.getElementById('resEmoji');
    const resTitulo    = document.getElementById('resTitulo');
    const resSubtitulo = document.getElementById('resSubtitulo');
    const resStats     = document.getElementById('resStats');
    const resMensaje   = document.getElementById('resMensaje');

    // ---------- Frases ----------
    const FRASES_OK = [
        '¡Excelente! 🎉', '¡Increíble! 🚀', '¡Eres un crack! ⭐',
        '¡Perfecto! 🔥', '¡Sigue así! 💪', '¡Muy bien! 👏'
    ];
    const FRASES_ANIMO = [
        '💡 ¡No te rindas! Inténtalo otra vez, tú puedes.',
        '💪 ¡Casi lo tienes! Revisa el concepto y vuelve a intentar.',
        '🌟 Los errores son parte del aprendizaje. ¡Sigue adelante!'
    ];

    // ---------- Estado ----------
    let slideActual = 0;
    let aciertos = 0;
    let totalPreguntas = 0;
    let bloqueado = false;

    // ---------- Audio ----------
    let audioCtx = null;
    function initAudio() {
        if (!audioCtx) {
            try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); }
            catch(e) { return; }
        }
        if (audioCtx.state === 'suspended') audioCtx.resume();
    }
    function playTone(freq, dur, type = 'sine', vol = 0.15) {
        if (!audioCtx) return;
        try {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = type;
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(vol, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + dur);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + dur);
        } catch(e) {}
    }
    function sfxOk() {
        playTone(523, 0.1, 'sine', 0.15);
        setTimeout(() => playTone(659, 0.1, 'sine', 0.15), 80);
        setTimeout(() => playTone(784, 0.15, 'sine', 0.15), 160);
    }
    function sfxErr() {
        playTone(300, 0.15, 'sawtooth', 0.1);
        setTimeout(() => playTone(180, 0.2, 'sawtooth', 0.1), 150);
    }
    function sfxClick() { playTone(700, 0.05, 'square', 0.08); }
    function sfxFin() {
        [523, 659, 784, 1046].forEach((f, i) =>
            setTimeout(() => playTone(f, 0.15, 'sine', 0.18), i * 100)
        );
    }

    // ============================================================
    // SLIDES
    // ============================================================
    const slides = [
        {
            tipo: 'content',
            icono: 'fa-road',
            titulo: '📏 ¿Qué es la cinemática?',
            html: `
                <p>La <strong>cinemática</strong> es la rama de la física que estudia el <em>movimiento</em> de los cuerpos <strong>sin considerar las causas que lo producen</strong>.</p>
                <p>Para describir cualquier movimiento, la cinemática usa <strong>tres herramientas clave</strong>:</p>
                <ul>
                    <li><strong>Posición (x):</strong> dónde está el cuerpo en cada instante.</li>
                    <li><strong>Velocidad (v):</strong> qué tan rápido cambia la posición.</li>
                    <li><strong>Aceleración (a):</strong> qué tan rápido cambia la velocidad.</li>
                </ul>
                <div class="slide-dato-clave">
                    <span class="dato-tag">💡 Dato clave</span>
                    <p>Todo movimiento se describe respecto a un <strong>sistema de referencia</strong>. Por eso, para un pasajero del bus, el bus está quieto; pero para alguien en la calle, el bus se mueve.</p>
                </div>
            `
        },
        {
            tipo: 'content',
            icono: 'fa-location-dot',
            titulo: '📍 Posición y desplazamiento',
            html: `
                <p>La <strong>posición</strong> indica dónde está un cuerpo respecto a un origen. Se mide en metros (m).</p>
                <p>Cuando un cuerpo cambia de posición, hay dos formas de medir ese cambio:</p>
                <ul>
                    <li><strong>Distancia:</strong> longitud total del camino recorrido.</li>
                    <li><strong>Desplazamiento:</strong> cambio neto de posición (del inicio al final).</li>
                </ul>
                <div class="slide-dato-clave">
                    <span class="dato-tag">💡 Ejemplo</span>
                    <p>Si caminas 3 m al este y luego 3 m al oeste, la <strong>distancia</strong> es 6 m, pero tu <strong>desplazamiento</strong> es 0 m.</p>
                </div>
            `
        },
        {
            tipo: 'content',
            icono: 'fa-gauge-high',
            titulo: '⚡ Velocidad y rapidez',
            html: `
                <p>La <strong>velocidad</strong> mide qué tan rápido cambia la posición. Es una magnitud <strong>vectorial</strong>.</p>
                <div class="slide-formula">v = Δx / Δt</div>
                <p style="text-align:center; font-size:0.85rem; color:var(--gray);">v = velocidad · Δx = desplazamiento · Δt = tiempo</p>
                <p>Se mide en <strong>m/s</strong>.</p>
            `
        },
        {
            tipo: 'question',
            pregunta: 'Si un auto recorre 100 metros en 10 segundos, ¿cuál es su velocidad media?',
            opciones: ['10 m/s', '100 m/s', '1000 m/s', '1 m/s'],
            correcta: 0,
            feedbackOk: '¡Correcto! v = 100 ÷ 10 = 10 m/s. ¡Excelente cálculo!',
            feedbackErr: 'Recuerda: v = distancia ÷ tiempo. 100 ÷ 10 = 10 m/s. ¡La próxima la aciertas!'
        },
        {
            tipo: 'content',
            icono: 'fa-rocket',
            titulo: '🚀 Aceleración',
            html: `
                <p>La <strong>aceleración</strong> mide el cambio de velocidad en el tiempo.</p>
                <div class="slide-formula">a = Δv / Δt</div>
                <p>Se mide en <strong>m/s²</strong>.</p>
                <div class="slide-dato-clave">
                    <span class="dato-tag">💡 Ejemplo</span>
                    <p>Un auto pasa de 0 a 27 m/s en 12 s. Su aceleración es: a = (27 − 0) ÷ 12 = <strong>2,25 m/s²</strong>.</p>
                </div>
            `
        },
        {
            tipo: 'content',
            icono: 'fa-chart-line',
            titulo: '📊 MRU y MRUV',
            html: `
                <p>Cuando el movimiento es en línea recta:</p>
                <ul>
                    <li><strong>MRU:</strong> velocidad constante, aceleración = 0.</li>
                    <li><strong>MRUV:</strong> aceleración constante.</li>
                </ul>
                <div class="slide-formula">MRU: x = x₀ + v · t</div>
                <div class="slide-formula">MRUV: v = v₀ + a · t</div>
            `
        },
        {
            tipo: 'question',
            pregunta: 'En el MRU, ¿qué valor tiene la aceleración?',
            opciones: ['Siempre 9,8 m/s²', 'Es constante y positiva', 'Es cero', 'Depende de la masa'],
            correcta: 2,
            feedbackOk: '¡Perfecto! En el MRU la velocidad no cambia, por lo tanto la aceleración es cero. ¡Eres un crack!',
            feedbackErr: 'En el MRU la velocidad es constante, sin cambio → aceleración = 0. ¡Ya casi lo tienes!'
        },
        {
            tipo: 'content',
            icono: 'fa-flag-checkered',
            titulo: '🏁 Aplicación: El F1 de tu equipo',
            html: `
                <p>Volviendo a la historia: los sensores muestran que el monoplaza alcanza <strong>100 km/h (27,78 m/s)</strong> en <strong>12,22 segundos</strong>.</p>
                <p>Su aceleración es: a ≈ <strong>2,27 m/s²</strong>.</p>
                <div class="slide-dato-clave">
                    <span class="dato-tag">🎯 Reflexión</span>
                    <p>La cinemática es la <strong>herramienta</strong> que usan ingenieros, pilotos y científicos para entender y mejorar el mundo.</p>
                </div>
            `
        },
        {
            tipo: 'question',
            pregunta: 'Si un cuerpo viaja con MRUV y su aceleración es 2 m/s², ¿qué ocurre con su velocidad cada segundo?',
            opciones: [
                'Se mantiene constante',
                'Aumenta 2 m/s cada segundo',
                'Disminuye 2 m/s cada segundo',
                'Se duplica'
            ],
            correcta: 1,
            feedbackOk: '¡Excelente! La aceleración es el cambio de velocidad por segundo. ¡Has dominado la cinemática!',
            feedbackErr: 'La aceleración indica cuánto cambia la velocidad cada segundo: 2 m/s² = +2 m/s cada segundo. ¡La última la tienes!'
        }
    ];

    // ============================================================
    // PANTALLAS
    // ============================================================
    function mostrarPantalla(pantalla) {
        document.querySelectorAll('.pantallaL').forEach(p => p.classList.remove('activa'));
        pantalla.classList.add('activa');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // ============================================================
    // RENDERIZAR SLIDE ACTUAL
    // ============================================================
    function renderSlide() {
        const s = slides[slideActual];
        if (!s) return;

        const total = slides.length;
        const num = slideActual + 1;

        // Dots
        let dots = '';
        for (let i = 0; i < total; i++) {
            let clase = 'dot';
            if (i < slideActual) clase += ' completado';
            else if (i === slideActual) clase += ' activo';
            dots += `<div class="${clase}"></div>`;
        }

        // Cuerpo según tipo
        let cuerpoHTML = '';
        if (s.tipo === 'content') {
            cuerpoHTML = `
                <div class="slide-titulo"><i class="fas ${s.icono}"></i> ${s.titulo}</div>
                <div class="slide-texto">${s.html}</div>
            `;
        } else {
            const letras = ['A', 'B', 'C', 'D'];
            const opcionesHTML = s.opciones.map((op, i) =>
                `<button type="button" class="opcion-btn" data-idx="${i}">
                    <span class="opcion-letra">${letras[i]}</span>
                    <span>${op}</span>
                </button>`
            ).join('');
            cuerpoHTML = `
                <div class="slide-titulo"><i class="fas fa-question-circle"></i> ❓ Pregunta rápida</div>
                <div class="quiz-pregunta">${s.pregunta}</div>
                <div class="quiz-opciones" id="opcionesQuiz">${opcionesHTML}</div>
                <div id="feedbackQuiz"></div>
            `;
        }

        // Botón de navegación inferior
        const esPregunta = s.tipo === 'question';
        const btnAntHTML = slideActual === 0
            ? `<button type="button" class="btn-nav btn-nav-ant" disabled style="opacity:.4;cursor:not-allowed;" data-action="prev"><i class="fas fa-chevron-left"></i> Anterior</button>`
            : `<button type="button" class="btn-nav btn-nav-ant" data-action="prev"><i class="fas fa-chevron-left"></i> Anterior</button>`;
        const btnSigHTML = esPregunta
            ? ''
            : `<button type="button" class="btn-nav btn-nav-sig" data-action="next">Siguiente <i class="fas fa-chevron-right"></i></button>`;

        slideContenido.innerHTML = `
            <div class="slide-container">
                <div class="slide-header">
                    <span class="slide-numero">Slide ${num} / ${total}</span>
                    <div class="slide-progreso">${dots}</div>
                </div>
                <div class="slide-cuerpo">${cuerpoHTML}</div>
                <div class="slide-footer" id="slideFooter">
                    ${btnAntHTML}
                    ${btnSigHTML}
                </div>
            </div>
        `;

        bloqueado = false;
    }

    // ============================================================
    // EVENT DELEGATION (un solo listener para todo)
    // ============================================================
    slideContenido.addEventListener('click', (e) => {
        const optBtn = e.target.closest('.opcion-btn');
        if (optBtn && !optBtn.disabled) {
            const s = slides[slideActual];
            if (s && s.tipo === 'question') {
                responder(parseInt(optBtn.dataset.idx, 10), s.correcta);
            }
            return;
        }

        const navBtn = e.target.closest('[data-action]');
        if (navBtn && !navBtn.disabled) {
            const action = navBtn.dataset.action;
            sfxClick();
            if (action === 'prev') {
                if (slideActual > 0) { slideActual--; renderSlide(); }
            } else if (action === 'next') {
                if (slideActual < slides.length - 1) { slideActual++; renderSlide(); }
                else { finalizarLeccion(); }
            } else if (action === 'finish') {
                finalizarLeccion();
            }
        }
    });

    // ============================================================
    // RESPONDER
    // ============================================================
    function responder(seleccion, correcta) {
        if (bloqueado) return;
        bloqueado = true;

        const s = slides[slideActual];
        const btns = document.querySelectorAll('#opcionesQuiz .opcion-btn');
        const feedback = document.getElementById('feedbackQuiz');
        if (!feedback) return;

        btns.forEach((btn, i) => {
            btn.disabled = true;
            if (i === correcta) btn.classList.add('correcta');
            else if (i === seleccion) btn.classList.add('incorrecta');
        });

        totalPreguntas++;
        if (seleccion === correcta) {
            aciertos++;
            sfxOk();
            const frase = FRASES_OK[Math.floor(Math.random() * FRASES_OK.length)];
            feedback.innerHTML = `<div class="quiz-feedback correcto">${frase} ${s.feedbackOk}</div>`;
        } else {
            sfxErr();
            const frase = FRASES_ANIMO[Math.floor(Math.random() * FRASES_ANIMO.length)];
            feedback.innerHTML = `<div class="quiz-feedback incorrecto">${frase}<br><strong>Explicación:</strong> ${s.feedbackErr}</div>`;
        }

        const esUltimo = slideActual === slides.length - 1;
        const footer = document.getElementById('slideFooter');
        if (footer) {
            footer.innerHTML = esUltimo
                ? `<button type="button" class="btn-nav btn-nav-sig" data-action="finish" style="margin-left:auto;">Ver resultado <i class="fas fa-trophy"></i></button>`
                : `<button type="button" class="btn-nav btn-nav-sig" data-action="next" style="margin-left:auto;">Siguiente <i class="fas fa-chevron-right"></i></button>`;
        }
    }

    // ============================================================
    // FINALIZAR
    // ============================================================
    function finalizarLeccion() {
        mostrarPantalla(pantallaResultado);

        const pct = totalPreguntas > 0 ? Math.round((aciertos / totalPreguntas) * 100) : 0;

        let emoji, titulo, subtitulo, mensaje;
        if (pct === 100) {
            emoji = '🏆'; titulo = '¡PERFECTO!';
            subtitulo = 'Acertaste todas las preguntas.';
            mensaje = '🌟 ¡Eres un maestro de la cinemática! El equipo de F1 quiere contratarte.';
        } else if (pct >= 66) {
            emoji = '🥇'; titulo = '¡Excelente trabajo!';
            subtitulo = 'Tienes una comprensión muy sólida.';
            mensaje = '💪 ¡Sigue así! Con un poco más de práctica serás imparable.';
        } else if (pct >= 33) {
            emoji = '🥈'; titulo = '¡Buen intento!';
            subtitulo = 'Vas por buen camino.';
            mensaje = '📚 Repasa los conceptos y verás cómo mejoras. ¡Tú puedes!';
        } else {
            emoji = '📖'; titulo = '¡Sigue practicando!';
            subtitulo = 'Esta lección tiene mucho contenido.';
            mensaje = '💡 No te desanimes. Relee los slides y vuelve a intentar. ¡El éxito está en la constancia!';
        }

        resEmoji.textContent = emoji;
        resTitulo.textContent = titulo;
        resSubtitulo.textContent = subtitulo;
        resMensaje.textContent = mensaje;
        resStats.innerHTML = `
            <div class="resultado-stat">
                <span class="num">${aciertos}/${totalPreguntas}</span>
                <span class="lbl">Aciertos</span>
            </div>
            <div class="resultado-stat">
                <span class="num">${pct}%</span>
                <span class="lbl">Precisión</span>
            </div>
            <div class="resultado-stat">
                <span class="num">1</span>
                <span class="lbl">Lección</span>
            </div>
        `;

        sfxFin();
        guardarProgreso(pct);
    }

    // ============================================================
    // GUARDAR PROGRESO
    // ============================================================
    function guardarProgreso(pct) {
        try {
            const KEY = 'deepfisica_lecciones_progreso';
            const raw = localStorage.getItem(KEY);
            const data = raw ? JSON.parse(raw) : {};
            data[1] = {
                completada: true,
                precision: pct,
                fecha: new Date().toISOString()
            };
            localStorage.setItem(KEY, JSON.stringify(data));
        } catch(e) {}
    }

    // ============================================================
    // BOTONES
    // ============================================================
    if (btnEmpezar) {
        btnEmpezar.addEventListener('click', () => {
            initAudio();
            sfxClick();
            slideActual = 0;
            aciertos = 0;
            totalPreguntas = 0;
            bloqueado = false;
            mostrarPantalla(pantallaSlide);
            renderSlide();
        });
    }

    if (btnRepasar) {
        btnRepasar.addEventListener('click', () => {
            sfxClick();
            slideActual = 0;
            aciertos = 0;
            totalPreguntas = 0;
            bloqueado = false;
            mostrarPantalla(pantallaIntro);
        });
    }

    console.log('📚 Lección 1: Cinemática cargada correctamente');
})();