// ============================================================
// HUB DE LECCIONES - Progreso global
// ============================================================
(function() {
    'use strict';

    const TOTAL_LECCIONES = 6;
    const KEY = 'deepfisica_lecciones_progreso';

    function obtenerProgreso() {
        try {
            const raw = localStorage.getItem(KEY);
            return raw ? JSON.parse(raw) : {};
        } catch(e) { return {}; }
    }

    function actualizarUI() {
        const progreso = obtenerProgreso();
        let completadas = 0;

        for (let i = 1; i <= TOTAL_LECCIONES; i++) {
            const estado = document.getElementById('estadoLeccion' + i);
            if (!estado) continue;
            if (progreso[i] && progreso[i].completada) {
                completadas++;
                estado.innerHTML = '<span class="estado-pill completada"><i class="fas fa-check"></i> Completada</span>';
            } else {
                estado.innerHTML = '<span class="estado-pill pendiente">Pendiente</span>';
            }
        }

        const texto = document.getElementById('progresoGlobalTexto');
        const barra = document.getElementById('progresoGlobalBarra');
        if (texto) texto.textContent = `${completadas} / ${TOTAL_LECCIONES} completadas`;
        if (barra) barra.style.width = ((completadas / TOTAL_LECCIONES) * 100) + '%';
    }

    const btnReiniciar = document.getElementById('btnReiniciarProgreso');
    if (btnReiniciar) {
        btnReiniciar.addEventListener('click', () => {
            if (confirm('¿Seguro que quieres reiniciar todo tu progreso de lecciones?')) {
                localStorage.removeItem(KEY);
                actualizarUI();
            }
        });
    }

    window.addEventListener('focus', actualizarUI);
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) actualizarUI();
    });

    actualizarUI();
})();