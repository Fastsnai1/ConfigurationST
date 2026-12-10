/**
 * Определяет общий объект ошибки запроса HTTP
 * @module HttpError
 */
export class HttpError extends Error {
    constructor(response, message, errorBody) {
        super(message);
        this.name = "HttpError";
        // ⚠️ Важно: в Response используется `status`, а не `statusCode`
        this.statusCode = response.status;
        this.statusText = response.statusText;
        this.url = response.url;
        this.type = response.type;
        this.errorBody = errorBody;

        // Современные движки корректно захватывают стек через super(),
        // но для гарантии в старых средах можно добавить:
        // if (Error.captureStackTrace) Error.captureStackTrace(this, HttpError);
    }
}

/**
 * Пример использования в вызывающем коде
 *
    try {
        const response = await fetch(url, config);
        if (!response.ok) { throw new HttpError(response, `HTTP error! status: ${response.status}`); }
    } catch (err) {
      if (err instanceof HttpError) {
        console.error(`HttpError catched: ${err.message}`);
      } else {
        throw err; // проброс неизвестной ошибки далее по стеку
      }
    }
 */