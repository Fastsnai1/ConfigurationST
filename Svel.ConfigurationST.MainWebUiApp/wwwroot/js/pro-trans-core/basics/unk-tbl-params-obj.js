//еще одна неизвестная таблица от КО СТ, смапленная на объект ProTrans
class UnknownTableRow {
    constructor(voltageMin, voltageMax, workMax, varyingForOneMinute, PGI, SGI) {
        this._voltageMin = voltageMin ?? 0;
        this._voltageMax = voltageMax ?? 0;
        this._workMax = workMax ?? 0;
        this._varyingForOneMinute = varyingForOneMinute ?? 0;
        this._PGI = PGI ?? 0;
        this._SGI = SGI ?? 0;
    }

    _voltageMin;
    /** ???
    * @type {number}
    */
    get voltageMin() { return this._voltageMin; }
    set voltageMin(value) { this._voltageMin = value; }

    _voltageMax;
    /** ???
    * @type {number}
    */
    get voltageMax() { return this._voltageMax; }
    set voltageMax(value) { this._voltageMax = value; }


    /**  @type {number} */
    _workMax;
    /** наибольшее рабочее, кВ
    * @type {number}
    */
    get workMax() { return this._workMax; }
    set workMax(value) { this._workMax = value; }

    /**  @type {number} */
    _varyingForOneMinute;

    /** 1 мин переменное, кВ
    * @type {number}
    */
    get varyingForOneMinute() { return this._varyingForOneMinute; }
    set varyingForOneMinute(value) { this._varyingForOneMinute = value; }

    _PGI;
    /** ПГИ, кВ
    * @type {number}
    */
    get PGI() { return this._PGI; }
    set PGI(value) { this._PGI = value; }

    _SGI;
    /** СГИ, кВ
    * @type {Array<number>}
    */
    get SGI() { return this._PGI; }
    set SGI(value) { this._PGI = value; }
}