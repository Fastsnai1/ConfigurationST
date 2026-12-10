import { HttpError } from './HttpError.js'
/**
 * Определяет ошибку 404 при запросе к API, которую бросает общий http клиент
 * @module Http404NotFoundError
 */
export class Http404NotFoundError extends HttpError {
    constructor(message, response, errorBody) {
        super(response, message, errorBody);
        this.name = "Http404NotFoundError";
    }
}

/**
 * Пример использования в вызывающем коде
 */
//export function fetch404ExampleImpl(url, config) {
//    try {
//        const response = await fetch(url, config);
//        if (!response.status === 404) { throw new Http404NotFoundError('Сервер ответил 404. Или не найден объект по запросу клиента, или маршрут не существует.', response); }
//    } catch (err) {
//        if (err instanceof Http404NotFoundError) {
//            console.warning(`Http404NotFoundError catched: ${err.message}`);
//            //return null, empty object { }, or empty collection, as consumer code business logic required
//            return null;
//        } else {
//            throw err; // проброс неизвестной ошибки далее по стеку
//        }
//    }
//}