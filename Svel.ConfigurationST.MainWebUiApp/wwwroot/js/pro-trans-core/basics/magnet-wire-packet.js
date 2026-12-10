class MagnetWirePacket_Beta {
    constructor(number) {
        this._number = number;
        this._widthRecommended = -1;
        this._thickness_recommended = -1;
        this._thickness = -1;
        this._thickness_userInputCorrection = -1;
        this._thickness_afterCorrection_DoubleSided = -1;
        this._correctionDelta = -1;
        this._steelWeight = -1;
    }

    /** Номер пакета
    * @type {number}
    */
    get number() { return this._number; }

    /** Ширина пакета, мм // pock_width
    * ! - из первой таблицы
    * @type {number}
    */
    get widthRecommended() { return this._widthRecommended; }
    set widthRecommended(value) { this._widthRecommended = value; }

    /** Толщина пакета, мм 
     * // pock_s
    * ! - из первой таблицы
    * @type {number}
    */
    get thickness_recommended() { return this._thickness_recommended; }
    set thickness_recommended(value) { this._thickness_recommended = value; }

    /** Толщина пакета на 2 стороны, мм
    * ! - из первой таблицы
    *  @type {number}
    */
    get thickness_recommended_doubleSided() { return this._thickness_recommended * 2; }

    /** Толщина пакета рекомендованная, мм
     * // sum_pock(rec)
    * @type {number}
    */
    get thickness() { return this._thickness; }
    set thickness(value) { this._thickness = value; }

    /** Толщина пакета введённая пользователем вручную, мм
     * // sum_pok
     *
     * ! - она же "коррекция в первичке"
     * ! - она же корректирующее значение к параметру packetThickness, sum_pock(rec), т.е. в формулах
     *     используется именно ручное значение толщины пакета, packetThickness - справочное значение для конструктора,
     *     вычисляемое по формулам автоматом
    * @type {number}
    */
    get thickness_userInputCorrection() { return this._thickness_userInputCorrection; }
    set thickness_userInputCorrection(value) { this._thickness_userInputCorrection = value; }

    /**  @type {number} */
    /** Толщина пакета на две стороны, вычисленная после введения коррекции, мм
    * // pock_2s_steel
    * @type {number}
    */
    get thickness_afterCorrection_DoubleSided() { return this._thickness_afterCorrection_DoubleSided; }
    set thickness_afterCorrection_DoubleSided(value) { this._thickness_afterCorrection_DoubleSided = value; }

    /** Толщина пакета вычисленная после введения коррекции, мм
    * // pock_s_steel
    * @type {number}
    */
    get thickness_afterCorrection() { return this._thickness_afterCorrection_DoubleSided / 2; }

    /** Дельта между толщиной рекомендованной и толщиной введённой пользователем
    * // delta
    * @type {number}
    */
    get correctionDelta() { return this._correctionDelta; }
    set correctionDelta(value) { this._correctionDelta = value; }

    /** Масса стали, кг
    * @type {number}
    */
    get steelWeight() { return this._steelWeight; }
    set steelWeight(value) { this._steelWeight = value; }
}