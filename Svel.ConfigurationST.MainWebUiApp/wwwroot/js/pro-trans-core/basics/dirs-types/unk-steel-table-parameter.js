/**
 * Объект определяющий сущность справочника со сталями и их параметрами
 * Применяется для выборок значений использующихся в вычислениях параметров блока "Токи холостого хода"
 */
class UnknownSteelTableParameter {
    /**
    * Создание нового объекта
    *
    * @param  {object} id идентификатор записи справочника
    */
    constructor(id) {
        this._id = id;
    }
  
    _id;
    get id() { return this._id; }
    set id(value) { this._id = value; }

    _VA;
    get VA() { return this._VA; }
    set VA(value) { this._VA = value; }

    _hMax;
    get hMax() { return this._hMax; }
    set hMax(value) { this._hMax = value; }

    _frequency;
    get frequency() { return this._frequency; }
    set frequency(value) { this._frequency = value; }

    _rud;
    get rud() { return this._rud; }
    set rud(value) { this._rud = value; }
    _steelThickness;
    get steelThickness() { return this._rud; }
    set _steelThickness(value) { this._rud = value; }
}