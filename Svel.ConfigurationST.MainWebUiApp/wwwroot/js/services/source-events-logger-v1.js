// 📁 js/event-bus/event-logger.js
import { emitEvent, EVENTS } from '../event-bus/event-bus.js';

/**
 * Создаёт scoped-экземпляр логгера событий для конкретного модуля.
 *
 * @description
 * Каждый модуль должен создать свой экземпляр через эту фабрику:
 * const logger = createEventLogger('moduleName');
 *
 * Экземпляры изолированы — каждый имеет свой source и настройки verbose.
 * Логирование происходит через глобальную шину событий event-bus.
 *
 * @param {string} source - Идентификатор модуля-источника (для пометки логов)
 * @param {boolean} [enableVerboselog=false] - Включить детальное логгирование
 * @returns {object} Объект с методами logVerbose и logErr
 *
 * @example
 * // В модуле useCrmRequestsStore.js
 * import { createEventLogger } from '../event-bus/event-logger.js';
 * const logger = createEventLogger('CrmRequestsStore', true);
 *
 * logger.logVerbose('Инициализация стора');
 * logger.logErr('loadRequests', error, { count: 10 });
 */
export function createEventLogger(source, enableVerboselog = false) {
    //#region 🛡️ Валидация

    if (!source || typeof source !== 'string') {
        console.warn('[createEventLogger] source не указан или не строка, используется "unknown"');
        source = 'unknown';
    }

    //#endregion

    //#region 🔒 Локальное состояние (замыкание функции, не модуля!)

    const _source = source;
    const _enableVerboselog = enableVerboselog;

    //#endregion

    //#region 🚪 Публичные методы

    /**
     * Логирует ошибку через шину событий.
     *
     * @param {string} command - Имя команды/метода, где произошла ошибка
     * @param {Error|object|string} error - Объект ошибки или сообщение
     * @param {object} [payload={}] - Дополнительные данные для контекста
     * @returns {void}
     */
    function logErr(command, error, payload = {}) {
        emitEvent(EVENTS.ERROR, {
            command: command,
            error: error,
            payload: {
                source: _source,
                ...payload
            }
        });
    }

    /**
     * Логирует подробное сообщение через шину событий (если включён verbose).
     *
     * @param {string} message - Текст сообщения
     * @param {object} [payload={}] - Дополнительные данные
     * @returns {void}
     */
    function logVerbose(message, payload = {}) {
        if (!_enableVerboselog) return;

        emitEvent(EVENTS.INF_LOW, {
            source: _source,
            message: message,
            payload: payload
        });
    }

    //#endregion

    return {
        logErr,
        logVerbose,
        /** Геттер для получения source текущего экземпляра (для отладки) */
        get source() { return _source; }
    };
}