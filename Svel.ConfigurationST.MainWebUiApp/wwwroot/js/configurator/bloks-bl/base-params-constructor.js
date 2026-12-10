import { Conf_BL_Api } from '../bl-extensions/conf-bl-api.js';
export class BaseParamsConstructor {
    constructor(ctxInstance) {
        //!? вызов конструктора базового класса для проверки соответствия выбранного типа расчета и обмотки относительно текущей реализации
        this._name = "BaseParamsConstructor";
        this._ctx = ctxInstance;
    }
    get power() { return this._power; }
    set power(value) { this._power = value; }

    get voltageHV() { return this._voltageHV; }
    set voltageHV(value) { this._voltageHV = value; }

    get voltageLV() { return this._voltageLV; }
    set voltageLV(value) { this._voltageLV = value; }

    get connectionGroup() { return this._connectionGroup; }
    set connectionGroup(value) { this._connectionGroup = value; }

    get numberOfPhases() { return this._numberOfPhases; }
    set numberOfPhases(value) { this._numberOfPhases = value; }

    get transformerType() { return this._transformerType; }
    set transformerType(value) { this._transformerType = value; }

    get regulationFull() { return this._regulationFull; }
    set regulationFull(value) { this._regulationFull = value; }

    get regulationType() { return this._regulationType; }
    set regulationType(value) { this._regulationType = value; }

    get classType() { return this._classType; }
    set classType(value) { this._classType = value; }

    get frequency() { return this._frequency; }
    set frequency(value) { this._frequency = value; }

    get material() { return this._material; }
    set material(value) { this._material = value; }

    get UK() { return this._UK; }
    set UK(value) { this._UK = value; }
}

// Пример использования:
//  Предположим, у вас есть объект data с данными о трансформаторе: