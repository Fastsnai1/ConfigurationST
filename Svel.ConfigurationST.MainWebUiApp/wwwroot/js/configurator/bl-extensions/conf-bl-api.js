import { HttpClientConf } from '../conf.ctx.http.js';
export const Conf_BL_Api = {
    autoProps: {
    },
    updateAvailableOptions: {
        async trigerTypeTransformer(typeParam) {
            if (typeParam.name == "Префикс") {
                this.compCtx.ApplicationTableFilters.TypeTransformer =
                    this.compCtx.ApplicationTableFilters.typeTransformer ?? "";
                var typeParamTrans = this.compCtx.Dir_ApplicationTables.find(e => e.name == "Тип трансформатора");
                //await this.updateAvailableOptions(typeParamTrans);
            }
        },
    },
    //!? создается после запуска автосохранения текущего расчета по таймауту
    input: {
        apllyDefaultParams(compCtx) {
            compCtx.ApplicationTableFilters.Frequency = "50";
            compCtx.ApplicationTableFilters.PhasesQuantity = "3";
            compCtx.ApplicationTableFilters.TypeReg = "ПБВ";
            compCtx.ApplicationTableFilters.PBV_steps = "2";
            compCtx.ApplicationTableFilters.PBV_percent = "2,5";
            compCtx.ApplicationTableFilters.SeaLevel = "до 1000 м";
            compCtx.ApplicationTableFilters.WindingsMaterialFull = "Al/Al";
            compCtx.ApplicationTableFilters.SeismicStability = "6";
            compCtx.ApplicationTableFilters.RAL = "7035";
            compCtx.ApplicationTableFilters.TypeBKT = "БКТ с 4 датчиками";
            compCtx.ApplicationTableFilters.Rinks = true;
            compCtx.ApplicationTableFilters.TemperatureClasscode = "F";
            compCtx.ApplicationTableFilters.PackageType = "Стретч-пленка (транспортная высота трансформатора до 2,7 м)";
        },
        convertDateString(createdAt) {
            return moment_dateTime_ext.getFormattedDateTimeH(createdAt);
        },
        convertShortDateString(createdAt) {
            return moment_dateTime_ext.getFormattedDateTime(createdAt);
        },
    },
    price: {
        createOldDTO(selectOV, packageType) {
            var query_data = {
                classType: selectOV.ClassEffect,
                windingsSchemeId: selectOV.ConnectionGroup_IdZK,
                designation: selectOV.NumberOV,
                uvnValue: selectOV.VoltagePrimary.replace(',', '.'),
                unnValue: selectOV.VoltageSecondary.replace(',', '.'),
                windingsMaterial: selectOV.WindingsMaterialFull,
                power: selectOV.Power,
                shortCircuitVoltagePrc: selectOV.UK,
                ipType: 'IP' + selectOV.IP,
                hvInputsId: selectOV.ExecutionHVW_IdZK,
                lvInputsId: selectOV.ExecutionLVW_IdZK,
                bktId: selectOV.TypeBKT_IdZK,
                seismicStability: selectOV.SeismicStability,
                outputBusBarsKit: selectOV.PR_SHIN,
                opnUnit: selectOV.OPN,
                rollersKit: selectOV.Rinks,
                vibrationSupportKit: selectOV.VibrationIsolators,
                shtz: selectOV.ThermalProtectionCabinet,
                fuse: selectOV.Fuse,
                package: packageType,
                ventilationType: selectOV.TypeOfVentilation,
            };
            return query_data;
        },
        async calcPostFullZip(zip) {
            await this.calcPost(zip.designation, zip.name, zip.zipColections);
        },
        async calcPost(designation, name, zipColections = []) {
            try {
                var modificationMaterials = [];
                zipColections.forEach((el) => {
                    modificationMaterials.push(this.createModificationMaterial(el));
                });
                var data = {
                    "proposalNumber": null,
                    "infSystemName": "ProTrans",
                    "productType": "СТ",
                    "mainItemDesignation": designation,
                    "mainItemName": name,
                    modificationMaterials: modificationMaterials
                }
                console.log(data);
                var response = await HttpClientConf.IntegrationResponse.addNewZipPriceAny(data);
                console.log(response);
                ToastrMsgService.trigger_Success(`Успешно! Создана задача на расценку "${designation}"`, response.massege);
            } catch (e) { ToastrMsgService.trigger_Err('Ошибка!', e.message); }
        },
        createModificationMaterial(zipColection) {
            var object = {
                "designation": zipColection.zipMaterial.designation,
                "quantityConstructor": zipColection.quantity,
                "muConstructor": zipColection.zipMaterial.measurementUnit,
                "name": zipColection.zipMaterial.name,
                "includeOrExclude": zipColection.addOrExclude
            }
            return object;
        }
    },

    isConvertibleToNumber(str) {
        // проверка можно ли преобразовать строку в число
        if (typeof str !== 'string' || str.trim() === '') return false; // Проверка, что это не пустая строка или не число
        const num = Number(str);
        return !isNaN(num) && isFinite(num);
    },
    isNullOrUndefined(variable) {
        var result = variable === null || variable === undefined;
        if (typeof variable === 'string') {
            result = result || variable === "" || variable === '';
        }
        return result;
    },
    convertBoolUi(bool) {
        if (bool) {
            return "Да"
        }
        return "Нет"
    },
    createConfBaseParam(ov) {
        var confBaseParam = {
            Power: ov.Power,
            ProductName: ov.NumberOV,
            UK: ov.UK,
            VoltagePrimary: ov.VoltagePrimary,
            VoltageSecondary: ov.VoltageSecondary,
            WindingsMaterialFull: ov.WindingsMaterialFull,
            ConnectionGroup: ov.ConnectionGroup,
            PhasesQuantity: ov.PhasesQuantity,
            ClassEffect: ov.ClassEffect,
            Frequency: ov.Frequency,
            GroupTrans: ov.GroupTrans,
            TypeReg: ov.TypeReg,
            RequestNumber: ov.RequestNumber,
            RegulationFull: ov.RegulationFull
        };
        return confBaseParam;
    },
    creatFitersObj(compCtx) {
        var result = {
            numberOv: compCtx.ApplicationTableFilters.numberOvInput,
            NumberTS: compCtx.ApplicationTableFilters.numberTSInput,
            RequestNumber: compCtx.ApplicationTableFilters.numberRequestCRMInput,
            //
            TypeTransformer: compCtx.ApplicationTableFilters.getParam("Префикс"),
            ClassEffect: compCtx.ApplicationTableFilters.ClassEffect,
            PhasesQuantity: this.isNullOrUndefined(compCtx.ApplicationTableFilters.PhasesQuantity) ? 0 : compCtx.ApplicationTableFilters.PhasesQuantity,
            Power: compCtx.ApplicationTableFilters.Power,
            VoltagePrimary: compCtx.ApplicationTableFilters.VoltagePrimary,
            VoltageSecondary: compCtx.ApplicationTableFilters.VoltageSecondary,
            GroupTrans: compCtx.ApplicationTableFilters.TypeTransformer,
            ConnectionGroup: compCtx.ApplicationTableFilters.ConnectionGroup,
            UK: compCtx.ApplicationTableFilters.UK,
            TypeReg: compCtx.ApplicationTableFilters.TypeReg,
            RegulationFull: compCtx.ApplicationTableFilters.RegulationFull,
            WindingsMaterialFull: compCtx.ApplicationTableFilters.WindingsMaterialFull,
            PlacementCategorycode: compCtx.ApplicationTableFilters.PlacementCategorycode,
            ClimaticPerformance: compCtx.ApplicationTableFilters.ClimaticPerformance,
            SeismicStability: compCtx.ApplicationTableFilters.SeismicStability,
            Frequency: this.isNullOrUndefined(compCtx.ApplicationTableFilters.Frequency) ? 0 : compCtx.ApplicationTableFilters.Frequency,
            TemperatureClasscode: compCtx.ApplicationTableFilters.TemperatureClasscode,
            //
            ExecutionHVW: compCtx.ApplicationTableFilters.ExecutionHVW,
            ExecutionLVW: compCtx.ApplicationTableFilters.ExecutionLVW,
            IP: compCtx.ApplicationTableFilters.IP,
            Ventilation: compCtx.ApplicationTableFilters.Ventilation,
            //TypeBKT: compCtx.ApplicationTableFilters.TypeBKT,
            //OPN: compCtx.ApplicationTableFilters.OPN,
            //Rinks: compCtx.ApplicationTableFilters.Rinks,
            //VibrationIsolators: compCtx.ApplicationTableFilters.VibrationIsolators,
            //
        };
        if (compCtx.ApplicationTableFilters.typeTransformer == "Преобразовательный" ||
            compCtx.ApplicationTableFilters.TypeTransformer == "Преобразовательный") {
            result.VoltagePrimary = compCtx.ApplicationTableFilters.VoltageCO;
            result.VoltageSecondary = compCtx.ApplicationTableFilters.VoltageBO;
        }
        return result;
    },
    createBaseParamsFromUI(compCtx) {
        var transformerJS = {
            //
            ConnectionGroup: compCtx.ApplicationTableFilters.ConnectionGroup,
            ClassEffect: compCtx.ApplicationTableFilters.ClassEffect,
            SeaLevel: compCtx.ApplicationTableFilters.SeaLevel,
            CorrosionProtection: compCtx.ApplicationTableFilters.CorrosionProtection,
            RAL: compCtx.ApplicationTableFilters.RAL,
            PackageType: compCtx.ApplicationTableFilters.PackageType,
            ClimaticPerformance: compCtx.ApplicationTableFilters.ClimaticPerformance,
            SeismicStability: this.isNullOrUndefined(compCtx.ApplicationTableFilters.SeismicStability) ?
                "6" : compCtx.ApplicationTableFilters.SeismicStability,
            TemperatureClasscode: compCtx.ApplicationTableFilters.TemperatureClasscode,
            PlacementCategorycode: compCtx.ApplicationTableFilters.PlacementCategorycode,
            RegulationFull: Conf_BL_Api.isNullOrUndefined(compCtx.ApplicationTableFilters.RegulationFull) ?
                "±2x2,5%" : compCtx.ApplicationTableFilters.RegulationFull,
            TypeReg: Conf_BL_Api.isNullOrUndefined(compCtx.ApplicationTableFilters.TypeReg) ?
                "ПБВ" : compCtx.ApplicationTableFilters.TypeReg,
            IP: compCtx.ApplicationTableFilters.IP,
            UK: compCtx.ApplicationTableFilters.UK,
            Frequency: compCtx.ApplicationTableFilters.Frequency,
            PhasesQuantity: compCtx.ApplicationTableFilters.PhasesQuantity,
            Ventilation: compCtx.ApplicationTableFilters.Ventilation,
            VoltagePrimary: compCtx.ApplicationTableFilters.VoltagePrimary,
            VoltageSecondary: compCtx.ApplicationTableFilters.VoltageSecondary,
            ExecutionHVW: compCtx.ApplicationTableFilters.ExecutionHVW,
            ExecutionLVW: compCtx.ApplicationTableFilters.ExecutionLVW,
            WindingsMaterialFull: compCtx.ApplicationTableFilters.WindingsMaterialFull,
            WindingsMaterialHVW: compCtx.ApplicationTableFilters.WindingsMaterialHVW,
            WindingsMaterialLVW: compCtx.ApplicationTableFilters.WindingsMaterialLVW,
            Prefix: compCtx.ApplicationTableFilters.Prefix,
            //
            TypeBKT: compCtx.ApplicationTableFilters.TypeBKT,
            ThermalProtectionCabinet: compCtx.ApplicationTableFilters.ThermalProtectionCabinet,
            Fuse: compCtx.ApplicationTableFilters.Fuse,
            OPN: compCtx.ApplicationTableFilters.OPN,
            Rinks: compCtx.ApplicationTableFilters.Rinks,
            VibrationIsolators: compCtx.ApplicationTableFilters.VibrationIsolators,
            Power: compCtx.ApplicationTableFilters.Power,
            //
            CompoundName: compCtx.ApplicationTableFilters.compoundName,
            GroupTrans: compCtx.ApplicationTableFilters.TypeTransformer,
            SetLVoutputBars: compCtx.ApplicationTableFilters.SetLVoutputBars ?? false,
            NumberOV: null,
            NumberGH: null,
            NumberTS: null,
            SpecialConditions: null,
            RequestNumber: null,
            Price: null,
            PriceValidPeriod: null,
            //
            ScopeOfApplication: compCtx.ApplicationTableFilters.ScopeOfApplication,
            CoolingSystemVoltage: compCtx.ApplicationTableFilters.CoolingSystemVoltage,
            VoltageCO: compCtx.ApplicationTableFilters.VoltageCO,
            VoltageBO: compCtx.ApplicationTableFilters.VoltageBO,
            RectifiendVoltage: compCtx.ApplicationTableFilters.RectifiendVoltage,
            RectifiendCurrent: compCtx.ApplicationTableFilters.RectifiendCurrent,
            OverloadClass: compCtx.ApplicationTableFilters.OverloadClass,
            THD: compCtx.ApplicationTableFilters.THD,
        };

        return transformerJS;
    },
    createBaseParamsFromView(compCtx, selectOV) {
        var transformerJS = {
            //
            Power: selectOV.Power,
            ConnectionGroup: selectOV.ConnectionGroup,
            ClassEffect: selectOV.ClassEffect,
            ClimaticPerformance: compCtx.ApplicationTableFilters.ClimaticPerformance,
            SeismicStability: selectOV.SeismicStability,
            TemperatureClasscode: selectOV.TemperatureClasscode,
            PlacementCategorycode: selectOV.PlacementCategorycode,
            RegulationFull: selectOV.RegulationFull,
            TypeReg: selectOV.TypeReg,
            UK: selectOV.UK,
            Frequency: selectOV.Frequency,
            PhasesQuantity: selectOV.PhasesQuantity,
            VoltagePrimary: selectOV.VoltagePrimary,
            VoltageSecondary: selectOV.VoltageSecondary,
            WindingsMaterialFull: selectOV.WindingsMaterialFull,
            WindingsMaterialHVW: compCtx.ApplicationTableFilters.WindingsMaterialHVW,
            WindingsMaterialLVW: compCtx.ApplicationTableFilters.WindingsMaterialLVW,
            //
            CorrosionProtection: compCtx.ApplicationTableFilters.CorrosionProtection,
            RAL: compCtx.ApplicationTableFilters.RAL,
            PackageType: compCtx.ApplicationTableFilters.PackageType,
            Prefix: compCtx.ApplicationTableFilters.Prefix,
            SeaLevel: compCtx.ApplicationTableFilters.SeaLevel,
            //bool ZIP
            ThermalProtectionCabinet: compCtx.ApplicationTableFilters.ThermalProtectionCabinet,
            Fuse: compCtx.ApplicationTableFilters.Fuse,
            OPN: compCtx.ApplicationTableFilters.OPN,
            Rinks: compCtx.ApplicationTableFilters.Rinks,
            VibrationIsolators: compCtx.ApplicationTableFilters.VibrationIsolators,
            SetLVoutputBars: compCtx.ApplicationTableFilters.SetLVoutputBars ?? false,
            //ZIP
            //ExecutionLVW: compCtx.ApplicationTableFilters.ExecutionLVW,
            //ExecutionHVW: compCtx.ApplicationTableFilters.ExecutionHVW,
            //IP: compCtx.ApplicationTableFilters.IP,
            ExecutionLVW: selectOV.ExecutionLVW,
            ExecutionHVW: selectOV.ExecutionHVW,
            IP: selectOV.IP,
            TypeBKT: compCtx.ApplicationTableFilters.TypeBKT,
            Ventilation: compCtx.ApplicationTableFilters.Ventilation,
            //
            NumberOV: selectOV.NumberOV,
            CompoundName: compCtx.ApplicationTableFilters.compoundName,
            GroupTrans: selectOV.GroupTrans,
            NumberGH: selectOV.NumberGH,
            NumberTS: selectOV.NumberTS,
            RequestNumber: selectOV.RequestNumber,
            SpecialConditions: selectOV.SpecialConditions,
            Price: selectOV.Price,
            PriceValidPeriod: selectOV.PriceValidPeriod,
            //
            ScopeOfApplication: compCtx.ApplicationTableFilters.ScopeOfApplication,
            CoolingSystemVoltage: compCtx.ApplicationTableFilters.CoolingSystemVoltage,
            VoltageCO: selectOV.VoltagePrimary,
            VoltageBO: selectOV.VoltageSecondary,
            RectifiendVoltage: compCtx.ApplicationTableFilters.RectifiendVoltage,
            RectifiendCurrent: compCtx.ApplicationTableFilters.RectifiendCurrent,
            OverloadClass: compCtx.ApplicationTableFilters.OverloadClass,
            THD: compCtx.ApplicationTableFilters.THD,
        };

        return transformerJS;
    },
    getIgnorListToType(typeTransformer, ip) {
        var result = [];
        if (typeTransformer == 'Преобразовательный') {
            result = ["NumberOV", "NumberGH",
                "NumberTS", "Price", "PriceValidPeriod", "CorrosionProtection",
                "TemperatureClasscode", "CoolingSystemVoltage", "VoltagePrimary", "VoltageSecondary", "RequestNumber", "SpecialConditions"];
        }
        if (typeTransformer == "Силовой") {
            result = ["NumberOV", "NumberGH", "RectifiendCurrent", "RectifiendVoltage", "THD",
                "NumberTS", "Price", "PriceValidPeriod", "VoltageCO", "VoltageBO", "CorrosionProtection", "ScopeOfApplication",
                "TemperatureClasscode", "CoolingSystemVoltage", "OverloadClass", "RequestNumber", "SpecialConditions"];
        }
        if (ip == "00") {
            result.push("RAL");
        }
        return result
    },
    checkingRequiredParameters(transformerJS, compCtx) {
        var typeTransformer = compCtx.ApplicationTableFilters.typeTransformer
        if (this.isNullOrUndefined(typeTransformer)) { new Error("Заполните все обязательные поля!") }
        var ignorList1 = this.getIgnorListToType(typeTransformer, transformerJS.IP);
        var errFlag = false;
        for (const key in transformerJS) {
            if (ignorList1.includes(key)) {
                continue;
            }
            if (transformerJS.hasOwnProperty(key)) {
                var value = transformerJS[key];
                if (value !== null && value !== '') {
                }
                else {
                    console.log(`${key}: ${value}`);
                    errFlag = true;
                }
            }
        }
        if (!this.isVailidRAL(transformerJS.RAL) && transformerJS.IP != "00") {
            throw new Error("RAL должен состоять только из 4 цифр");
        }
        if (transformerJS.IP == "00") {
            transformerJS.RAL = "";
        }
        if (errFlag) {
            throw new Error("Заполните все обязательные поля!");
        }
    },
    isVailidRAL(Ral) {
        if (this.isConvertibleToNumber(Ral) && Ral.length == 4) {
            return true;
        }
        return false;
    },
    parametersMapping: {
        getBaseParamOvToName(name, ov) {
            if (Conf_BL_Api.isNullOrUndefined(ov)) {
                return "";
            }
            switch (name) {
                case "Мощность трансформатора":
                    return ov.Power;
                case "Область применения":
                    return ov.ScopeOfApplication;
                case "Тип трансформатора":
                    return ov.GroupTrans;
                case "Класс энергоэффективности":
                    return ov.ClassEffect;
                case "Класс перегрузок":
                    return ov.OverloadClass;
                case "Схема и группа соединения":
                    return ov.ConnectionGroup;
                case "Напряжение короткого замыкания":
                    return ov.UK;
                case "Вид регулирования напряжения":
                    return ov.TypeReg;
                case "Число ступеней регулирования":
                    return ov.PBV_steps; // Оставляю как есть, так как не уверен в правильности camelCase -> PascalCase
                case "Глубина регулирования напряжения":
                    return ov.PBV_percent; // Оставляю как есть, так как не уверен в правильности camelCase -> PascalCase
                case "Материал обмоток":
                    return ov.WindingsMaterialFull;
                case "Напряжение обмотки ВН":
                    return ov.VoltagePrimary;
                case "Напряжение обмотки НН":
                    return ov.VoltageSecondary;
                case "Климатическое исполнение":
                    return ov.ClimaticPerformance;
                case "Сейсмостойкость":
                    return ov.SeismicStability;
                case "Класс нагревостойкости":
                    return ov.TemperatureClasscode;
                case "Категория размещения":
                    return ov.PlacementCategorycode;
                case "Высота установки над уровнем моря, не более":
                    return ov.SeaLevel;
                case "Требование к защите от коррозии":
                    return ov.CorrosionProtection;
                case "Тип кожуха (RAL)":
                    return ov.RAL; // Здесь не меняю, так как уже в верхнем регистре (может быть константой)
                case "Тип упаковки":
                    return ov.PackageType;
                case "Состав высших гармоник":
                    return ov.THD; // Здесь не меняю, так как уже в верхнем регистре (может быть константой)
                case "Ток выпрямленный Id":
                    return ov.RectifiendCurrent;
                case "Напряжение системы охлаждения":
                    return ov.CoolingSystemVoltage;
                case "Номинальное напряжение обмотки СО":
                    return ov.VoltageCO;
                case "Номинальное напряжение обмотки ВО":
                    return ov.VoltageBO;
                case "Напряжение, выпрямленное Ud":
                    return ov.RectifiendVoltage;
                case "Частота":
                    return ov.Frequency;
                case "Количество фаз":
                    return ov.PhasesQuantity;
                default:
                    return "";
            }
        }
    }
}