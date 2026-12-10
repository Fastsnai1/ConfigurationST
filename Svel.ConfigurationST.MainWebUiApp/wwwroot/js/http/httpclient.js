import { HttpError } from './HttpError.js'
import { Http404NotFoundError } from './Http404NotFoundError.js'
/**
 * Модуль http клиента на базе fetch, с generic методами общего назначения
 * - для запросов по умолчанию включен проброс credentials, залогиненного доменного пользователя
 * - по дефолту все методы возвращают json в ответе от сервера, пока не продуман коллбек для получения нужного типа ответа
 * - сейчас предполагается что специализированные типы ответа будут реализовываться в классах наследниках от HttpClient
 * @module HttpClient
 */
export class HttpClient {
    constructor(baseUrl = '', { onError = null } = {}) {
        this.baseUrl = baseUrl;
        // Дефолтный логгер (заменяет _extendedLog)
        this.onError = typeof onError === 'function' ? onError : this._defaultErrorHandler.bind(this);
    }

    //#region HELPERS

    /** Дефолтная обработка ошибок (пишет в консоль) */
    _defaultErrorHandler(error, response, errorBody) {
        console.error(`[HttpClient] Ошибка ${response.status}: ${error.message}`);
        if (errorBody) console.error('Тело ошибки от сервера:', errorBody);
    }

    /** Безопасно читает тело ответа 1 раз: JSON, текст или null */
    async _parseResponseBody(response) {
        const text = await response.text();
        if (!text || !text.trim()) return null;

        const ct = response.headers.get('content-type') || '';
        if (ct.includes('application/json')) {
            try { return JSON.parse(text); }
            catch { return text; } // битый JSON отдаём как строку
        }
        return text;
    }

    /**
   * Формирует заголовки. Пользовательские заголовки имеют приоритет над дефолтными.
   */
    _getHeaders(method, userHeaders) {
        const headers = new Headers(userHeaders || {});
        const normalizedMethod = (method || 'GET').toUpperCase();

        if (!headers.has('Content-Type')) {
            if (normalizedMethod === 'POST') headers.set('Content-Type', 'application/json');
            else if (normalizedMethod === 'PUT') headers.set('Content-Type', 'application/json-patch+json');
        }

        return headers;
    }

    //!? возвращает ответ сервера при успешном результате запроса, на основании заголовка ответа 'content-type'
    async _getResponseData(response) {
        var contentType = response.headers.get('content-type');
        switch (true) {
            case contentType && contentType.includes('application/json'):
                return await response.json();

            case contentType && contentType.includes('text/plain'):
                return await response.text();

            case contentType && contentType.includes('text/html'):
                return await response.text();

            default:
                throw new Error('Content-Type: ' + contentType.toString() + ' не поддерживается');
        }
    }

    //#endregion HELPERS

    // Общий метод для обработки запросов(заголовки, обработка ошибок)
    async _request(endpoint, options = {}) {
        try {
            var url = `${this.baseUrl}${endpoint}`;
            var config = {
                ...options,
                // по дефолту включаем проброс доменных credentials пользователя
                credentials: 'include',
                headers: this._getHeaders(options.method || 'GET', options.headers)
            };
            const response = await fetch(url, config);
            // config.headers = this._getHeaders(config, options.headers);

            if (!response.ok) {
                // ⚠️ Читаем тело ТОЛЬКО ОДИН РАЗ
                const errorBody = await this._parseResponseBody(response);

                const error = response.status === 404
                    ? new Http404NotFoundError('Объект или маршрут не найден.', response, errorBody)
                    : new HttpError(response, `HTTP ошибка: ${response.status}`, errorBody);

                // Вызываем централизованный коллбек
                this.onError(error, response, errorBody);

                throw error;
            }

            return await this._parseResponseBody(response);
        } catch (error) {
            // Кастомные ошибки пробрасываем как есть (стек сохраняется полностью)
            if (error instanceof HttpError) throw error;

            // Сетевые ошибки (DNS, CORS, оффлайн, таймауты)
            if (error instanceof TypeError && error.message.includes('fetch')) {
                console.error('[HttpClient] Network error:', error.message);
            }
            // Парсинг, SyntaxError и прочие — пробрасываем дальше
            throw error;
        }
    }

    //#region STANDARD REQUESTS

    get(endpoint, options = {}) { return this._request(endpoint, { ...options, method: 'GET' }); }

    post(endpoint, body, options = {}) {
        return this._request(endpoint, {
            ...options,
            method: 'POST',
            body: JSON.stringify(body),
        });
    }

    put(endpoint, body, options = {}) {
        return this._request(endpoint, {
            ...options,
            method: 'PUT',
            body: JSON.stringify(body),
        });
    }

    delete(endpoint, options = {}) { return this._request(endpoint, { ...options, method: 'DELETE' }); }

    //#endregion STANDARD REQUESTS
}