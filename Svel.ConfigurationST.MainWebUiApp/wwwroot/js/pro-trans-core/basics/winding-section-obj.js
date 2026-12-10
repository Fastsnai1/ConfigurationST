class WindingSection {
    constructor(sectionNumber, coilsInSection, coilsProgression, axialChannel) {
        this.sectionNumber = sectionNumber ?? 0;
        this.coilsInSection = coilsInSection ?? 0;
        this.coilsProgression = coilsProgression ?? 0;
        this.axialChannel = axialChannel ?? [0, 0];
    }

    sectionNumber;
    /** Номер секции
    * @type {number}
    */
    get sectionNumber() { return this.sectionNumber; }

    /**  @type {number} */
    coilsInSection;
    /** Количество витков в секции
    * @type {number}
    */
    get coilsInSection() { return this.coilsInSection; }
    set coilsInSection(value) { this.coilsInSection = value; }

    /**  @type {number} */
    coilsProgression;
    /** Прогрессия витков
    * @type {number}
    */
    get coilsProgression() { return this.coilsProgression; }
    set coilsProgression(value) { this.coilsProgression = value; }

    /**  @type {Array<number>} */
    axialChannel;
    /** Осевой канал. Массив из двух значений
    * @type {Array<number>}
    */
    get axialChannel() { return this.axialChannel; }
}