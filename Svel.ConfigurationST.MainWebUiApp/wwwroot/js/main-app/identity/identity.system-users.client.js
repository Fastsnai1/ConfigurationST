// 📁 js/main-app/identity/identity.system-users.client.js
import { HttpClient } from '../../http/HttpClient.js';
// import { ApiResourcesService } from '../../services/api-resources-service.js';
import { ApiResourcesStore } from '../../stores/ProTransApiResources.js';

/**
 * Клиент HTTP для получения данных пользователей и ролей ProTrans.
 *
 * @class UsersClient
 * @extends {HttpClient}
 */
class UsersClient extends HttpClient {
    /**
     * @param {string} [baseUrl=''] - Базовый URL API
     */
    constructor(baseUrl = '') {
        super(baseUrl);
    }

    /**
     * Получает список всех системных пользователей
     * @returns {Promise<Array<object>>}
     */
    async getSystemUsers() {
        return await super.get('/system-users');
    }

    /**
     * Получает список всех системных ролей
     * @returns {Promise<Array<object>>}
     */
    async getSystemRoles() {
        return await super.get('/system-roles');
    }

    /**
     * Получает пользователей с указанной ролью
     * @param {string} role - Название роли
     * @returns {Promise<Array<object>>}
     */
    async getRoleUsers(role) {
        return await super.get(`/system-users-in-role?role=${role}`);
    }

    /**
     * Получает роли указанного пользователя
     * TODO: Переименовать маршрут на сервере: system-role-in-user → user-roles
     * @param {string|number} userId - ID пользователя
     * @returns {Promise<Array<string>>}
     */
    async getUserRoles(userId) {
        return await super.get(`/system-role-in-user?userId=${userId}`);
    }
}

export const usersClient = new UsersClient(ApiResourcesStore.UsersAndRoles);