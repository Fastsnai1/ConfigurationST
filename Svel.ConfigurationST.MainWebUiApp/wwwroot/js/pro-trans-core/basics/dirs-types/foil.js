/**
 * Объект определяющий сущность справочника вариантов используемой фольги
 */
class Foil {
    /**
    * Создание нового объекта
    *
    * @param  {object} id идентификатор записи справочника
    * @param  {string} name наименование
    * @param  {string} value значение записи справочника
    */
    constructor(id, material, thikness, height) {
        this._id = id;
        this._material = material;
        this._thikness = thikness;
        this._height = height;
    }
  
    _id;
    get id() { return this._id; }
    set id(value) { this._id = value; }

    _material;
    get material() { return this._material; }
    set material(value) { this._material = value; }

    _thikness;
    get thikness() { return this._thikness; }
    set thikness(value) { this._thikness = value; }

    _height;
    get height() { return this._height; }
    set height(value) { this._height = value; }
}