import { Mario } from './components/Mario.js';
import { MarioRender } from './components/MarioRender.js';

const inputTracker = Object.seal({
    ArrowLeft: false,
    ArrowRight: false,
    ArrowUp: false,
    ArrowDown: false
});

const initInputListeners = () => {
    const handleKeyEvent = (e) => {
        if (e.key in inputTracker) {
            inputTracker[e.key] = e.type === 'keydown';
        }
    };
    window.addEventListener('keydown', handleKeyEvent);
    window.addEventListener('keyup', handleKeyEvent);
};

/**
 * Motor del Game Loop adaptado a Canvas
 */
const runGameLoop = (model, view, ctx) => {
    const loop = () => {
        // 1. Limpiar el lienzo antes de dibujar el nuevo estado (Evita el efecto estela)
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

        // 2. Procesar la simulación matemática
        model.update(inputTracker);

        // 3. Renderizar los gráficos actualizados en el lienzo
        view.render(model.state);

        requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
};

document.addEventListener('DOMContentLoaded', () => {
    try {
        const canvas = document.getElementById('gameCanvas');
        if (!canvas) throw new Error("No se encontró el elemento canvas con ID 'gameCanvas'");
        
        const ctx = canvas.getContext('2d');
        
        initInputListeners();

        const marioModel = new Mario();
        const marioView = new MarioRender(ctx); // Le inyectamos el contexto de dibujo

        runGameLoop(marioModel, marioView, ctx);
    } catch (error) {
        console.error('[Engine Error] Error crítico al arrancar el bucle gráfico:', error);
    }
});