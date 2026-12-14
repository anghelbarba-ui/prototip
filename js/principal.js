document.addEventListener('DOMContentLoaded', () => {
    // 1. Lógica del Menú Móvil
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // 2. Lógica del Agente Flotante (Chat)
    const agentBtn = document.getElementById('agentFloatBtn');
    const agentPanel = document.getElementById('agentPanel');
    const agentMinimize = document.getElementById('agentMinimize');
    if (agentBtn && agentPanel) {
        agentBtn.addEventListener('click', () => agentPanel.classList.toggle('active'));
    }
    if (agentMinimize) {
        agentMinimize.addEventListener('click', () => agentPanel.classList.remove('active'));
    }
});

/* ============================================================
   LÓGICA DE LA PRESENTACIÓN DINÁMICA (UNIDAD 1)
   ============================================================ */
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

function abrirDiapoUnidad1() {
    diapoSlides = slidesUnidad1;
    diapoActual = 0;
    const modal = document.getElementById('modalDiapo');
    if (!modal) return;
    modal.classList.add('active');
    renderDiapo();
    document.body.style.overflow = 'hidden';
}

function cerrarDiapo() {
    const modal = document.getElementById('modalDiapo');
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
}

function diapoPrev() { if (diapoActual > 0) { diapoActual--; renderDiapo(); } }
function diapoNext() { if (diapoActual < diapoSlides.length - 1) { diapoActual++; renderDiapo(); } }

function renderDiapo() {
    const s = diapoSlides[diapoActual];
    const body = document.getElementById('diapoBody');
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
    document.getElementById('diapoPrev').disabled = diapoActual === 0;
    document.getElementById('diapoNext').disabled = diapoActual === diapoSlides.length - 1;
}

document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('modalDiapo');
    if (!modal || !modal.classList.contains('active')) return;
    if (e.key === 'ArrowRight') diapoNext();
    if (e.key === 'ArrowLeft') diapoPrev();
    if (e.key === 'Escape') cerrarDiapo();
});

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('modalDiapo');
    if (modal) {
        modal.addEventListener('click', (e) => { if (e.target === modal) cerrarDiapo(); });
    }
});