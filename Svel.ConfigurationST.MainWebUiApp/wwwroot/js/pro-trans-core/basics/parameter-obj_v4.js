/**
 * Объект определяющий параметр для различных расчётов
 */
class ParameterObject_v4 {
    /**
    * Создание экземпляра объекта с набором свойств
    *
    * @param  {string} poolId уникальный идентификатор в пуле
    * @param  {string} designName конструкторское наименование
    * @param  {string} analiticDocsCode код аналитика в первичке
    * @param  {string} measurementUnit единица измерения
    * @param  {string} designation конструкторское обозначение параметра, зарезервированное за ним (Примеры: S, U, I, etc)
    * @param  {string} notices любые примечания
    */
    constructor(poolId, designName, analiticDocsCode, measurementUnit, designation, notices) {
        this._poolId = poolId ?? '-'; //TODO: добавить исключение если null
        this._designName = designName ?? 'NOT SET'; //TODO: добавить исключение если null
        this._analiticDocsCode = analiticDocsCode ?? 'NOT SET';
        this._measurementUnit = measurementUnit;
        this._designation = designation;
        this._notices = notices;
    }

    //#region PARAM IDENTITY

    _poolId;
    /** конструкторское наименование */
    get poolId() { return this._poolId; }

    /** код из первички от аналитика. Связывает исходники и имеющуюся документацию, упрощает навигацию по коду, увеличивает целостность
    * документации и исходного кода.
    * @type {string}
    * */
    _analiticDocsCode;
    /** код из первички от аналитика. Связывает исходники и имеющуюся документацию, упрощает навигацию по коду, увеличивает целостность
    * документации и исходного кода.
    * @type {string}
    * */
    get analiticDocsCode() { return this._analiticDocsCode; }

    _designName;
    /** конструкторское наименование */
    get designName() { return this._designName; }
    set designName(value) { this._designName = value; }

    _compSheetName;
    /** Альтернативное наименование, в основном используется в расчётном листе */
    get compSheetName() { return this._compSheetName; }
    set compSheetName(value) { this._compSheetName = value; }

    //#endregion PARAM IDENTITY

    /** единица измерения */
    get measurementUnit() { return this._measurementUnit; }
    _measurementUnit;

    /** конструкторское обозначение параметра, зарезервированное за ним (Примеры: S, U, I, etc)*/
    get designation() { return this._designation; }
    _designation;

    _notices;
    /** Какие-либо примечания. Пока сделал для себя, чтобы зафиксировать не решённые вопросы к аналитику которые у меня ещё остались */
    get notices() { return this._notices; }
    set notices(value) { this._notices = value; }
}