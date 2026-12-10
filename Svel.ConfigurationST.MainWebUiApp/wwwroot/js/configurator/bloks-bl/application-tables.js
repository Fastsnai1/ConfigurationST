import { Conf_BL_Api } from '../bl-extensions/conf-bl-api.js';
export class ApplicationTablesFiltred {
    constructor(ctxInstance) {
        //!? вызов конструктора базового класса для проверки соответствия выбранного типа расчета и обмотки относительно текущей реализации
        this._name = "ApplicationTablesFiltred";
        this._ctx = ctxInstance;
    }
    //#region BaseParams
    get Power() {
        return this.getParam("Мощность трансформатора");
    }
    set Power(value) {
        this.setParam(value, "Мощность трансформатора")
    }
    get ScopeOfApplication() {
        return this.getParam("Область применения") || "";
    }
    set ScopeOfApplication(value) {
        this.setParam(value, "Область применения");
    }

    get TypeTransformer() {
        return this.getParam("Тип трансформатора");
    }
    set TypeTransformer(value) {
        this.setParam(value, "Тип трансформатора");
    }

    get ClassEffect() {
        return this.getParam("Класс энергоэффективности");
    }
    set ClassEffect(value) {
        this.setParam(value, "Класс энергоэффективности");
    }
    get OverloadClass() {
        return this.getParam("Класс перегрузок");
    }
    set OverloadClass(value) {
        this.setParam(value, "Класс перегрузок");
    }

    get GroupTrans() {
        return this.getParam("Назначение трансформатора");
    }
    set GroupTrans(value) {
        this.setParam(value, "Назначение трансформатора");
    }
    get ConnectionGroup() {
        return this.getParam("Схема и группа соединения");
    }
    set ConnectionGroup(value) {
        this.setParam(value, "Схема и группа соединения");
    }
    get UK() {
        return this.getParam("Напряжение короткого замыкания");
    }
    set UK(value) {
        this.setParam(value, "Напряжение короткого замыкания");
    }
    get TypeReg() {
        var result = this.getParam("Вид регулирования напряжения");
        return result;
    }
    set TypeReg(value) {
        this.setParam(value, "Вид регулирования напряжения");
    }
    get RegulationFull() {
        if (!Conf_BL_Api.isNullOrUndefined(this.PBV_percent) &&
            !Conf_BL_Api.isNullOrUndefined(this.PBV_steps)) {
            return `±${this.PBV_steps}х${this.PBV_percent}%`
        }
        //if (this.selectedOV != null) {
        //    return this.selectedOV.RegulationFull
        //}
        return "";
    }
    set RegulationFull(value) {
        value = value.replace("x", "х");
        value = value.replace("%", "");
        value = value.replace("±", "");

        var elm = value.split("х");
        this.PBV_steps = elm[0];
        this.PBV_percent = elm[1];
    }
    get PBV_steps() {
        return this.getParam("Число ступеней регулирования") || "";
    }
    set PBV_steps(value) {
        this.setParam(value, "Число ступеней регулирования");
    }
    get PBV_percent() {
        return this.getParam("Глубина регулирования напряжения") || "";
    }
    set PBV_percent(value) {
        this.setParam(value, "Глубина регулирования напряжения");
    }

    get WindingsMaterialFull() {
        return this.getParam("Материал обмоток") || "";
    }
    set WindingsMaterialFull(value) {
        this.setParam(value, "Материал обмоток");
    }
    get WindingsMaterialHVW() {
        var full = this.WindingsMaterialFull;
        if (Conf_BL_Api.isNullOrUndefined(full)) {
            return "";
        }
        full = full.split("/");
        var result = full[0];
        return result;
    }
    get WindingsMaterialLVW() {
        var full = this.WindingsMaterialFull;
        if (Conf_BL_Api.isNullOrUndefined(full)) {
            return "";
        }
        full = full.split("/");
        var result = full[1];
        return result;
    }
    get VoltagePrimary() {
        return this.getParam("Напряжение обмотки ВН") || "";
    }
    set VoltagePrimary(value) {
        this.setParam(value, "Напряжение обмотки ВН");
    }

    get VoltageSecondary() {
        return this.getParam("Напряжение обмотки НН") || "";
    }
    set VoltageSecondary(value) {
        this.setParam(value, "Напряжение обмотки НН");
    }

    get ClimaticPerformance() {
        return this.getParam("Климатическое исполнение") || "";
    }
    set ClimaticPerformance(value) {
        this.setParam(value, "Климатическое исполнение");
    }

    get SeismicStability() {
        var result = this.getParam("Сейсмостойкость");
        if (result == "Нет требований") {
            result = "";
        }
        return result;
    }
    set SeismicStability(value) {
        if (Conf_BL_Api.isNullOrUndefined(value)) {
            value = "Нет требований";
        }
        this.setParam(value, "Сейсмостойкость");
    }

    get TemperatureClasscode() {
        var result = this.getParam("Класс нагревостойкости");
        return result;
    }
    set TemperatureClasscode(value) {
        this.setParam(value, "Класс нагревостойкости");
    }

    get PlacementCategorycode() {
        return this.getParam("Категория размещения") || "";
    }
    set PlacementCategorycode(value) {
        this.setParam(value, "Категория размещения");
    }
    get SeaLevel() {
        var result = this.getParam("Высота установки над уровнем моря, не более");
        if (Conf_BL_Api.isNullOrUndefined(result)) {
            return "до 1000 м";
        }
        return result;
    }
    set SeaLevel(value) {
        this.setParam(value, "Высота установки над уровнем моря, не более");
    }
    get CorrosionProtection() {
        var result = this.getParam("Требование к защите от коррозии");
        if (Conf_BL_Api.isNullOrUndefined(result)) {
            return "Нет";
        }
        return result;
    }
    set CorrosionProtection(value) {
        this.setParam(value, "Требование к защите от коррозии");
    }
    get RAL() {
        var result = this.getParam("Цвет кожуха (RAL)");
        return result;
    }
    set RAL(value) {
        this.setParam(value, "Цвет кожуха (RAL)");
    }

    get THD() { return this.getParam("Состав высших гармоник") || ""; }
    set THD(value) { this.setParam(value, "Состав высших гармоник"); }
    get RectifiendCurrent() { return this.getParam("Ток выпрямленный Id") || ""; }
    set RectifiendCurrent(value) { this.setParam(value, "Ток выпрямленный Id"); }

    get CoolingSystemVoltage() { return this.getParam("Напряжение системы охлаждения") || ""; }
    set CoolingSystemVoltage(value) { this.setParam(value, "Напряжение системы охлаждения"); }

    get VoltageCO() { return this.getParam("Номинальное напряжение обмотки СО") || ""; }
    set VoltageCO(value) { this.setParam(value, "Номинальное напряжение обмотки СО"); }

    get VoltageBO() { return this.getParam("Номинальное напряжение обмотки ВО") || ""; }
    set VoltageBO(value) { this.setParam(value, "Номинальное напряжение обмотки ВО"); }

    get RectifiendVoltage() { return this.getParam("Напряжение, выпрямленное Ud") || ""; }
    set RectifiendVoltage(value) { this.setParam(value, "Напряжение, выпрямленное Ud"); }
    get Frequency() { return this.getParam("Частота"); }
    set Frequency(value) { this.setParam(value, "Частота"); }
    get PhasesQuantity() { return this.getParam("Количество фаз"); }
    set PhasesQuantity(value) {
        this.setParam(value, "Количество фаз");
    }
    //#endregion BaseParams

    //#region ZIP
    get PackageType() {
        return this.getZip("Тип упаковки");
    }
    set PackageType(value) {
        this.setZip(value, "Тип упаковки");
    }
    get PackageTypeId() {
        var name = this._ctx.SelectedOptions["Тип упаковки"];
        var packege = this._ctx.Dir_Params.find(e => e.value == name);
        return packege.idDirZK;
    }
    get IP() {
        return this.getZip("Степень защиты IP");
    }
    set IP(value) {
        this.setZip(value, "Степень защиты IP");
    }
    get ExecutionHVW() {
        return this.getZip("Исполнение вводов ВН");
    }
    set ExecutionHVW(value) {
        this.setZip(value, "Исполнение вводов ВН");
    }

    get ExecutionLVW() {
        return this.getZip("Исполнение вводов НН");
    }
    set ExecutionLVW(value) {
        this.setZip(value, "Исполнение вводов НН");
    }
    get SetLVoutputBars() {
        return this.getZipBool("Комплект выводных шин");;
    }
    set SetLVoutputBars(value) {
        this.setZip(value, "Комплект выводных шин");
    }
    get TypeBKT() {
        var result = this.getZip("Тип БКТ");
        if (Conf_BL_Api.isNullOrUndefined(result)) {
            result = "БКТ с 4 датчиками";
        }
        //this.updateThermalProtectionCabinet(result);
        return result;
    }
    set TypeBKT(value) {
        this.updateThermalProtectionCabinet(value);
        this.setZip(value, "Тип БКТ");
    }
    updateThermalProtectionCabinet(typeBKT) {
        var optionType = this._ctx.OptionConstBlocks.optionType.find(e => e.name == "ШТЗ");
        if (optionType != null && typeBKT != "") {
            var optionName = optionType.optionNames.find(e => e.name.includes(typeBKT));
            this._ctx.SelectedOptions["ШТЗ"] = "";
            if (optionName != null) {
                this._ctx.SelectedOptions["ШТЗ"] = optionName.name;
            }
        }
    }
    get ThermalProtectionCabinet() {
        return this.getZipBool("ШТЗ");
    }
    set ThermalProtectionCabinet(value) {
        this.setZip(value, "ШТЗ");
    }

    get Ventilation() {
        return this.getZip("Принудительная вентиляция");
    }
    set Ventilation(value) {
        this.setZip(value, "Принудительная вентиляция");
    }
    //#endregion ZIP

    //#region bool ZIP
    get OPN() {
        return this.getZipBool("ОПН");
    }
    get Rinks() {
        return this.getZipBool("Катки");
    }
    set Rinks(value) {
        return this.setZip(value, "Катки");
    }
    get Fuse() {
        return this.getZipBool("Предохранитель");
    }
    get VibrationIsolators() {
        return this.getZipBool("Виброгасители");
    }
    //#endregion bool ZIP

    //#region generated OV

    get newOVelement_1() {
        return this.getElementOV("Класс энергоэффективности")
    }
    get newOVelement_2() {
        return this.getZipElementOV(this.IP)
    }
    get newOVelement_3() {
        return this.getZipElementOV(this.ExecutionHVW)
    }
    get newOVelement_4() {
        return this.getZipElementOV(this.ExecutionLVW)
    }
    get newOVelement_5() {
        return this.getElementOV("Мощность трансформатора")
    }
    get newOVelement_6() {
        if (this.TypeTransformer == "Преобразовательный") {
            return this.getElementOV("Номинальное напряжение обмотки СО");
        }
        return this.getElementOV("Напряжение обмотки ВН")
    }
    get newOVelement_7() {
        return this.getElementOV("Схема и группа соединения")
    }
    get newOVelement_8() {
        return this.getElementOV("Напряжение короткого замыкания")
    }
    get newOVelement_9() {
        var result = this.getZipElementOV(this.TypeBKT);
        var shtz = this.getZipElementOV(this.getZip("ШТЗ"));
        if (this.ThermalProtectionCabinet) {
            result += shtz;
        }
        return result;
    }
    get newOVelement_10() {
        return this.getZipElementOV(this.getZip("Принудительная вентиляция"))
    }
    get newOVelement_11() {
        var result = 0;
        if (this.Rinks) {
            result += Number(this.getZipElementOV(this.getZip("Катки"))) ;
        }
        if (this.VibrationIsolators) {
            result += Number(this.getZipElementOV(this.getZip("Виброгасители")));
        }
        return result;
    }
    get newOVelement_12() {
        var result = 0;
        var selectionsResult = [
            this.Fuse,
            this.OPN,
            this.SetLVoutputBars,
        ].toString();

        switch (selectionsResult.toString()) {
            case [false, false, false].toString():
                result = 0;
                break;
            case [true, false, false].toString():
                result = 1;
                break;
            case [false, true, false].toString():
                result = 2;
                break;
            case [false, false, true].toString():
                result = 3;
                break;
            case [true, true, false].toString():
                result = 4;
                break;
            case [true, false, true].toString():
                result = 5;
                break;
            case [false, true, true].toString():
                result = 6;
                break;
            case [true, true, true].toString():
                result = 7;
                break;
            default:
                result = 0;
        }
        return result;
    }
    get newOV_full() {
        var result = `${this.newOVelement_1}`;
        result += `${this.newOVelement_2}`;
        result += `${this.newOVelement_3}`;
        result += `${this.newOVelement_4}.`;
        result += `${this.newOVelement_5}`;
        result += `${this.newOVelement_6}`;
        result += `${this.newOVelement_7}`;
        result += `${this.newOVelement_8}.`;
        result += `${this.newOVelement_9}`;
        result += `${this.newOVelement_10}`;
        result += `${this.newOVelement_11}`;
        result += `${this.newOVelement_12}`;
        if (result.length < 15) {
            return "";
        }
        return result;
    }
    //#endregion generated OV

    //#region input params

    get Prefix() {
        if (this.selectedOV != null) {
            var type = this.selectedOV.TypeTransformer.split('-');
            return type[0];
        }
        return this.getParam("Префикс");
    }
    set Prefix(value) {
        this.setParam(value, "Префикс");
    }
    get compoundName() {
        var el1 = `${this.Prefix}`;
        if (!Conf_BL_Api.isNullOrUndefined(this.Ventilation) && this.Ventilation != "Нет" && !this.Prefix.includes("Д")) {
            el1 += 'Д';
        }
        var voltage = this.VoltagePrimary;
        if (this.TypeTransformer == "Преобразовательный") {
            voltage = this.VoltageCO;
        }
        var result = `${el1}-${this.Power}/${voltage}` +
            `${this.placementAbbreviation} ${this.ClimaticPerformance}${this.PlacementCategorycode}`;
        return result;
    }
    get selectedOV() { return this._numberOV ?? null; }
    set selectedOV(value) { this._numberOV = value; }
    get numberOvInput() { return this._numberOvInput ?? ""; }
    set numberOvInput(value) { this._numberOvInput = value; }
    get numberTSInput() { return this._numberTSInput ?? ""; }
    set numberTSInput(value) { this._numberTSInput = value; }
    get numberRequestCRMInput() { return this._numberRequestCRMInput ?? ""; }
    set numberRequestCRMInput(value) { this._numberRequestCRMInput = value; }
    get NumberOV_View() {
        if (this.selectedOV != null) {
            return this.selectedOV.NumberOV;
        }
        return "";
    }
    get NumberTS_View() {
        if (this.selectedOV != null) {
            return this.selectedOV.NumberTS;
        }
        return "";
    }
    get typeTransformer() {
        if (Conf_BL_Api.isNullOrUndefined(this.Prefix)) {
            return null;
        }
        if (!Conf_BL_Api.isNullOrUndefined(this.selectedOV)) {
            return this.selectedOV.GroupTrans;
        }
        var idParam = this._ctx.SelectedParams["Префикс"];
        if (!Conf_BL_Api.isNullOrUndefined(idParam)) {
            var element = this._ctx.Dir_Params.find(e => e.id == idParam);
            if (!Conf_BL_Api.isNullOrUndefined(element)) {
                return element.rule.ruleConditions[0].parentParam.value;
            }
        }
        return null;
    }

    get placementAbbreviation() {
        var element = this.getParam("Область применения");
        switch (element) {
            case "печной":
                return "П";
            case "тяговая подстанция железнодорожного транспорта":
                return "Ж";
            case "возбуждение тубо- и гидрогенератора":
                return "В";
            case "metro":
                return "М";
            case "буровой":
                return "Б";
            default:
                return "";
        }
    }
    //#endregion input params


    //#region zapas

    get PowerFull() {
        return this.getParam("PowerFull") || "";
    }

    get VN_PROV_FULL() {
        return this.getParam("VN_PROV_FULL") || "";
    }

    get NN_PROV_FULL() {
        return this.getParam("NN_PROV_FULL") || "";
    }

    get ParallelCoilsQuantityHVW() {
        return this.getParam("ParallelCoilsQuantityHVW") || "";
    }

    get ParallelCoilsQuantityLVW() {
        return this.getParam("ParallelCoilsQuantityLVW") || "";
    }

    get PXX() {
        return this.getParam("PXX") || "";
    }

    get PKZ() {
        return this.getParam("PKZ") || "";
    }

    get IXX() {
        return this.getParam("IXX") || "";
    }

    get PBV_steps_UP() {
        return this.getParam("PBV_steps_UP") || "";
    }
    get Length() {
        return this.getParam("Length") || "";
    }

    get Width() {
        return this.getParam("Width") || "";
    }

    get Height() {
        return this.getParam("Height") || "";
    }

    get LWH() {
        return this.getParam("LWH") || "";
    }

    get Weight() {
        return this.getParam("Weight") || "";
    }

    get WeightOil() {
        return this.getParam("WeightOil") || "";
    }

    get ThereIsConfiguration() {
        return this.getParam("ThereIsConfiguration") || "";
    }
    //#endregion zapas

    anyVoltageHVW(data, TypeTransformer) {
        if (TypeTransformer == "Преобразовательный") {
            return data.VoltageCO;
        }
        return data.VoltagePrimary
    }
    anyVoltageLVW(data, TypeTransformer) {
        if (TypeTransformer == "Преобразовательный") {
            return data.VoltageBO;
        }
        return data.VoltageSecondary;
    }

    getParam(name, isBool = false) {
        var idParam = this._ctx.SelectedParams[name];
        var inputValue = this._ctx.InputParams[name];
        var typeParam = this._ctx.Dir_ApplicationTables.find(e => e.name == name);
        var element = "";
        if (isBool) {
            element = false;
        }

        if (typeParam != undefined && typeParam.isInputParam) {
            return inputValue;
        }
        if (idParam != "" && idParam != undefined) {
            element = this._ctx.Dir_Params.find(e => e.id == idParam);
            if (element != null || element != undefined) {
                element = element.value;
                if (element == "другой" || element == "укажите") {
                    return inputValue;
                }
            }
        }
        if (isBool || !Conf_BL_Api.isNullOrUndefined(element)) {
            return element
        }
        //if (this.selectedOV != null) {
        //    return Conf_BL_Api.parametersMapping.getBaseParamOvToName(name, this.selectedOV);
        //}
        return element;
    }
    setParam(value, name) {
        var idParam = this._ctx.SelectedParams[name];
        var inputValue = this._ctx.InputParams[name];
        var typeParam = this._ctx.Dir_ApplicationTables.find(e => e.name == name);
        if (Conf_BL_Api.isNullOrUndefined(value)) {
            this._ctx.SelectedParams[name] = "";
            this._ctx.InputParams[name] = "";
        }
        if (typeParam != undefined && !Conf_BL_Api.isNullOrUndefined(value)) {
            var param = this._ctx.Dir_Params.find(e => e.value == value && e.typeParamFK == typeParam.id);
            if (typeParam.isInputParam) {
                this._ctx.InputParams[name] = value;
            }
            if (param != undefined && !typeParam.isInputParam) {
                this._ctx.SelectedParams[name] = param.id;
            }
            else {
                var typeParams = this._ctx.Dir_Params.filter(e => e.typeParamFK == typeParam.id);
                var mabyParam = typeParams
                    .find(e => e.value == "другой" || e.value == "укажите");

                if (mabyParam != undefined) {
                    this._ctx.SelectedParams[name] = mabyParam.id;
                    this._ctx.InputParams[name] = value;
                }
                else {
                    this._ctx.InputParams[name] = value;
                }
            }
        }
    }
    getZipBool(name) {
        var optionType = this._ctx.OptionConstBlocks.optionType.find(e => e.name == name);
        var element = false;
        if (optionType != undefined) {
            element = optionType.isSelect
        }
        return element;
    }
    getZip(name) {
        var value = this._ctx.SelectedOptions[name];
        if (Conf_BL_Api.isNullOrUndefined(value)) {
            return "";
        }
        return value;
    }
    setZip(value, name) {
        this._ctx.SelectedOptions[name] = value;
        var optionType = this._ctx.OptionConstBlocks.optionType.find(e => e.name == name);
        var flag = name == 'Комплект выводных шин';
        if (optionType) {
            optionType.isSelect = true;
        }
        if (optionType.isBool) {
            var listName = this._ctx.OptionConstBlocks.optionName.filter(e => e.optionType.name == name);
            this._ctx.SelectedOptions[name] = listName[0].name;
            optionType.isSelect = value;
        }
    }
    getElementOV(name) {
        var idParam = this._ctx.SelectedParams[name];
        var typeParam = this._ctx.Dir_ApplicationTables.find(e => e.name == name);
        var element = "";
        if (idParam != "" && idParam != undefined && typeParam != undefined) {
            element = this._ctx.Dir_Params.find(e => e.id == idParam);
            if (element != null || element != undefined) {
                return element.elementNumberOV ?? "";
            }
        }
        return "";
    }
    getZipElementOV(name) {
        var optionName = this._ctx.OptionConstBlocks.optionName.find(e => e.name == name);
        if (optionName != undefined) {
            return Number(optionName.elementNumberOV) ?? 0;
        }
        return 0;
    }
}

// Пример использования:
//  Предположим, у вас есть объект data с данными о трансформаторе: