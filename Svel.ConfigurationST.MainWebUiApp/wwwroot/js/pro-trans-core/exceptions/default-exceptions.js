/** @typedef {ParameterNotFoundInPoolException} ParameterNotFoundInPoolException */
/**
 * Исключение выбрасываемое в случае если какой-либо парметр не найден по идентификатору 
 * в общем пуле 
 */
class ParameterNotFoundInPoolException extends Error {
    /**
    * Основной конструктор исключения ParameterNotFoundInPoolException
    *
    * @param  {string} parameterId Наименование
    */
    constructor(parameterId) {
        super('Параметр с идентификатором [' + parameterId + '] не найден в общем пуле!');
        this.name = this.constructor.name;
    }
}

/**
 *  expression func. Используется в объектах для выброса соотв. исключения
 */
const throwParamNotInPoolError = (parameterId) => { throw new ParameterNotFoundInPoolException(parameterId); };

/** @typedef {ParameterNullException} ParameterNullException */
/**
 *  Исключение для null параметра
 */
class ParameterNullException extends Error {
    /**
    * Основной конструктор исключения ParameterNullException
    *
    * @param  {string} parameterName Наименование
    */
    constructor(parameterName) {
        super(parameterName + ' cannot be null!');
        this.name = this.constructor.name;
    }
}

/**
 *  expression func. Используется в объектах для выброса соотв. исключения
 */
const throwNullParameterError = (paramName) => { throw new ParameterNullException(paramName); };


class UserInputParamsBlockNotFound extends Error {
    /**
    * @param  {string} blockName Наименование блока параметров
    */
    constructor(blockName) {
        super(`Не валидный ввод. В корневом объекте применяемых параметров обязатен блок [${blockName}]`);
        this.name = this.constructor.name;
    }
}

//class MyCustomError extends Error {
//    constructor(msg, statusCode) {
//        super(msg);
//        this.statusCode = statusCode;
//        this.name = MyCustomError.name;
//    }
//}

//function throwCustomError() {
//    throw new MyCustomError('Some custom message', 404);
//}

//try {
//    throwCustomError();
//} catch (error) {
//    console.log(error.message);
//    console.log(error.statusCode);
//    console.dir(error);
//}