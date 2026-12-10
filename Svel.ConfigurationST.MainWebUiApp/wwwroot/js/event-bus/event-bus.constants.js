// constants.js

// События: ProTrans -> Vue
export const EVENTS = {
    // Блок общих событий логгирования
    // - событие логгирования общей неожиданной ошибки
    ERROR: 'unexp-error',
    // - событие для логгирования низкого приритета, для детального логгирования
    INF_LOW: 'pro-trans:info-low-priority',

    // - событие ошибки ядра ProTrans(контекст стд. расчета, мат. формулы, все из основной БЛ)
    CORE_ERROR: 'pro-trans:core-error',
    // - событие ошибки подсистемы Identity, связанной с пользователями и ролями
    IDENTITY_ERROR: 'pro-trans:identity-error',

    EVENT_EXAMPLE: 'pro-trans:std-comp:example-event-name',
};

// Команды: Vue -> ProTrans
export const COMMANDS = {
    SOME_CMD_NAME: 'pro-trans:cmd:exmaple-cmd-name',
};

// Флаг dev-режима
export const IS_DEV = true;