/**
 * @fileoverview Публичный API для работы ProTrans event bus
 * Агрегирует экспорты из всех модулей шины
 */

export { IS_DEV, EVENTS } from './event-bus.constants.js';
export { onEvent, emitEvent } from './event-bus.events.js';
export { registerCommand, executeCommand } from './event-bus.commands.js';