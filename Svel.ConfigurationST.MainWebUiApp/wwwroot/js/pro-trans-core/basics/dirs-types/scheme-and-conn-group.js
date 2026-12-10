/**
 * Объект определяющий сущность справочника схем и групп соединений
 */
class SchemeAndConnGroup {
    /**
    * Создание нового объекта
    *
    * @param  {object} id идентификатор записи справочника
    * @param  {string} name наименование
    * @param  {string} value значение записи справочника
    */
    constructor(id, name, value) {
        this._id = id;
        this._name = name;
        this._value = value;
    }

  
    _id;
    get id() { return this._id; }
    set id(value) { this._id = value; }

    _name;
    get name() { return this._name; }
    set name(value) { this._name = value; }

    _value;
    get value() { return this._value; }
    set value(value) { this._value = value; }

}