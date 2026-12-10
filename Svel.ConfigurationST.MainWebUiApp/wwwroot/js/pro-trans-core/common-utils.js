/**
 *  expression func. Возвращает наименование класса JS
 */
const nameOf = (objectInstance) => { return objectInstance.constructor.name };

const nameOfVar = varObj => Object.keys(varObj)[0]