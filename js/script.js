document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. Lógica del Menú Móvil
    // ==========================================
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // ==========================================
    // 2. Lógica del Agente Flotante (Chat)
    // ==========================================
    const agentBtn = document.getElementById('agentToggleBtn'); 
    const agentPanel = document.getElementById('agentPanel');
    const agentMinimize = document.getElementById('chatMinimizeFloat');
    
    if (agentBtn && agentPanel) {
        agentBtn.addEventListener('click', () => agentPanel.classList.toggle('active'));
    }
    if (agentMinimize) {
        agentMinimize.addEventListener('click', () => agentPanel.classList.remove('active'));
    }

    // ==========================================
    // 3. FUNCIÓN AUXILIAR PARA CERRAR VENTANAS
    // ==========================================
    function cerrarOtrasVentanas() {
        if (agentPanel) agentPanel.classList.remove('active');
        document.querySelectorAll('.modal-diapo').forEach(m => m.classList.remove('active'));
        
        document.querySelectorAll('.modal-overlay-iframe').forEach(m => {
            m.classList.remove('active');
            const iframe = m.querySelector('iframe');
            if (iframe) iframe.src = ""; 
        });

        const modalGuia = document.getElementById('modalGuia');
        if (modalGuia) modalGuia.classList.remove('active');
        const nubeLeccion = document.getElementById('nubeLeccion');
        if (nubeLeccion) nubeLeccion.classList.remove('active');
    }

    // ==========================================
    // 4. LÓGICA DE LOS JUEGOS (MODALES IFRAME)
    // ==========================================
    const juegos = [
        { btn: 'btnAbrirModalJuego', modal: 'modalJuego', cerrar: 'cerrarModalJuego', iframe: 'iframeJuego', src: '../games/juego.html' },
        { btn: 'btnAbrirModalJuego2', modal: 'modalJuego2', cerrar: 'cerrarModalJuego2', iframe: 'iframeJuego2', src: '../games/juego2.html' },
        { btn: 'btnAbrirModalJuego3', modal: 'modalJuego3', cerrar: 'cerrarModalJuego3', iframe: 'iframeJuego3', src: '../games/juego3.html' },
        { btn: 'btnAbrirModalJuego4', modal: 'modalJuego4', cerrar: 'cerrarModalJuego4', iframe: 'iframeJuego4', src: '../games/juego4.html' }
    ];

    juegos.forEach(juego => {
        const btn = document.getElementById(juego.btn);
        const modal = document.getElementById(juego.modal);
        const cerrar = document.getElementById(juego.cerrar);
        const iframe = document.getElementById(juego.iframe);

        if (btn && modal) {
            btn.addEventListener('click', () => {
                cerrarOtrasVentanas();
                if (iframe) iframe.src = juego.src; 
                modal.classList.add('active');
            });
        }
        
        if (cerrar && modal) {
            cerrar.addEventListener('click', () => {
                modal.classList.remove('active');
                if (iframe) iframe.src = ""; 
            });
        }

        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                    if (iframe) iframe.src = ""; 
                }
            });
        }
    });

    // ==========================================
    // 5. LÓGICA DE LAS PRESENTACIONES (UNIDAD 1)
    // ==========================================
    const slidesUnidad1 = [
        { type: 'cover', badge: 'Física • 2.º Bachillerato', title: 'Movimiento en Línea Recta', subtitle: 'Estudio fundamental de la cinemática en una dimensión: posición, velocidad y aceleración.' },
        { type: 'content', title: 'Conceptos de Cinemática', icon: 'fa-brain', body: '<p>Comprender cómo se mueven los objetos <strong>sin considerar las fuerzas</strong> que originan dicho movimiento.</p>' },
        { type: 'cards3', title: 'Marco y Posición', cards: [
            { icon: 'fa-compass', title: 'Sistema de Referencia', text: 'Punto u objeto fijo desde el cual observamos y medimos cualquier cambio de posición.' },
            { icon: 'fa-map-marker-alt', title: 'Posición (x)', text: 'Ubicación exacta de una partícula sobre la recta en un instante determinado.' },
            { icon: 'fa-route', title: 'Trayectoria', text: 'Línea imaginaria continua formada por todos los puntos que recorre el móvil.' }
        ]},
        { type: 'content', title: 'Desplazamiento y Distancia', icon: 'fa-arrows-alt-h', body: '<ul><li><strong>Desplazamiento (Δx):</strong> Vector que une la posición inicial con la final.</li><li><strong>Distancia (d):</strong> Longitud total de la trayectoria efectivamente recorrida.</li><li>En línea recta sin retorno, la distancia y el módulo del desplazamiento coinciden.</li><li>Si el móvil regresa al origen, el desplazamiento neto es cero.</li></ul><div class="formula-box">Δx = x₂ − x₁</div>' },
        { type: 'cards2', title: 'Rapidez vs. Velocidad', cards: [
            { icon: 'fa-tachometer-alt', title: 'Rapidez (Escalar)', text: 'Indica qué tan rápido se mueve un objeto, independientemente de la dirección. Unidad SI: m/s.' },
            { icon: 'fa-location-arrow', title: 'Velocidad (Vectorial)', text: 'Relaciona el cambio de posición con el tiempo. Posee módulo, dirección y sentido (+/−).' }
        ]},
        { type: 'content', title: 'Velocidad Media', icon: 'fa-stopwatch', body: '<p>La <strong>velocidad media</strong> es el cociente entre el desplazamiento efectuado y el tiempo empleado.</p><p>La <strong>velocidad instantánea</strong> refleja el valor en un instante exacto (ej. velocímetro).</p><div class="formula-box">v̄ = Δx / Δt</div>' },
        { type: 'content', title: 'Concepto de Aceleración', icon: 'fa-gauge-high', body: '<p>La aceleración evalúa la <strong>rapidez con que varía la velocidad</strong> respecto al tiempo.</p><ul><li>Si la velocidad aumenta en el sentido del movimiento → aceleración <strong>positiva</strong>.</li><li>Si disminuye (frenado) → aceleración <strong>negativa</strong> o desaceleración.</li></ul><div class="formula-box">a = Δv / Δt</div>' },
        { type: 'highlight', title: 'Movimiento Uniforme MRU', subtitle: 'Trayectoria rectilínea a velocidad constante y aceleración estrictamente nula.', icon: 'fa-equals' },
        { type: 'content', title: 'Claves del MRU', icon: 'fa-key', body: '<ul><li>✓ <strong>Velocidad constante:</strong> No cambia en módulo, dirección ni sentido.</li><li>✓ <strong>Aceleración nula:</strong> Al no haber variación de velocidad, a = 0.</li><li>✓ <strong>Tiempos iguales, distancias iguales:</strong> Recorre espacios idénticos en intervalos homogéneos.</li><li>✓ <strong>Trayectoria recta:</strong> El desplazamiento ocurre sobre una misma línea unidimensional.</li></ul>' },
        { type: 'formula', title: 'Ecuación del MRU', subtitle: 'Ecuación Horaria de Posición', formulas: ['x = x₀ + v · t'], body: '<p>Donde <strong>x₀</strong> es la posición inicial y <strong>v</strong> es la velocidad constante.</p>' },
        { type: 'cards2', title: 'Gráficas del MRU', cards: [
            { icon: 'fa-chart-line', title: 'Posición - Tiempo (x-t)', text: 'Es una recta inclinada. La pendiente equivale directamente a la velocidad constante.' },
            { icon: 'fa-chart-bar', title: 'Velocidad - Tiempo (v-t)', text: 'Recta horizontal paralela al eje t. El área bajo la recta representa la distancia recorrida.' }
        ]},
        { type: 'highlight', title: 'Movimiento Variado MRUV', subtitle: 'Movimiento en línea recta donde la velocidad cambia uniformemente debido a una aceleración constante.', icon: 'fa-arrow-trend-up' },
        { type: 'cards3', title: 'Fundamentos del MRUV', cards: [
            { icon: 'fa-gauge', title: 'Aceleración Constante', text: 'La magnitud de la aceleración no cambia a lo largo de todo el movimiento.' },
            { icon: 'fa-arrow-trend-up', title: 'Movimiento Acelerado', text: 'El módulo de la velocidad aumenta cuando aceleración y velocidad tienen igual signo.' },
            { icon: 'fa-arrow-trend-down', title: 'Movimiento Retardado', text: 'La velocidad disminuye cuando la aceleración se opone al sentido de la velocidad.' }
        ]},
        { type: 'formula', title: 'Ecuaciones del MRUV', subtitle: 'Fórmulas fundamentales', formulas: ['v = v₀ + a · t', 'x = x₀ + v₀ · t + ½ · a · t²', 'v² = v₀² + 2a · Δx'] },
        { type: 'content', title: 'Gráfica Velocidad - Tiempo', icon: 'fa-chart-area', body: '<p>La <strong>pendiente</strong> de la recta representa la aceleración constante (a).</p><p>El <strong>área bajo la curva</strong> es el desplazamiento (Δx).</p><div class="formula-box">Área = Δx</div>' },
        { type: 'content', title: 'Pruebas de Aceleración', icon: 'fa-car-side', body: '<p>Las pruebas automotrices miden el tiempo necesario para acelerar de 0 a 100 km/h.</p><p><strong>A menor tiempo</strong> en alcanzar la velocidad objetivo, <strong>mayor es la aceleración</strong> producida por el motor.</p>' },
        { type: 'comparison', title: 'Comparativa MRU y MRUV', headers: ['Parámetro Físico', 'MRU (Uniforme)', 'MRUV (Variado)'], rows: [['Trayectoria', 'Línea recta', 'Línea recta'],['Velocidad', 'Constante (sin cambios)', 'Variable uniformemente'],['Aceleración', 'Nula (a = 0)', 'Constante (a ≠ 0)'],['Gráfica Posición (x-t)', 'Línea recta inclinada', 'Parábola curva']] },
        { type: 'steps', title: 'Resolución de Problemas', steps: [
            { icon: 'fa-book-open', title: 'Lectura', text: 'Identifica los datos dados e incógnitas del ejercicio.' },
            { icon: 'fa-crosshairs', title: 'Origen', text: 'Establece el marco de referencia y los signos.' },
            { icon: 'fa-calculator', title: 'Ecuación', text: 'Selecciona la fórmula según MRU o MRUV.' },
            { icon: 'fa-check', title: 'Unidades', text: 'Verifica y despeja valores en el Sistema Internacional.' }
        ]},
        { type: 'content', title: 'Caso Real: Google Maps', icon: 'fa-map', body: '<p>Las aplicaciones de mapas dividen las rutas en <strong>tramos rectos</strong> para calcular tiempos estimados de llegada.</p><p>Utilizan modelos de <strong>velocidad media</strong> y límites permisibles en carretera para estimar el desplazamiento total.</p>' },
        { type: 'end', title: '¿Preguntas?', subtitle: 'Repaso completado: Movimiento Rectilíneo Uniforme (MRU) y Variado (MRUV).', footer: 'Física • Segundo de Bachillerato General' }
    ];

    let diapoActual = 0;
    let diapoSlides = [];

    window.abrirDiapoUnidad1 = function() {
        cerrarOtrasVentanas();
        diapoSlides = slidesUnidad1;
        diapoActual = 0;
        const modal = document.getElementById('modalDiapoUnidad1');
        if (!modal) return;
        modal.classList.add('active');
        renderDiapo();
        document.body.style.overflow = 'hidden';
    };

    function cerrarDiapo() {
        const modal = document.getElementById('modalDiapoUnidad1');
        if (modal) modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    window.diapoPrev = function() { if (diapoActual > 0) { diapoActual--; renderDiapo(); } };
    window.diapoNext = function() { if (diapoActual < diapoSlides.length - 1) { diapoActual++; renderDiapo(); } };

    function renderDiapo() {
        const s = diapoSlides[diapoActual];
        const body = document.getElementById('diapoBodyUnidad1');
        const title = document.getElementById('diapoTitle');
        const badge = document.getElementById('diapoBadge');
        const contador = document.getElementById('diapoContador');
        if (!body || !title || !badge || !contador) return;

        let html = '', titleTxt = s.title || '', badgeTxt = 'Unidad 1';

        switch (s.type) {
            case 'cover': html = `<div class="diapo-cover"><div class="diapo-cover-badge">${s.badge || ''}</div><h1>${s.title}</h1><p>${s.subtitle || ''}</p></div>`; titleTxt = ''; badgeTxt = 'Portada'; break;
            case 'highlight': html = `<div class="diapo-highlight"><div class="diapo-highlight-icon"><i class="fas ${s.icon || 'fa-star'}"></i></div><h2>${s.title}</h2><p>${s.subtitle || ''}</p></div>`; titleTxt = 'Concepto Clave'; badgeTxt = 'MRU / MRUV'; break;
            case 'content': html = `<div class="diapo-content-slide"><h3 class="diapo-subtitle"><i class="fas ${s.icon || 'fa-info-circle'}"></i> ${s.title}</h3><div class="diapo-text">${s.body}</div></div>`; break;
            case 'cards2': case 'cards3': html = `<div><h3 class="diapo-subtitle">${s.title}</h3><div class="diapo-cards-grid ${s.type === 'cards2' ? 'cols-2' : 'cols-3'}">${s.cards.map(c => `<div class="diapo-card"><div class="diapo-card-icon"><i class="fas ${c.icon}"></i></div><h4>${c.title}</h4><p>${c.text}</p></div>`).join('')}</div></div>`; break;
            case 'formula': html = `<div class="diapo-formula-slide"><h3 class="diapo-subtitle">${s.title}</h3>${s.subtitle ? `<p class="diapo-formula-sub">${s.subtitle}</p>` : ''}${s.formulas.map(f => `<div class="formula-box">${f}</div>`).join('')}${s.body ? `<div class="diapo-text">${s.body}</div>` : ''}</div>`; break;
            case 'comparison': html = `<div><h3 class="diapo-subtitle">${s.title}</h3><table class="diapo-table"><thead><tr>${s.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${s.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`; break;
            case 'steps': html = `<div><h3 class="diapo-subtitle">${s.title}</h3><div class="diapo-steps">${s.steps.map((st, i) => `<div class="diapo-step"><div class="diapo-step-num">${i + 1}</div><div class="diapo-step-icon"><i class="fas ${st.icon}"></i></div><h4>${st.title}</h4><p>${st.text}</p></div>`).join('')}</div></div>`; break;
            case 'end': html = `<div class="diapo-end"><div class="diapo-end-icon">🎓</div><h1>${s.title}</h1><p>${s.subtitle || ''}</p><div class="diapo-end-footer">${s.footer || ''}</div></div>`; titleTxt = 'Fin de la presentación'; badgeTxt = 'Gracias'; break;
        }

        body.innerHTML = html;
        body.scrollTop = 0;
        title.textContent = titleTxt;
        badge.textContent = badgeTxt;
        contador.textContent = `${diapoActual + 1} / ${diapoSlides.length}`;
        
        const prevBtn = document.getElementById('btnDiapoPrev');
        const nextBtn = document.getElementById('btnDiapoNext');
        if(prevBtn) prevBtn.disabled = diapoActual === 0;
        if(nextBtn) nextBtn.disabled = diapoActual === diapoSlides.length - 1;
    }

    document.addEventListener('keydown', (e) => {
        const modal = document.getElementById('modalDiapoUnidad1');
        if (!modal || !modal.classList.contains('active')) return;
        if (e.key === 'ArrowRight') diapoNext();
        if (e.key === 'ArrowLeft') diapoPrev();
        if (e.key === 'Escape') cerrarDiapo();
    });

    const modalDiapo1 = document.getElementById('modalDiapoUnidad1');
    if (modalDiapo1) {
        modalDiapo1.addEventListener('click', (e) => { if (e.target === modalDiapo1) cerrarDiapo(); });
    }

    // ==========================================
    // 6. LÓGICA DE LAS LECCIONES (QUIZ DE 10 PREGUNTAS)
    // ==========================================
    const nubeOverlay = document.getElementById('nubeLeccion');
    const nubeBody = document.getElementById('nubeBody');
    const nubeTitulo = document.getElementById('nubeTitulo');
    const nubeSubtitulo = document.getElementById('nubeSubtitulo');
    const nubeIcon = document.getElementById('nubeIcon');
    const nubeCerrar = document.getElementById('nubeCerrar');
    const nubeFooter = document.getElementById('nubeFooter');
    const nubeEntendido = document.getElementById('nubeEntendido');

    let currentLessonData = null;
    let currentQuestionIndex = 0;
    let score = 0;

    const leccionesData = {
        l1: {
            titulo: "Movimiento Rectilíneo",
            subtitulo: "Cinemática en 1D",
            icono: "fa-car",
            preguntas: [
                { q: "¿Qué estudia la cinemática?", o: ["Las fuerzas", "El movimiento", "La energía"], c: 1 },
                { q: "¿Cuál es la unidad de velocidad en el S.I.?", o: ["m/s", "km/h", "m/s²"], c: 0 },
                { q: "En el MRU, la aceleración es...", o: ["Constante", "Nula", "Variable"], c: 1 },
                { q: "Si un auto frena, su aceleración es...", o: ["Positiva", "Negativa", "Cero"], c: 1 },
                { q: "En una gráfica x-t de MRU, la pendiente representa...", o: ["La aceleración", "La velocidad", "La distancia"], c: 1 },
                { q: "¿Qué significa MRUV?", o: ["Movimiento Recto Uniforme Veloz", "Movimiento Rectilíneo Uniformemente Variado", "Movimiento Recto Variable"], c: 1 },
                { q: "Si un móvil parte del reposo, su velocidad inicial es...", o: ["Cero", "Máxima", "Negativa"], c: 0 },
                { q: "La fórmula v = v₀ + a·t pertenece a...", o: ["MRU", "MRUV", "Caída libre"], c: 1 },
                { q: "En MRU, si la velocidad es 5 m/s, tras 2 segundos recorrió...", o: ["5 m", "10 m", "15 m"], c: 1 },
                { q: "¿Qué mide el velocímetro de un auto?", o: ["Rapidez instantánea", "Aceleración", "Distancia total"], c: 0 }
            ]
        }
    };

    document.querySelectorAll('.btn-abrir-leccion').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            cerrarOtrasVentanas(); 
            const id = btn.getAttribute('data-leccion');
            const data = leccionesData[id];
            
            if(data) {
                currentLessonData = data;
                currentQuestionIndex = 0;
                score = 0;
                nubeTitulo.textContent = data.titulo;
                nubeSubtitulo.textContent = data.subtitulo;
                nubeIcon.innerHTML = `<i class="fas ${data.icono}"></i>`;
                nubeFooter.style.display = 'none';
                nubeOverlay.classList.add('active');
                renderQuestion();
            }
        });
    });

    function renderQuestion() {
        if (currentQuestionIndex >= 10) {
            showResults();
            return;
        }

        const q = currentLessonData.preguntas[currentQuestionIndex];
        const progreso = ((currentQuestionIndex) / 10) * 100;

        let html = `
            <div class="quiz-container">
                <div class="quiz-progress-container">
                    <div class="quiz-progress-bar" style="width: ${progreso}%"></div>
                </div>
                <div class="quiz-header">
                    <span>Pregunta ${currentQuestionIndex + 1} de 10</span>
                    <span class="quiz-score-badge">✅ Aciertos: ${score}</span>
                </div>
                <div class="quiz-question-text">${q.q}</div>
                <div class="quiz-options-list" id="quizOptions">
        `;

        q.o.forEach((opcion, index) => {
            html += `<button class="quiz-option-btn" onclick="checkAnswer(${index}, this)">${opcion}</button>`;
        });

        html += `
                </div>
                <button class="quiz-next-btn" id="quizNextBtn" onclick="nextQuestion()">Siguiente Pregunta <i class="fas fa-arrow-right"></i></button>
            </div>
        `;

        nubeBody.innerHTML = html;
    }

    window.checkAnswer = function(selectedIndex, btnElement) {
        const q = currentLessonData.preguntas[currentQuestionIndex];
        const buttons = document.querySelectorAll('.quiz-option-btn');
        const nextBtn = document.getElementById('quizNextBtn');

        buttons.forEach(btn => btn.disabled = true);

        if (selectedIndex === q.c) {
            btnElement.classList.add('correct');
            score++;
        } else {
            btnElement.classList.add('wrong');
            buttons[q.c].classList.add('correct');
        }

        document.querySelector('.quiz-score-badge').innerHTML = `✅ Aciertos: ${score}`;
        nextBtn.style.display = 'block';
    };

    window.nextQuestion = function() {
        currentQuestionIndex++;
        renderQuestion();
    };

    function showResults() {
        const errores = 10 - score;
        let mensaje = "", icono = "", color = "";

        if (score >= 9) { mensaje = "¡Excelente! Eres un maestro de la física. 🌟"; icono = "🏆"; color = "#4caf50"; }
        else if (score >= 7) { mensaje = "¡Muy bien! Tienes una gran base. ⭐"; icono = "🎉"; color = "#8bc34a"; }
        else if (score >= 5) { mensaje = "¡Aprobado! Pero puedes mejorar. 📚"; icono = "👍"; color = "#f9a825"; }
        else { mensaje = "Sigue practicando, ¡la práctica hace al maestro! 💪"; icono = "🤔"; color = "#f44336"; }

        let html = `
            <div class="quiz-result-screen">
                <div class="quiz-result-icon">${icono}</div>
                <div class="quiz-result-title">¡Lección Completada!</div>
                <div class="quiz-result-msg" style="color: ${color}">${mensaje}</div>
                <div class="quiz-result-score">
                    <div class="quiz-stat-box"><h4>${score}</h4><p>Aciertos</p></div>
                    <div class="quiz-stat-box fails"><h4>${errores}</h4><p>Errores</p></div>
                </div>
            </div>
        `;
        nubeBody.innerHTML = html;
        nubeFooter.style.display = 'flex';
    }

    const cerrarNube = () => { nubeOverlay.classList.remove('active'); };
    if(nubeCerrar) nubeCerrar.addEventListener('click', cerrarNube);
    if(nubeEntendido) nubeEntendido.addEventListener('click', cerrarNube);
    if(nubeOverlay) {
        nubeOverlay.addEventListener('click', (e) => {
            if (e.target === nubeOverlay) cerrarNube();
        });
    }

    // ==========================================
    // 7. LÓGICA DEL AGENTE DE IA (POLLINATIONS)
    // ==========================================
    
    // 🔴 IMPORTANTE: Reemplaza esto con tu clave COMPLETA que empieza con sk_...
    const API_KEY_POLLINATIONS = 'AQ.Ab8RN6LJNU2ayYzGTXE6ccv5i4PXpUc0PnpNCVPz-dMD6rMjKw'; 
    
    const POLLINATIONS_URL = 'https://text.pollinations.ai/openai';

    const chatInput = document.getElementById('heroChatInput');
    const chatSendBtn = document.getElementById('heroChatSend');
    const chatMessages = document.getElementById('heroChatMessages');

    function addMessageToChat(role, text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${role}`;
        
        const avatarHTML = role === 'user' 
            ? `<div class="message-avatar"><i class="fas fa-user"></i></div>`
            : `<div class="message-avatar"><i class="fas fa-robot"></i></div>`;

        messageDiv.innerHTML = `
            ${avatarHTML}
            <div class="message-bubble">
                <p>${text}</p>
            </div>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot';
        typingDiv.id = 'typingIndicator';
        typingDiv.innerHTML = `
            <div class="message-avatar"><i class="fas fa-robot"></i></div>
            <div class="message-bubble">
                <div class="typing-indicator">
                    <span></span><span></span><span></span>
                </div>
            </div>
        `;
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function removeTypingIndicator() {
        const typing = document.getElementById('typingIndicator');
        if (typing) typing.remove();
    }

    async function enviarMensajeIA(mensajeUsuario) {
        addMessageToChat('user', mensajeUsuario);
        showTypingIndicator();

        const payload = {
            model: "openai",
            messages: [
                { 
                    role: "system", 
                    // 👇 AQUÍ ESTÁ LA CONFIGURACIÓN ESTRICTA DE FÍSICA 👇
                    content: "Eres 'DeepFísica', un tutor de inteligencia artificial estrictamente especializado en FÍSICA de segundo de bachillerato. Tu ÚNICA función es responder dudas sobre cinemática, dinámica, energía, leyes de Newton, circuitos, movimiento y temas relacionados. REGLA ESTRICTA: Si el usuario te pregunta sobre CUALQUIER otro tema (historia, cocina, programación, chistes, etc.), debes negarte amablemente diciendo: 'Lo siento, soy un tutor especializado únicamente en Física. ¿Tienes alguna duda sobre cinemática o dinámica?'. Responde de forma clara, amigable y concisa, sin rodeos." 
                },
                { 
                    role: "user", 
                    content: mensajeUsuario 
                }
            ],
            temperature: 0.4 // Temperatura baja para que sea obediente y no invente cosas fuera de tema
        };

        try {
            const response = await fetch(POLLINATIONS_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${API_KEY_POLLINATIONS}` 
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errorData = await response.json();
                console.error("Error detallado de Pollinations:", errorData);
                throw new Error(`Error HTTP: ${response.status}`);
            }

            const data = await response.json();
            removeTypingIndicator();
            
            if (data.choices && data.choices[0].message && data.choices[0].message.content) {
                const respuestaIA = data.choices[0].message.content;
                addMessageToChat('bot', respuestaIA);
            } else {
                addMessageToChat('bot', 'Lo siento, no pude procesar tu pregunta. Intenta de nuevo.');
            }

        } catch (error) {
            console.error('Error con Pollinations:', error);
            removeTypingIndicator();
            addMessageToChat('bot', 'Hubo un error de conexión. Revisa la consola (F12) para más detalles.');
        }
    }

    if (chatSendBtn && chatInput) {
        chatSendBtn.addEventListener('click', () => {
            const mensaje = chatInput.value.trim();
            if (mensaje !== '') {
                chatInput.value = ''; 
                enviarMensajeIA(mensaje);
            }
        });

        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const mensaje = chatInput.value.trim();
                if (mensaje !== '') {
                    chatInput.value = '';
                    enviarMensajeIA(mensaje);
                }
            }
        });
    }

    document.querySelectorAll('.suggestion-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const pregunta = btn.getAttribute('data-question');
            if (pregunta) {
                enviarMensajeIA(pregunta);
            }
        });
    });
});