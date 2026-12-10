/**
 * Объект определяющий сущность справочника вариантов изоляции
 */
class Insulation {
    /**
    * Создание нового объекта
    *
    * @param  {object} id идентификатор записи справочника
    * @param  {string} type тип изоляции
    * @param  {string} thikness толщина изоляции
    */
    constructor(id, type, thikness) {
        this._id = id;
        this._type = type;
        this._thikness = thikness;
    }

    _id;
    get id() { return this._id; }
    set id(value) { this._id = value; }

    _type;
    get type() { return this._type; }
    set type(value) { this._type = value; }

    _thikness;
    get thikness() { return this._thikness; }
    set thikness(value) { this._thikness = value; }
}