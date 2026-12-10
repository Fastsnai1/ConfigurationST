const isMomentJsAttached = () => {
    if (!window.moment) {
        console.log('moment.js not attached');

    }
    else {
        console.log('moment.js attached');
    }
}

const moment_dateTime_ext = {
    momentJsIsAttached: () => {
        return window.moment != null;
    },
    testM: function () {
        console.log('testM');
        console.log(this.momentJsIsAttached());
    },
    dtFormatWithZeroTime: 'DD.MM.yyyy 00:00:00',
    // общее для всего приложения свойство для форматирования полного отображения даты и времени
    dateTimeFormat: 'DD.MM.YYYY HH:mm:ss',
    dateTimeFormat2: 'DD.MM.YYYY HH:mm',
    dateFormat: 'DD.MM.YYYY',
    getFormattedDate(stringDateTime) {
        return moment(stringDateTime, this.dtFormatWithZeroTime).format(this.dtFormatWithZeroTime);
    },
    getFormattedDateTime(stringDateTime) {
        if (stringDateTime) {
            return moment(stringDateTime).format(this.dateFormat);
        }
        else {
            return null;
        }
    },
    getFormattedDateTimeH(stringDateTime) {
        if (stringDateTime) {
            return moment(stringDateTime).format(this.dateTimeFormat2);
        }
        else {
            return null;
        }
    },
    //getFormattedDateAny(stringDateTime) {
    //    if (stringDateTime) {
    //        return moment(stringDateTime).format(this.dateFormat);
    //    }
    //    else {
    //        return null;
    //    }
    //},
    getFormattedDateTimeFromDt(momentDateTime) {
        return momentDateTime.format(this.dateTimeFormat);
    },
    //getDateTimeStdFormat(stringDateTime) {
    //    return moment(stringDateTime, this.dateTimeFormat).format();
    //},
    // проверка что формат даты переданной строкой валиден
    dateIsValid(dateString) {
        let dateTime = moment(dateString, this.dateFormat).format(this.dateFormat);
        if (dateTime == 'Invalid date') {
            return false;
        }
        else {
            return true;
        }
    },
    getCurrentDateTime() {
        return moment().format(this.dateTimeFormat);
    },
    getDateTimeStringWithDaysAdded(dateTimeStart, daysToAdd) {
        return moment(dateTimeStart, this.dateTimeFormat).add(daysToAdd, 'days').format(this.dateTimeFormat);
    },
    getDaysBetweenDates(dateTimeOne, dateTimeTwo) {
        return moment(dateTimeOne, this.dateTimeFormat).diff(moment(dateTimeTwo, this.dateTimeFormat), 'days');
    }
}