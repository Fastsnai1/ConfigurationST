import { Conf_BL_Api } from '../bl-extensions/conf-bl-api.js';
export class UpdateAvailableOptions {
    constructor(ctxInstance) {
        //!? вызов конструктора базового класса для проверки соответствия выбранного типа расчета и обмотки относительно текущей реализации
        this._name = "BaseParamsConstructor";
        this._ctx = ctxInstance;
        this.availableOptions = ctxInstance.Dir_AllParams;
    }
    availableOptions = [];
    //#region updateAvailableOptions
    isLineTypeParamVisible(typeParam) {
        // если нет возможным пораметров для раздела => false
        var listOptions = this.getAvailableOptionsToTypeParams(typeParam.id);
        //if (typeParam.isInputParam) {
        //    return true;
        //}
        if (listOptions.length < 1) {
            return false;
        }
        return true;
    }
    clearSelectParams(typeParam) {
        // очещает выбранные дочерние параметры
        var list1 = this._ctx.Dir_ApplicationTables.filter(e => e.position > typeParam.position);
        list1.forEach((p) => {
            this._ctx.SelectedParams[p.name] = "";
            this._ctx.InputParams[p.name] = "";
        });
    }
    async trigerTypeTransformer(name) {
        if (name == "Префикс") {
            this._ctx.ApplicationTableFilters.TypeTransformer =
                this._ctx.ApplicationTableFilters.typeTransformer ?? "";
            var typeParamTrans = this._ctx.Dir_ApplicationTables.find(e => e.name == "Тип трансформатора");
            await this.updateAvailableOptions(typeParamTrans);
        }
    }
    async updateAvailableOptions(typeParam) {
        this.clearSelectParams(typeParam);

        // после изменения оставляте только зависимыет элементы
        var selectedParamId = this._ctx.SelectedParams[typeParam.name];
        var param = this._ctx.Dir_AllParams.find(e => e.id == selectedParamId);
        if (CTX_BL_CompResult.isNullOrUndefined(selectedParamId)) {
            // переключение на пустое поле
            var resultAvailableOptions = this._ctx.Dir_AllParams
                .filter(e => e.rule != null);
            resultAvailableOptions = resultAvailableOptions.filter(e => e.rule.ruleConditions
                .find(x => x.parentParam.typeParamFK == typeParam.id) != null);
            resultAvailableOptions.forEach((param) => {
                if (!this.availableOptions.some(e => e.id == param.id)) {
                    this.availableOptions.push(param);
                }
            });
        }
        if (!CTX_BL_CompResult.isNullOrUndefined(selectedParamId)) {
            // выесняем в каких разделах есть зависимые элементы
            var dependingType = this._ctx.Dir_RuleCondition.filter(e => e.parentParam.typeParamFK == param.typeParamFK);
            if (typeParam.name == "Назначение трасформатора") {
                console.log("Назначение трасформатора", dependingType);
            }
            var uniqueDependentType = Array.from(new Map(dependingType
                .map(param => [param.rule.selectParam.typeParamFK, param])).values());
            uniqueDependentType.forEach((el) => {
                var typeParamId = el.rule.selectParam.typeParamFK;
                // удалем все элементы зависимого раздела из availableOptions
                this.availableOptions = this.availableOptions.filter(e => e.typeParamFK != typeParamId);
                // берем все элементы зависимого раздела из полного справочника
                var resultAvailableOptions = this._ctx.Dir_AllParams
                    .filter(e => e.typeParamFK == typeParamId && e.rule != null);
                // оставляем только те что имеют ссылку на родительский параметр
                resultAvailableOptions = resultAvailableOptions
                    .filter(e => e.rule.ruleConditions.find(x => x.parentParamFK == selectedParamId) != null);
                this.availableOptions = this.availableOptions.concat(resultAvailableOptions);
            });
        }
        await this.trigerTypeTransformer(typeParam.name);
        await this.getFiltredList();
    }
    getAvailableOptionsToTypeParams(typeParamID) {
        // выдает список варинтов параметра
        var result = this.availableOptions.filter(e => e.typeParamFK == typeParamID);
        if (this.availableOptions.length == 0) {
            result = this._ctx.Dir_AllParams.filter(e => e.typeParamFK == typeParamID);
            this.availableOptions = this._ctx.Dir_AllParams;
        }
        if (true) {
        }
        result.sort((a, b) => {
            //Приведение к нижнему регистру перед сравнением. Это сделает сортировку нечувствительной к регистру.
            var nameA = a.value.toLowerCase();
            var nameB = b.value.toLowerCase();
            nameA = this.Conf_BL_Api.isConvertibleToNumber(nameA) ? Number(nameA) : nameA;
            nameB = this.Conf_BL_Api.isConvertibleToNumber(nameB) ? Number(nameB) : nameB;

            if (nameA < nameB) {
                return -1;
            } // a должна быть расположена перед b
            if (nameA > nameB) {
                return 1;
            }  // a должна быть расположена после b
            return 0;  // a и b равны
        });
        return result ?? [];
    }
    inputParamsShow(typeParam) {
        // Определяет надо ли показывать input поле
        var selectedParamId = this._ctx.SelectedParams[typeParam.name];
        if (!CTX_BL_CompResult.isNullOrUndefined(selectedParamId)) {
            var param = this._ctx.Dir_AllParams.find(e => e.id == selectedParamId);
            if (param.value == "другой" || param.value == "укажите") {
                return true;
            }
        }
        return false;
    }
    //#endregion updateAvailableOption
}

// Пример использования:
//  Предположим, у вас есть объект data с данными о трансформаторе: