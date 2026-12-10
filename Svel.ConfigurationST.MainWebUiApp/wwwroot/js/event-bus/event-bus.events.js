// events.js
//Легковесная шина для уведомлений от Core к Vue. Без клонирования, максимальная скорость.
//ВАЖНО! проектировалась таким образом, что обмен объектами не учитывает возможных мутаций,
//        объекты не ходят между слоями, меняя состояния, и не предназначены для обмена бизнес-сущностями
//        Если такое поведение потребуется, придется пересматривать код

import { IS_DEV } from './event-bus.constants.js';

let _debugBus = false;

const listeners = new Map();

/**
 * Подписка на событие.
 * @returns {Function} Функция отписки.
 */
export function onEvent(event, fn) {
    if (!listeners.has(event)) listeners.set(event, new Set());
    listeners.get(event).add(fn);

    return () => listeners.get(event)?.delete(fn);
}

/**
 * Эмит события из Core в Vue.
 */
export function emitEvent(event, payload) {
    if (_debugBus) {
        console.groupCollapsed(`📡 [CoreEvent] ${event}`);
        console.dir(payload);
        console.groupEnd();
    }

    // Snapshot для безопасной итерации (если хендлер вдруг отпишется во время эмитa)
    const handlers = [...(listeners.get(event) || [])];

    for (const fn of handlers) {
        try {
            fn(payload);
        } catch (err) {
            console.error(`[EventBus] Handler error for ${event}:`, err);
        }
    }
}