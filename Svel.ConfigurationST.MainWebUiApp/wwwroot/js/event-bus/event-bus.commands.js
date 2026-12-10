// commands.js
// Исполнитель команд. Async, ловит ошибки Core, логирует, эмитит глобальную ошибку и пробрасывает дальше.
import { IS_DEV, EVENTS } from './event-bus.constants.js';
import { emitEvent } from './event-bus.events.js';

const handlers = new Map();

/**
 * Core регистрирует свои асинхронные команды.
 */
export function registerCommand(name, asyncHandler) {
    handlers.set(name, asyncHandler);
}

/**
 * Vue вызывает команду. Всегда возвращает Promise.
 */
export async function executeCommand(name, payload) {
    if (IS_DEV) {
        console.groupCollapsed(`⚙️ [CoreCmd] Executing: ${name}`);
        console.dir(payload);
    }

    const handler = handlers.get(name);
    if (!handler) {
        const err = new Error(`Command "${name}" is not registered in Core`);
        if (IS_DEV) console.error(err);
        if (IS_DEV) console.groupEnd();
        throw err;
    }

    try {
        // Передаем payload по ссылке (без клонирования) для максимальной производительности.
        // Core должен сам решать, клонировать ли его для внутренних мутаций.
        const result = await handler(payload);

        if (IS_DEV) console.log(`✅ [CoreCmd] Success: ${name}`);
        if (IS_DEV) console.groupEnd();
        return result;
    } catch (error) {
        if (IS_DEV) console.error(`❌ [CoreCmd] Failed: ${name}`, error.message);
        if (IS_DEV) console.groupEnd();

        // Эмитим глобальную ошибку для централизованного логгера
        emitEvent(EVENTS.CORE_ERROR, {
            command: name,
            error,
            payload
        });

        // Пробрасываем в Vue для локальной обработки в UI
        throw error;
    }
}