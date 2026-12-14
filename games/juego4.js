// ============================================================
// JUEGO "QUIZ DE FÍSICA" - 7 CATEGORÍAS BASADAS EN EL LIBRO
// ============================================================

(function() {
    'use strict';

    // ---- DOM ----
    const pantallaIntro       = document.getElementById('pantalla4Intro');
    const pantallaCategorias  = document.getElementById('pantalla4Categorias');
    const pantallaJuego       = document.getElementById('pantalla4Juego');
    const pantallaResultados  = document.getElementById('pantalla4Resultados');
    const pantallaGameOver    = document.getElementById('pantalla4GameOver');

    const btnComenzar   = document.getElementById('btnComenzar4');
    const btnAleatorio  = document.getElementById('btnAleatorio4');
    const btnSiguiente  = document.getElementById('btnSiguienteCat4');
    const btnReintentar = document.getElementById('btnReintentar4');
    const btnReiniciarGO = document.getElementById('btnReiniciar4GO');
    const btnVolverGO   = document.getElementById('btnVolver4GO');

    const cat4Grid    = document.getElementById('cat4Grid');
    const puntos4El   = document.getElementById('puntos4');
    const vidas4El    = document.getElementById('vidas4');
    const racha4El    = document.getElementById('racha4');
    const progreso4El = document.getElementById('progreso4');

    const timer4Fill         = document.getElementById('timer4Fill');
    const categoriaActual4El = document.getElementById('categoriaActual4');
    const pregunta4TextoEl   = document.getElementById('pregunta4Texto');
    const opciones4Container = document.getElementById('opciones4Container');
    const feedback4El        = document.getElementById('feedback4');

    const result4Icono    = document.getElementById('result4Icono');
    const result4Titulo   = document.getElementById('result4Titulo');
    const result4Subtitulo = document.getElementById('result4Subtitulo');
    const result4Stats    = document.getElementById('result4Stats');
    const puntajeFinal4El = document.getElementById('puntajeFinal4');

    // ============================================================
    // DATOS: 7 CATEGORÍAS DEL LIBRO DE FÍSICA
    // ============================================================
    const categorias = [
        {
            id: 'recta',
            emoji: '➡️',
            nombre: 'Movimiento en línea recta',
            temas: 'MRU · MRUV · Velocidad · Aceleración',
            preguntas: [
                { p: '¿Qué caracteriza al Movimiento Rectilíneo Uniforme (MRU)?',
                  o: ['Velocidad constante en línea recta', 'Aceleración constante', 'Cambia de dirección siempre', 'Trayectoria circular'], c: 0 },
                { p: 'La aceleración se define como el cambio de:',
                  o: ['Posición en el tiempo', 'Velocidad en el tiempo', 'Fuerza por masa', 'Distancia recorrida'], c: 1 },
                { p: 'En MRUV, la gráfica velocidad-tiempo es:',
                  o: ['Una parábola', 'Una recta horizontal', 'Una recta inclinada', 'Un círculo'], c: 2 },
                { p: 'Un auto viaja a 20 m/s durante 5 s. ¿Qué distancia recorre?',
                  o: ['4 m', '25 m', '100 m', '50 m'], c: 2 },
                { p: 'La pendiente en una gráfica posición-tiempo representa:',
                  o: ['Aceleración', 'Velocidad', 'Distancia', 'Fuerza'], c: 1 },
                { p: 'Un vehículo acelera de 0 a 100 km/h en 12,22 s. Su aceleración aproximada es:',
                  o: ['1,97 m/s²', '2,27 m/s²', '3,5 m/s²', '9,8 m/s²'], c: 1 },
                { p: 'Si un cuerpo parte del reposo y acelera a 2 m/s², a los 5 s su velocidad es:',
                  o: ['5 m/s', '10 m/s', '2 m/s', '25 m/s'], c: 1 },
                { p: '¿Cuál es la unidad de velocidad en el SI?',
                  o: ['km/h', 'm/s', 'm/s²', 'N'], c: 1 },
                { p: 'En el MRU, la aceleración es:',
                  o: ['Constante y positiva', 'Constante y negativa', 'Cero', 'Variable'], c: 2 },
                { p: 'La ecuación v = v₀ + a·t corresponde a:',
                  o: ['MRU', 'MRUV', 'MCU', 'MAS'], c: 1 }
            ]
        },
        {
            id: 'dosdim',
            emoji: '↗️',
            nombre: 'Movimiento en dos dimensiones',
            temas: 'Vectores · Trayectorias · Tiro parabólico',
            preguntas: [
                { p: 'Un vector se caracteriza por tener:',
                  o: ['Solo magnitud', 'Magnitud, dirección y sentido', 'Solo dirección', 'Solo sentido'], c: 1 },
                { p: 'En el tiro parabólico, la componente horizontal de la velocidad:',
                  o: ['Aumenta siempre', 'Disminuye siempre', 'Permanece constante', 'Es cero'], c: 2 },
                { p: 'En el punto más alto de una trayectoria parabólica, la velocidad vertical es:',
                  o: ['Máxima', 'Igual a la horizontal', 'Cero', 'Negativa'], c: 2 },
                { p: 'La aceleración en el tiro parabólico es:',
                  o: ['Cero', '9,8 m/s² hacia abajo', '9,8 m/s² hacia arriba', 'Variable'], c: 1 },
                { p: 'El vector desplazamiento se calcula como:',
                  o: ['Posición inicial - posición final', 'Posición final - posición inicial', 'Distancia total', 'Solo la magnitud'], c: 1 },
                { p: 'Las magnitudes escalares se diferencian de las vectoriales porque:',
                  o: ['Tienen dirección', 'Solo tienen magnitud', 'Son más grandes', 'Son más pequeñas'], c: 1 },
                { p: 'En un tiro parabólico, el alcance máximo se logra con un ángulo de:',
                  o: ['30°', '45°', '60°', '90°'], c: 1 },
                { p: 'La trayectoria de un proyectil sin resistencia del aire es:',
                  o: ['Recta', 'Circular', 'Parabólica', 'Elíptica'], c: 2 },
                { p: 'La velocidad inicial de un proyectil se descompone en:',
                  o: ['Vx y Vy', 'Solo Vx', 'Solo Vy', 'V y a'], c: 0 },
                { p: 'El tiempo de vuelo de un proyectil depende de:',
                  o: ['Solo la velocidad inicial', 'Solo la gravedad', 'Ambas', 'Ninguna'], c: 2 }
            ]
        },
        {
            id: 'circular',
            emoji: '🔄',
            nombre: 'Movimiento circular',
            temas: 'MCU · MCUV · Velocidad angular',
            preguntas: [
                { p: 'La unidad de velocidad angular en el SI es:',
                  o: ['m/s', 'rad/s', 'rpm', 'Hz'], c: 1 },
                { p: 'El período en el MCU es:',
                  o: ['El número de vueltas por segundo', 'El tiempo de una vuelta completa', 'La distancia recorrida', 'La velocidad lineal'], c: 1 },
                { p: 'En el MCU, la aceleración es:',
                  o: ['Cero', 'Tangencial', 'Centrípeta (hacia el centro)', 'Nula'], c: 2 },
                { p: 'La frecuencia y el período se relacionan como:',
                  o: ['f = T', 'f = 1/T', 'f = T²', 'f = 2πT'], c: 1 },
                { p: 'La velocidad lineal en el MCU se calcula como:',
                  o: ['v = r·ω', 'v = r/ω', 'v = ω/r', 'v = ω²·r'], c: 0 },
                { p: 'En el MCUV, la aceleración angular es:',
                  o: ['Cero', 'Constante', 'Variable', 'Igual a la centrípeta'], c: 1 },
                { p: 'La aceleración centrípeta apunta:',
                  o: ['Hacia afuera del círculo', 'Hacia el centro del círculo', 'Tangente al círculo', 'Hacia arriba'], c: 1 },
                { p: 'Un cuerpo gira a 10 rpm. Su frecuencia en Hz es:',
                  o: ['10 Hz', '1/6 Hz', '6 Hz', '60 Hz'], c: 1 },
                { p: 'El vector velocidad en el MCU es siempre:',
                  o: ['Radial', 'Tangente a la trayectoria', 'Cero', 'Vertical'], c: 1 },
                { p: '¿Cuál es la unidad del período?',
                  o: ['Hz', 'rad/s', 's', 'm'], c: 2 }
            ]
        },
        {
            id: 'newton',
            emoji: '⚖️',
            nombre: 'Leyes de Newton',
            temas: 'Inercia · F = m·a · Acción-reacción',
            preguntas: [
                { p: 'La primera ley de Newton también se conoce como ley de:',
                  o: ['Acción y reacción', 'Inercia', 'Gravitación', 'Conservación'], c: 1 },
                { p: 'La segunda ley de Newton se expresa como:',
                  o: ['F = m·a', 'E = m·c²', 'F = m·v', 'P = m·g'], c: 0 },
                { p: 'La tercera ley de Newton establece que:',
                  o: ['A toda acción corresponde una reacción igual y opuesta', 'Todo cuerpo cae con la misma aceleración', 'La energía se conserva', 'F = m·a'], c: 0 },
                { p: 'La unidad de fuerza en el SI es:',
                  o: ['kg', 'm/s²', 'Newton (N)', 'Joule (J)'], c: 2 },
                { p: 'Un cuerpo en reposo tiende a permanecer en reposo por:',
                  o: ['La gravedad', 'La inercia', 'La fricción', 'La masa'], c: 1 },
                { p: 'La masa se mide en kilogramos y es una medida de:',
                  o: ['Peso', 'Inercia', 'Fuerza', 'Velocidad'], c: 1 },
                { p: 'El peso de un cuerpo se calcula como:',
                  o: ['P = m·g', 'P = m·v', 'P = m·a', 'P = m/t'], c: 0 },
                { p: 'En un DCL (diagrama de cuerpo libre) se representan:',
                  o: ['Solo fuerzas verticales', 'Todas las fuerzas que actúan', 'Solo el peso', 'Solo la normal'], c: 1 },
                { p: 'La fuerza normal actúa:',
                  o: ['En dirección al movimiento', 'Perpendicular a la superficie', 'Paralela al peso', 'En diagonal'], c: 1 },
                { p: 'La fuerza de rozamiento se opone:',
                  o: ['Al peso', 'Al movimiento', 'A la normal', 'A la masa'], c: 1 }
            ]
        },
        {
            id: 'vertical',
            emoji: '⬆️',
            nombre: 'Lanzamiento vertical',
            temas: 'Caída libre · Tiro vertical · Gravedad',
            preguntas: [
                { p: 'La aceleración de la gravedad en la Tierra es aproximadamente:',
                  o: ['5 m/s²', '9,8 m/s²', '12 m/s²', '3 m/s²'], c: 1 },
                { p: 'En el punto más alto de un lanzamiento vertical, la velocidad es:',
                  o: ['Máxima', 'Cero', 'Negativa', 'Igual a la inicial'], c: 1 },
                { p: 'La gravedad durante el ascenso:',
                  o: ['Acelera el cuerpo', 'Frena el cuerpo', 'No afecta', 'Es cero'], c: 1 },
                { p: '¿Quién demostró que todos los cuerpos caen al mismo tiempo sin importar su masa?',
                  o: ['Newton', 'Einstein', 'Galileo', 'Aristóteles'], c: 2 },
                { p: 'El tiempo de subida y el tiempo de bajada en un lanzamiento vertical son:',
                  o: ['Diferentes', 'Iguales', 'El de subida es mayor', 'Depende de la masa'], c: 1 },
                { p: 'La altura máxima en un lanzamiento vertical depende de:',
                  o: ['Solo la masa', 'Solo la velocidad inicial', 'Velocidad inicial y gravedad', 'Solo la gravedad'], c: 2 },
                { p: '¿Qué ocurre con la velocidad cuando el cuerpo cae?',
                  o: ['Aumenta', 'Disminuye', 'Permanece igual', 'Es cero'], c: 0 },
                { p: 'La masa de un cuerpo, en caída libre:',
                  o: ['Afecta la aceleración', 'No afecta la aceleración', 'Aumenta la gravedad', 'Disminuye la velocidad'], c: 1 },
                { p: 'En caída libre, la velocidad inicial es:',
                  o: ['9,8 m/s', 'Cero', 'Máxima', 'Negativa'], c: 1 },
                { p: 'La fórmula para calcular la altura en caída libre es:',
                  o: ['h = v·t', 'h = ½·g·t²', 'h = m·g', 'h = F/t'], c: 1 }
            ]
        },
        {
            id: 'elastica',
            emoji: '🌀',
            nombre: 'Fuerza elástica',
            temas: 'Ley de Hooke · Resortes · Deformación',
            preguntas: [
                { p: 'La ley de Hooke se expresa como:',
                  o: ['F = m·a', 'F = -k·x', 'F = m·g', 'F = k/x'], c: 1 },
                { p: 'La constante elástica k se mide en:',
                  o: ['N', 'N/m', 'm', 'kg'], c: 1 },
                { p: 'La fuerza elástica es proporcional a:',
                  o: ['La masa', 'La deformación', 'La velocidad', 'El tiempo'], c: 1 },
                { p: 'Dos resortes en paralelo: su constante equivalente es:',
                  o: ['k₁ + k₂', 'k₁ · k₂', 'k₁/k₂', '1/(k₁+k₂)'], c: 0 },
                { p: 'Dos resortes en serie: su constante equivalente se calcula como:',
                  o: ['k₁ + k₂', 'k₁ · k₂', '1/kT = 1/k₁ + 1/k₂', 'k₁ - k₂'], c: 2 },
                { p: 'Si se duplica la deformación de un resorte, la fuerza elástica:',
                  o: ['Se mantiene', 'Se duplica', 'Se reduce a la mitad', 'Se cuadruplica'], c: 1 },
                { p: 'El signo negativo en F = -k·x indica que la fuerza:',
                  o: ['Es pequeña', 'Se opone a la deformación', 'Es nula', 'Va hacia abajo'], c: 1 },
                { p: 'Un resorte se estira 0,02 m y tiene k = 100 N/m. La fuerza aplicada es:',
                  o: ['0,5 N', '2 N', '5 N', '50 N'], c: 1 },
                { p: 'La energía potencial elástica se calcula como:',
                  o: ['Ep = mgh', 'Ep = ½·k·x²', 'Ep = m·v²', 'Ep = F·d'], c: 1 },
                { p: 'Un resorte se comprime cuando:',
                  o: ['Se estira', 'Se acorta su longitud natural', 'Se calienta', 'Se enfría'], c: 1 }
            ]
        },
        {
            id: 'mas',
            emoji: '〰️',
            nombre: 'Movimiento armónico simple',
            temas: 'Péndulo · Oscilaciones · Período',
            preguntas: [
                { p: 'El Movimiento Armónico Simple (MAS) es un movimiento:',
                  o: ['Rectilíneo uniforme', 'Periódico y oscilatorio', 'Circular uniforme', 'Parabólico'], c: 1 },
                { p: 'El período de un péndulo simple depende de:',
                  o: ['La masa', 'La amplitud', 'La longitud', 'La gravedad y la masa'], c: 2 },
                { p: 'La fórmula del período del péndulo es:',
                  o: ['T = 2π√(L/g)', 'T = 2π√(g/L)', 'T = L/g', 'T = m·g'], c: 0 },
                { p: 'En el punto de equilibrio del MAS, la energía cinética es:',
                  o: ['Cero', 'Máxima', 'Media', 'Negativa'], c: 1 },
                { p: 'En los extremos del MAS, la energía cinética es:',
                  o: ['Máxima', 'Cero', 'Media', 'Negativa'], c: 1 },
                { p: 'La amplitud en el MAS es:',
                  o: ['La velocidad máxima', 'La máxima distancia al equilibrio', 'El período', 'La frecuencia'], c: 1 },
                { p: 'El período es el tiempo que tarda en:',
                  o: ['Media oscilación', 'Una oscilación completa', 'Dos oscilaciones', 'El doble de una oscilación'], c: 1 },
                { p: 'La frecuencia en el MAS se mide en:',
                  o: ['Segundos', 'Hertz (Hz)', 'Metros', 'Newtons'], c: 1 },
                { p: 'La energía mecánica en el MAS se conserva porque:',
                  o: ['No hay fuerzas', 'Solo actúan fuerzas conservativas', 'La masa es constante', 'La gravedad es cero'], c: 1 },
                { p: 'Si la longitud de un péndulo aumenta al doble, su período:',
                  o: ['Se duplica', 'Aumenta √2 veces', 'Se reduce a la mitad', 'No cambia'], c: 1 }
            ]
        }
    ];

    // ============================================================
    // ESTADO DEL JUEGO
    // ============================================================
    let categoriaActual = null;
    let preguntasMezcladas = [];
    let indicePregunta = 0;
    let puntos = 0;
    let vidas = 3;
    let racha = 0;
    let aciertos = 0;
    let fallos = 0;
    let tiempoLimite = 10;
    let tiempoRestante = 10;
    let timerInterval = null;
    let bloqueado = false;
    let juegoActivo = false;

    // ---- Audio ----
    let audioCtx = null;
    function initAudio() {
        if (!audioCtx) {
            try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); }
            catch(e) { return; }
        }
        if (audioCtx.state === 'suspended') audioCtx.resume();
        return audioCtx;
    }
    function playTone(freq, dur, type = 'sine', vol = 0.2) {
        if (!audioCtx || audioCtx.state !== 'running') return;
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
    function sfxAcierto() {
        playTone(523, 0.08, 'sine', 0.2);
        setTimeout(() => playTone(659, 0.08, 'sine', 0.2), 70);
        setTimeout(() => playTone(784, 0.12, 'sine', 0.2), 140);
    }
    function sfxError() {
        playTone(300, 0.15, 'sawtooth', 0.15);
        setTimeout(() => playTone(180, 0.25, 'sawtooth', 0.15), 150);
    }
    function sfxClick() { playTone(700, 0.05, 'square', 0.1); }
    function sfxGameOver() {
        playTone(400, 0.2, 'sawtooth', 0.15);
        setTimeout(() => playTone(300, 0.25, 'sawtooth', 0.15), 200);
        setTimeout(() => playTone(200, 0.4, 'sawtooth', 0.15), 450);
    }
    function sfxVictoria() {
        [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => playTone(f, 0.15, 'sine', 0.2), i * 100));
    }

    // ============================================================
    // UTILIDADES
    // ============================================================
    function mostrarPantalla(pantalla) {
        document.querySelectorAll('.pantalla4').forEach(p => p.classList.remove('activa'));
        if (pantalla) pantalla.classList.add('activa');
    }

    function shuffle(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    // ============================================================
    // CONSTRUCCIÓN DE CATEGORÍAS
    // ============================================================
    function construirCategorias() {
        cat4Grid.innerHTML = '';
        categorias.forEach(cat => {
            const div = document.createElement('div');
            div.className = 'cat4-card';
            div.innerHTML = `
                <span class="cat4-emoji">${cat.emoji}</span>
                <span class="cat4-nombre">${cat.nombre}</span>
                <span class="cat4-temas">${cat.temas}</span>
            `;
            div.addEventListener('click', () => {
                sfxClick();
                iniciarCategoria(cat);
            });
            cat4Grid.appendChild(div);
        });
    }

    // ============================================================
    // INICIAR CATEGORÍA
    // ============================================================
    function iniciarCategoria(cat) {
        categoriaActual = cat;
        preguntasMezcladas = shuffle(cat.preguntas).slice(0, 10);
        indicePregunta = 0;
        aciertos = 0;
        fallos = 0;
        racha = 0;
        // Las vidas y puntos se mantienen entre categorías
        if (vidas <= 0) vidas = 3;
        categoriaActual4El.textContent = cat.emoji + ' ' + cat.nombre;
        mostrarPantalla(pantallaJuego);
        juegoActivo = true;
        cargarPregunta();
    }

    function iniciarAleatorio() {
        const todasPreguntas = [];
        categorias.forEach(cat => {
            cat.preguntas.forEach(p => {
                todasPreguntas.push({ ...p, categoria: cat.nombre, emoji: cat.emoji });
            });
        });
        categoriaActual = {
            id: 'aleatorio',
            emoji: '🎲',
            nombre: 'Modo Aleatorio',
            preguntas: shuffle(todasPreguntas).slice(0, 10)
        };
        preguntasMezcladas = categoriaActual.preguntas;
        indicePregunta = 0;
        aciertos = 0;
        fallos = 0;
        racha = 0;
        if (vidas <= 0) vidas = 3;
        categoriaActual4El.textContent = '🎲 Modo Aleatorio';
        mostrarPantalla(pantallaJuego);
        juegoActivo = true;
        cargarPregunta();
    }

    // ============================================================
    // CARGAR PREGUNTA
    // ============================================================
    function cargarPregunta() {
        if (indicePregunta >= preguntasMezcladas.length) {
            finalizarCategoria();
            return;
        }

        bloqueado = false;
        feedback4El.textContent = '';
        feedback4El.className = 'quiz4-feedback';

        const q = preguntasMezcladas[indicePregunta];
        progreso4El.textContent = (indicePregunta + 1) + '/' + preguntasMezcladas.length;
        pregunta4TextoEl.textContent = q.p;

        // Crear opciones
        opciones4Container.innerHTML = '';
        const letras = ['A', 'B', 'C', 'D'];
        q.o.forEach((op, i) => {
            const btn = document.createElement('button');
            btn.className = 'opcion4-btn';
            btn.innerHTML = `<span class="opcion4-letra">${letras[i]}</span><span>${op}</span>`;
            btn.dataset.index = i;
            btn.addEventListener('click', () => responder(i, q.c));
            opciones4Container.appendChild(btn);
        });

        actualizarHUD();

        // Iniciar timer
        iniciarTimer();
    }

    // ============================================================
    // TIMER
    // ============================================================
    function iniciarTimer() {
        clearInterval(timerInterval);
        tiempoRestante = tiempoLimite;
        timer4Fill.style.width = '100%';
        timer4Fill.classList.remove('peligro');

        timerInterval = setInterval(() => {
            tiempoRestante -= 0.1;
            const pct = Math.max(0, (tiempoRestante / tiempoLimite) * 100);
            timer4Fill.style.width = pct + '%';
            if (pct < 30) timer4Fill.classList.add('peligro');
            if (tiempoRestante <= 0) {
                clearInterval(timerInterval);
                tiempoAgotado();
            }
        }, 100);
    }

    function tiempoAgotado() {
        if (bloqueado) return;
        bloqueado = true;
        sfxError();
        const q = preguntasMezcladas[indicePregunta];
        const btns = opciones4Container.querySelectorAll('.opcion4-btn');
        btns.forEach((btn, idx) => {
            btn.disabled = true;
            if (idx === q.c) btn.classList.add('correcta');
        });
        feedback4El.textContent = '⏰ ¡Se acabó el tiempo!';
        feedback4El.className = 'quiz4-feedback incorrecto';
        fallos++;
        racha = 0;
        vidas--;
        actualizarHUD();
        setTimeout(() => {
            if (vidas <= 0) { gameOver(); }
            else { indicePregunta++; cargarPregunta(); }
        }, 1800);
    }

    // ============================================================
    // RESPONDER
    // ============================================================
    function responder(seleccion, correcta) {
        if (bloqueado) return;
        bloqueado = true;
        clearInterval(timerInterval);

        const btns = opciones4Container.querySelectorAll('.opcion4-btn');
        btns.forEach((btn, idx) => {
            btn.disabled = true;
            if (idx === correcta) btn.classList.add('correcta');
            else if (idx === seleccion) btn.classList.add('incorrecta');
        });

        if (seleccion === correcta) {
            sfxAcierto();
            racha++;
            aciertos++;
            // Puntos por velocidad
            const bonusTiempo = Math.round(tiempoRestante * 5);
            let puntosBase = 100 + bonusTiempo;
            // Bonus racha
            if (racha >= 3) {
                puntosBase *= 2;
                feedback4El.textContent = `🔥 ¡Racha x2! +${puntosBase} pts`;
            } else {
                feedback4El.textContent = `✅ ¡Correcto! +${puntosBase} pts`;
            }
            feedback4El.className = 'quiz4-feedback correcto';
            puntos += puntosBase;
        } else {
            sfxError();
            racha = 0;
            fallos++;
            vidas--;
            feedback4El.textContent = '❌ Incorrecto';
            feedback4El.className = 'quiz4-feedback incorrecto';
        }

        actualizarHUD();

        setTimeout(() => {
            if (vidas <= 0) { gameOver(); }
            else { indicePregunta++; cargarPregunta(); }
        }, 1800);
    }

    // ============================================================
    // HUD
    // ============================================================
    function actualizarHUD() {
        puntos4El.textContent = puntos;
        vidas4El.textContent = '❤️'.repeat(Math.max(0, vidas));
        racha4El.textContent = racha + '🔥';
    }

    // ============================================================
    // FINALIZAR CATEGORÍA
    // ============================================================
    function finalizarCategoria() {
        juegoActivo = false;
        clearInterval(timerInterval);

        const total = aciertos + fallos;
        const pct = total > 0 ? Math.round((aciertos / total) * 100) : 0;

        let icono, titulo, subtitulo;
        if (pct === 100) {
            icono = '🏆';
            titulo = '¡PERFECTO!';
            subtitulo = 'Has respondido todo correctamente. ¡Eres un maestro de la física!';
        } else if (pct >= 70) {
            icono = '🥇';
            titulo = '¡Excelente!';
            subtitulo = 'Dominas muy bien el tema. ¡Sigue así!';
        } else if (pct >= 50) {
            icono = '🥈';
            titulo = '¡Buen trabajo!';
            subtitulo = 'Tienes bases sólidas, pero puedes mejorar.';
        } else {
            icono = '📚';
            titulo = 'Sigue estudiando';
            subtitulo = 'Repasa el tema y vuelve a intentarlo. ¡Puedes mejorar!';
        }

        result4Icono.textContent = icono;
        result4Titulo.textContent = titulo;
        result4Subtitulo.textContent = subtitulo;
        result4Stats.innerHTML = `
            ✅ Aciertos: <strong>${aciertos}</strong><br>
            ❌ Fallos: <strong>${fallos}</strong><br>
            🎯 Precisión: <strong>${pct}%</strong><br>
            ⭐ Puntos totales: <strong>${puntos}</strong>
        `;

        sfxVictoria();
        mostrarPantalla(pantallaResultados);
    }

    // ============================================================
    // GAME OVER
    // ============================================================
    function gameOver() {
        juegoActivo = false;
        clearInterval(timerInterval);
        sfxGameOver();
        puntajeFinal4El.textContent = puntos;
        mostrarPantalla(pantallaGameOver);
    }

    // ============================================================
    // RESET
    // ============================================================
    function resetCompleto() {
        puntos = 0;
        vidas = 3;
        racha = 0;
        aciertos = 0;
        fallos = 0;
        indicePregunta = 0;
        categoriaActual = null;
        juegoActivo = false;
        clearInterval(timerInterval);
        mostrarPantalla(pantallaIntro);
    }

    // ============================================================
    // EVENTOS
    // ============================================================
    if (btnComenzar) btnComenzar.addEventListener('click', () => {
        initAudio();
        sfxClick();
        construirCategorias();
        mostrarPantalla(pantallaCategorias);
    });

    if (btnAleatorio) btnAleatorio.addEventListener('click', () => {
        initAudio();
        sfxClick();
        iniciarAleatorio();
    });

    if (btnSiguiente) btnSiguiente.addEventListener('click', () => {
        sfxClick();
        construirCategorias();
        mostrarPantalla(pantallaCategorias);
    });

    if (btnReintentar) btnReintentar.addEventListener('click', () => {
        sfxClick();
        if (categoriaActual) {
            iniciarCategoria(categoriaActual.id === 'aleatorio' ? categorias[0] : categoriaActual);
        } else {
            construirCategorias();
            mostrarPantalla(pantallaCategorias);
        }
    });

    if (btnReiniciarGO) btnReiniciarGO.addEventListener('click', () => {
        sfxClick();
        resetCompleto();
        construirCategorias();
        mostrarPantalla(pantallaCategorias);
    });

    if (btnVolverGO) btnVolverGO.addEventListener('click', () => {
        window.location.href = '../html/index.html';
    });

    // Inicializar
    construirCategorias();
    console.log('🧠 Quiz de Física cargado correctamente');
})();