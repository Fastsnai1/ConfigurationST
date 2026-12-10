// 📁 js/main-app/identity/identity.current-user.client.js
import { HttpClient } from '../../http/HttpClient.js';
import { ApiResourcesStore } from '../../stores/ProTransApiResources.js';

/**
 * Клиент HTTP для идентификации пользователя в ProTrans.
 * Является частичной проекцией HTTP_CLIENT.IDENTITY.
 * 
 * @class UserIdentityClient
 * @extends {HttpClient}
 */
class UserIdentityClient extends HttpClient {
    /**
     * @param {string} [baseUrl=''] - Базовый URL API
     */
    constructor(baseUrl = '') {
        super(baseUrl);
    }

    /**
     * Выполняет доменную авторизацию пользователя в ProTrans
     * @returns {Promise<object>} Данные текущего пользователя
     */
    async domainSignInProTrans() {
        return await super.get('/user-sign-in');
    }
}

export const IdentityClient = new UserIdentityClient(ApiResourcesStore.IdentityNtlm);