// 📁 js/main-app/identity/identity.js
/**
 * @fileoverview Публичный API для работы с подсистемой Identity.
 * Агрегирует экспорты из клиентов и сервиса.
 */
export { IdentityClient } from './identity.current-user.client.js';
export { usersClient } from './identity.system-users.client.js';
export { IdentityService } from './identity.service.js';