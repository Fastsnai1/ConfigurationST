// 📁 js/main-app/identity/identity.service.js
import { IdentityClient } from './identity.current-user.client.js';
import { usersClient } from './identity.system-users.client.js';
import { createEventLogger } from '../../services/source-events-logger-v1.js';

const _enableVerboselog = true; // включить или отключить детальное логгирование для модуля
const logger = createEventLogger('IdentityService', _enableVerboselog);
if (_enableVerboselog) {
    logger.logVerbose('Включен детальный лог инициализации...');
    logger.logVerbose('Для отключения: _enableVerboselog = false, в файле с модулем');
}

/**
 * Единый сервис для работы с подсистемой Identity.
 * Предоставляет доступ к данным текущего пользователя и справочникам.
 *
 * @description
 * - Автоматически инициализируется при загрузке модуля
 * - Данные статичны на протяжении всей сессии
 * - Не использует MobX или Vue — чистый JavaScript
 * - Использует замыкание для приватного состояния
 *
 * Использование:
 * 1. Импортировать в любом модуле: import { IdentityService } from '../identity/identity.service.js'
 * 2. Данные доступны синхронно после инициализации
 * 3. Для гарантии можно вызвать: await IdentityService.initialize()
 *
 * @example
 * // В композабле
 * import { IdentityService } from '../identity/identity.service.js';
 *
 * const currentUser = IdentityService.currentUser;
 * const isExecutor = IdentityService.hasRole('Исполнитель');
 * const user = IdentityService.getUserById(userId);
 */

//#region 🔒 Приватное состояние (замыкание)

let _currentUser = null;
let _systemUsers = [];
let _systemRoles = [];
let _reviewers = [];
let _isInitialized = false;
let _initPromise = null;

//#endregion

//#region 🔒 Приватные методы

/**
 * Загружает данные текущего пользователя
 * @private
 * @returns {Promise<void>}
 */
async function _loadCurrentUser() {
    try {
        logger.logVerbose('Пробуем получить текущего залогиненного пользователя...');

        _currentUser = await IdentityClient.domainSignInProTrans();
        logger.logVerbose('Текущий пользователь загружен: ' + _currentUser?.userName);
    } catch (error) {
        logger.logErr('_loadCurrentUser', error, { message: 'Ошибка загрузки текущего пользователя' });
        throw error;
    }
}

/**
 * Загружает справочники пользователей и ролей
 * @private
 * @returns {Promise<void>}
 */
async function _loadSystemData() {
    try {
        logger.logVerbose('Пробуем получить пользователей и роли...');
        const [users, roles, reviewers] = await Promise.all([
            usersClient.getSystemUsers(),
            usersClient.getSystemRoles(),
            usersClient.getRoleUsers('Проверяющий')
        ]);

        _systemUsers = users;
        _systemRoles = roles;
        _reviewers = reviewers;

        // TODO: Костыль — получение ролей пользователей через N+1 запрос.
        //       Нужно доработать сервер, чтобы он возвращал роли в DTO пользователя.
        //       Детали: сейчас для каждого пользователя делается отдельный запрос getUserRoles(userId).
        //       При 100 пользователях — 100 HTTP-запросов. Это медленно и неэффективно.
        //       Решение: на сервере в методе getSystemUsers() возвращать поле roles[] для каждого пользователя.
        await _loadUserRoles();
        logger.logVerbose(`Загружено: ${users.length} пользователей, ${roles.length} ролей, ${reviewers.length} проверяющих`);
    } catch (error) {
        logger.logErr('_loadSystemData', error, { message: 'Ошибка загрузки справочников' });
        throw error;
    }
}

/**
 * Загружает роли для каждого пользователя (N+1 запрос — временный костыль)
 * TODO: Удалить после доработки сервера, возвращать dto с добавлеными ролями
 * @private
 * @returns {Promise<void>}
 */
async function _loadUserRoles() {
    for (let i = 0; i < _systemUsers.length; i++) {
        try {
            const roles = await usersClient.getUserRoles(_systemUsers[i].id);
            _systemUsers[i].roles = roles;
        } catch (error) {
            logger.logErr('_loadUserRoles', error, { message: `Ошибка загрузки ролей для пользователя ${_systemUsers[i].id}:` });
        }
    }
}

//#endregion

//#region 🚪 Публичный API

/**
 * Единый сервис Identity
 * @namespace IdentityService
 */
export const IdentityService = {
    /**
     * Инициализирует сервис: загружает текущего пользователя и справочники.
     * Автоматически вызывается при загрузке модуля.
     * Можно вызвать явно для гарантии готовности данных.
     *
     * @returns {Promise<void>}
     */
    async initialize() {
        if (_isInitialized) {
            logger.logVerbose('Сервис уже инициализирован');
            return;
        }

        if (_initPromise) {
            logger.logVerbose('Инициализация уже запущена, ожидаем завершения...');
            return _initPromise;
        }

        logger.logVerbose('Начало инициализации...');

        _initPromise = (async () => {
            await _loadCurrentUser();
            await _loadSystemData();
            _isInitialized = true;
            logger.logVerbose('Инициализация завершена');
        })();

        return _initPromise;
    },

    /**
     * Текущий пользователь
     * @type {object|null}
     */
    get currentUser() {
        return _currentUser;
    },

    /**
     * Справочник системных пользователей
     * @type {Array<object>}
     */
    get systemUsers() {
        return _systemUsers;
    },

    /**
     * Справочник системных ролей
     * @type {Array<object>}
     */
    get systemRoles() {
        return _systemRoles;
    },

    /**
     * Справочник проверяющих (пользователи с ролью "Проверяющий")
     * @type {Array<object>}
     */
    get reviewers() {
        return _reviewers;
    },

    /**
     * Флаг инициализации сервиса
     * @type {boolean}
     */
    get isInitialized() {
        return _isInitialized;
    },

    /**
     * Получает пользователя по ID
     * @param {string|number} userId - ID пользователя
     * @returns {object|null} Пользователь или null
     */
    getUserById(userId) {
        return _systemUsers.find(u => u.id === userId) || null;
    },

    /**
     * Получает пользователей по роли
     * @param {string} roleName - Название роли
     * @returns {Array<object>} Массив пользователей
     */
    getUsersByRole(roleName) {
        return _systemUsers.filter(u => u.roles?.includes(roleName)) || [];
    },

    /**
     * Проверяет, имеет ли текущий пользователь указанную роль
     * @param {string} roleName - Название роли
     * @returns {boolean} true если роль есть
     */
    hasRole(roleName) {
        return _currentUser?.userRoles?.includes(roleName) || false;
    },

    /**
     * Проверяет, является ли текущий пользователь исполнителем
     * @type {boolean}
     */
    get isExecutor() {
        return this.hasRole('Исполнитель');
    },

    /**
     * Проверяет, является ли текущий пользователь проверяющим
     * @type {boolean}
     */
    get isReviewer() {
        return this.hasRole('Проверяющий');
    },

    /**
     * Проверяет, является ли текущий пользователь распределителем
     * @type {boolean}
     */
    get isDistributor() {
        return this.hasRole('Распределитель');
    },

    /**
     * Проверяет, является ли текущий пользователь руководителем группы
     * @type {boolean}
     */
    get isGroupLead() {
        return this.hasRole('Руководитель группы расчетов');
    },

    /**
     * Проверяет, является ли текущий пользователь начальником КО
     * @type {boolean}
     */
    get isDepartmentHead() {
        return this.hasRole('Начальник КО СТ и ТМГ');
    },

    /**
     * Проверяет, является ли текущий пользователь администратором
     * @type {boolean}
     */
    get isAdministrator() {
        return this.hasRole('Администратор');
    }
};

//#endregion

// Автоматическая инициализация при загрузке модуля.
// Отключено: ProTrans-идентичность (user-sign-in) конфигуратору не нужна и даёт 404 на новом API.
// Для включения — раскомментировать:
// IdentityService.initialize().catch(error => {
//     logger.logErr('initialize', error, { message: 'Критическая ошибка инициализации' });
// });