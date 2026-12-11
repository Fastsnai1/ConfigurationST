//import { reactive } from 'vue';
import { versionedImport } from '../utils.js';
import { Conf_BL_Api } from '../configurator/bl-extensions/conf-bl-api.js';
import { HttpClientConf } from '../configurator/conf.ctx.http.js';
import { CTX_BL_CompResult } from '../pro-trans-core/v5/bl-extensions/comp-result-api.js';
import { IdentityService } from '../main-app/identity/identity.js';

export class ApplicationTablesCompPageApp extends PageViewModelInstanceAbstract {
    constructor(htmlClient) {
        super({
            pageCode: 'application-tables',
            pageName: 'Выбор трансформатора по параметрам',
            pageDescription: '',
            htmlTemplate: null,
        }, {
            data() {
                return {
                    compCtx: Vue.reactive(ConfiguratorCompCtx),
                    //compCtx: reactive(ConfiguratorCompCtx),
                    Conf_BL_Api: Conf_BL_Api,
                    HttpClientConf: HttpClientConf,
                    availableOptions: [],
                    applicationTableFilters: {},
                    journalFilters: [],
                    createRule: {
                        select: {
                            typeValue: null,
                            typeParam: null,
                            param: null,
                            parentParam: null,
                        },
                        create: {
                            typeParam: null,
                            param: null,
                        },
                    },
                    selectOvConf: null,
                    pageHeader: 'начните работу с выбора страницы в главном меню ProTrans',
                    isCalcInnit: false,
                    userData: null,
                    testDataCRM: {
                        "baseParam": {
                            "Price": null,
                            "NumberOV": null,
                            "NumberGH": "С136.16406.0000",
                            "CompoundName": null,
                            "NumberTS": "ТС № 1-4113",
                            "Prefix": "ТСЗ",
                            "ScopeOfApplication": "Силовой",
                            "CoolingSystemVoltage": null,
                            "VoltageCO": null,
                            "VoltageBO": null,
                            "RectifiendCurrent": null,
                            "RectifiendVoltage": null,
                            "OverloadClass": "45",
                            "THD": null,
                            "ClassEffect": "Класс С",
                            "Power": "2500",
                            "VoltagePrimary": "6",
                            "VoltageSecondary": "0,4",
                            "UK": "6",
                            "ClimaticPerformance": "У",
                            "PlacementCategorycode": "3",
                            "WindingsMaterialFull": "Al/Al",
                            "ConnectionGroup": "D/Yн-11",
                            "TypeReg": "ПБВ",
                            "RegulationFull": "±2x2,5%",
                            "IP": "00",

                            "ExecutionHVW": "Верхнее",
                            "ExecutionLVW": "Верхнее",
                            "TypeBKT": "БКТ с 4 датчиками",
                            "ThermalProtectionCabinet": false,
                            "Fuse": false,
                            "OPN": false,
                            "Rinks": true,
                            "VibrationIsolators": false,
                            "SeismicStability": "6",
                            "PackageType": "typePac",
                            "Ventilation": "Нет",
                            "TemperatureClasscode": "F/F",
                            "SetLVoutputBars": false,
                            "RAL": "7035",
                            "CorrosionProtection": null,
                            PhasesQuantity: "",
                            Frequency: "",
                            "SeaLevel": "до 1000 м"
                        },
                        "configuration": {
                            "options": [{
                                "$id": "3",
                                "id": "7dd2f7af-0de2-44ea-fa69-08de18455eb1",
                                "name": "Установка ОПН",
                                "nameType": "ОПН",
                                "numberZip": "6ЭТ.005.531-01",
                                "addOrExclude": true,
                                "measurementUnit": "шт",
                                "price": 0
                            },]
                        }
                    },
                    ignorOptionList: [/* "Принудительная вентиляция", */ "Исполнение вводов НН", "Исполнение вводов ВН", "Степень защиты IP"],
                    nameButton: "Создать продукт",
                }
            },
            methods: {
                async innitEnvironment() {
                    try {
                        const versionedConf_BL_Api = versionedImport('../configurator/bl-extensions/conf-bl-api.js');
                        const { Conf_BL_Api } = await import(versionedConf_BL_Api);
                        this.Conf_BL_Api = Conf_BL_Api
                        const versionedHttpClientConf = versionedImport('../configurator/conf.ctx.http.js');
                        const { HttpClientConf } = await import(versionedHttpClientConf);
                        this.HttpClientConf = HttpClientConf;
                    } catch (error) {
                        console.error('Ошибка при импорте модуля page-app.start-partial-page.js:', error);
                        // Можно перебросить ошибку дальше или вернуть какое-то значение по умолчанию
                        throw error; // Или return null;
                    }
                },
                async openDocks() {
                    await new Promise(resolve => setTimeout(resolve));
                    window.open('https://kb.bez.sk/pages/viewpage.action?pageId=174175202', '_blank');
                },
                visobelToAdmin() {
                    if (IdentityService.currentUser?.userRoles?.includes("Администратор")) {
                        return true;
                    }
                    return false;
                },
                //#region Errors
                maxVoltageError(ov) {
                    if (Number(ov.VoltagePrimary) > 50 ||
                        Number(ov.VoltageSecondary) > 50 ||
                        Number(ov.VoltageBO) > 50 ||
                        Number(ov.VoltageCO) > 50) {
                        throw { message: "Напряжение обмоток должно быть меньше 50кВт" }
                    }
                },
                //#endregion Errors

                //#region tests
                async testChekInXML() {
                    var response = await this.HttpClientConf.IntegrationResponse.checkZip("6ЭТ.005.199");
                    var el1 = response.find(e => e.designation == "6ЭТ.005.199");
                    var response2 = await this.HttpClientConf.IntegrationResponse.checkZip("6ЭТ.005.244-02");
                    var el2 = response2.find(e => e.designation == "6ЭТ.005.244-02");
                    console.log(el1);
                    console.log(el2);
                },
                async testCalcGetPrice() {
                    var response = await this.HttpClientConf.IntegrationResponse.getPriceAny("0ЭТ.435.000");
                    console.log(response);
                },
                async testCalcPost() {
                    var data = {
                        "proposalNumber": null,
                        "infSystemName": "ProTrans",
                        "productType": "СТ",
                        "mainItemDesignation": "0ЭТ.435.000",
                        "mainItemName": "Название"
                    }
                    var response = await this.HttpClientConf.IntegrationResponse.addNewZipPriceAny(data);
                    console.log(response);
                },
                comparisonOfParameters(data) {
                    var data = this.testDataCRM;
                    var baseParamUI = this.getBaseParams();
                    var ignorList = ["OPN", "CompoundName",]
                    for (const key in data.baseParam) {
                        if (ignorList.includes(key)) {
                            continue;
                        }
                        var valueUI = baseParamUI[key];
                        var valueData = data.baseParam[key];
                        if (valueUI != valueData) {
                            if (this.Conf_BL_Api.isNullOrUndefined(valueUI) && this.Conf_BL_Api.isNullOrUndefined(valueData)) {
                                continue
                            }
                            console.log(key, valueUI, valueData)
                        }
                    };
                },
                editPostToCRM() {
                    var data = this.testDataCRM;
                    var test = this.createDataToSend("edit", data)
                    console.log("письмо от sourceSystem conf отправлено");
                    //var response = await this.HttpClientConf.IntegrationResponse.checkZip("6ЭТ.005.201-03");
                    //console.log(response);
                    // parent - это ссылка на родительское окно
                    parent.postMessage(JSON.stringify(test), "*"); // Укажите точный домен родительского приложения
                },
                async addRoleDirs() {
                    try {
                        var result = [
                            {
                                "Id": "FD51786A-F395-479F-F5B6-08DDEAC9BC7A",
                                "SelectParamFK": "795B5FA4-07BA-4206-9C49-08DDE61DDE66"
                            },
                            {
                                "Id": "48C53E9D-05B2-46B5-F5B7-08DDEAC9BC7A",
                                "SelectParamFK": "97032D3C-12BC-47D9-9C4A-08DDE61DDE66"
                            },
                            {
                                "Id": "CDAFA876-F3D2-4B44-1EFF-08DDE62526EF",
                                "SelectParamFK": "5B9AE7AC-44FF-44B0-DFF6-08DDE62526EB"
                            },
                            {
                                "Id": "3BD05367-A5D8-4EF7-B74C-08DDE626D19F",
                                "SelectParamFK": "65EA61FA-7784-42D1-DB9D-08DDE626D19C"
                            },
                            {
                                "Id": "98956BF4-DF06-4C54-DB18-08DDE627B586",
                                "SelectParamFK": "098B7D7F-9780-4F1F-D7EE-08DDE627B583"
                            },
                            {
                                "Id": "3BF82543-42DE-4909-DB19-08DDE627B586",
                                "SelectParamFK": "CF04E4EA-7FFE-4BE0-D7EF-08DDE627B583"
                            },
                            {
                                "Id": "4A59E290-4160-47C7-DB1A-08DDE627B586",
                                "SelectParamFK": "B8AD0E2E-D32A-4CD0-D7F0-08DDE627B583"
                            },
                            {
                                "Id": "E7898B40-5017-438F-DB1B-08DDE627B586",
                                "SelectParamFK": "62AB85BF-D312-46BA-D7F1-08DDE627B583"
                            },
                            {
                                "Id": "7233AC94-0A3C-478F-DB1C-08DDE627B586",
                                "SelectParamFK": "D5F22188-6562-410F-D7F2-08DDE627B583"
                            },
                            {
                                "Id": "FC62EAF0-BC5B-47F1-DB1D-08DDE627B586",
                                "SelectParamFK": "65990CFE-3075-4003-D7F3-08DDE627B583"
                            },
                            {
                                "Id": "37F868B5-50BD-4B68-DB1E-08DDE627B586",
                                "SelectParamFK": "BC3E9E9C-1317-4FAA-D7F4-08DDE627B583"
                            },
                            {
                                "Id": "81FD01BB-4ECF-4259-DB1F-08DDE627B586",
                                "SelectParamFK": "64069F94-5B2F-464B-D7F5-08DDE627B583"
                            },
                            {
                                "Id": "3D34AD77-68D5-44F0-189D-08DDE6293CF4",
                                "SelectParamFK": "AC6E7103-B0BC-4FCA-4A31-08DDE6293CEF"
                            },
                            {
                                "Id": "76917CFF-E3FC-406F-189E-08DDE6293CF4",
                                "SelectParamFK": "D9369A01-F658-464E-4A32-08DDE6293CEF"
                            },
                            {
                                "Id": "2C2ACF65-6505-490B-189F-08DDE6293CF4",
                                "SelectParamFK": "DAAD7B46-29FC-46CE-4A33-08DDE6293CEF"
                            },
                            {
                                "Id": "D99EA9BD-9C51-4FA7-18A0-08DDE6293CF4",
                                "SelectParamFK": "3262D4A1-C2A7-4387-4A34-08DDE6293CEF"
                            },
                            {
                                "Id": "0067D9BB-45F4-4886-18A1-08DDE6293CF4",
                                "SelectParamFK": "E5067B24-7010-4AD1-4A35-08DDE6293CEF"
                            },
                            {
                                "Id": "492A59B6-D817-4F14-18A2-08DDE6293CF4",
                                "SelectParamFK": "EFB79609-F842-4C3B-4A36-08DDE6293CEF"
                            },
                            {
                                "Id": "785E4A89-F6C5-47D9-18A3-08DDE6293CF4",
                                "SelectParamFK": "56C8CA8F-C6CB-4E4C-4A37-08DDE6293CEF"
                            },
                            {
                                "Id": "C81E4728-D68C-4E2C-18A4-08DDE6293CF4",
                                "SelectParamFK": "C37E5F1E-C41E-4440-4A38-08DDE6293CEF"
                            },
                            {
                                "Id": "1DD8113B-0472-4832-18A5-08DDE6293CF4",
                                "SelectParamFK": "48FDB425-C6DD-47A7-4A39-08DDE6293CEF"
                            },
                            {
                                "Id": "5356A75E-EC1F-49E5-18A6-08DDE6293CF4",
                                "SelectParamFK": "3283FDE3-19A9-48CA-4A3A-08DDE6293CEF"
                            },
                            {
                                "Id": "B526B0F8-9EA4-494E-18A7-08DDE6293CF4",
                                "SelectParamFK": "AD4655E4-483A-4D09-4A3B-08DDE6293CEF"
                            },
                            {
                                "Id": "4CF38D71-94ED-4E8B-18A8-08DDE6293CF4",
                                "SelectParamFK": "416736AA-2BAD-49A1-4A3C-08DDE6293CEF"
                            },
                            {
                                "Id": "42B4CC6E-A952-4536-18A9-08DDE6293CF4",
                                "SelectParamFK": "0B4AD62C-9250-4D6D-4A3D-08DDE6293CEF"
                            },
                            {
                                "Id": "2AD4C2A8-7E96-44C3-18AA-08DDE6293CF4",
                                "SelectParamFK": "A951E2D5-D658-4A2A-4A3E-08DDE6293CEF"
                            },
                            {
                                "Id": "83D6296F-30CF-429F-18AB-08DDE6293CF4",
                                "SelectParamFK": "95099678-14D3-4ABB-4A3F-08DDE6293CEF"
                            },
                            {
                                "Id": "AFE4F481-FF71-4880-18AC-08DDE6293CF4",
                                "SelectParamFK": "2242607A-1193-4971-4A40-08DDE6293CEF"
                            },
                            {
                                "Id": "948A58C2-15F0-4F67-BAF5-08DDEA14F60D",
                                "SelectParamFK": "F36CDA18-FE31-4E6F-71AE-08DDEA14F60E"
                            },
                            {
                                "Id": "8B442FF9-5874-46DE-7128-08DDEC609C6B",
                                "SelectParamFK": "0B8C3ACF-3C94-4AE0-16E8-08DDEC609C6A"
                            },
                            {
                                "Id": "91BD4C51-4B1E-45BA-7129-08DDEC609C6B",
                                "SelectParamFK": "A1C14B3C-00B2-45D3-16E9-08DDEC609C6A"
                            },
                            {
                                "Id": "004998B3-8B44-435D-712A-08DDEC609C6B",
                                "SelectParamFK": "5070F959-D67F-43B0-16EA-08DDEC609C6A"
                            },
                            {
                                "Id": "8DD07858-8025-4F93-712B-08DDEC609C6B",
                                "SelectParamFK": "D97B164C-7907-45E3-16EB-08DDEC609C6A"
                            },
                            {
                                "Id": "B6F70727-E6EA-4A15-712C-08DDEC609C6B",
                                "SelectParamFK": "38AFF48F-FC87-4317-16EC-08DDEC609C6A"
                            },
                            {
                                "Id": "948F1A16-F6D1-4210-712D-08DDEC609C6B",
                                "SelectParamFK": "C6E3FB89-B73C-4076-16ED-08DDEC609C6A"
                            },
                            {
                                "Id": "D0B673DF-CF48-465D-712E-08DDEC609C6B",
                                "SelectParamFK": "18EA6AA0-997E-4F6C-16EE-08DDEC609C6A"
                            },
                            {
                                "Id": "01E8DEF2-D7EE-4283-712F-08DDEC609C6B",
                                "SelectParamFK": "01F9C99B-881F-4BBA-16EF-08DDEC609C6A"
                            },
                            {
                                "Id": "DA8ADB68-6C76-45E4-7130-08DDEC609C6B",
                                "SelectParamFK": "8F87B61B-3590-4DE3-16F0-08DDEC609C6A"
                            },
                            {
                                "Id": "C899589E-0E27-49A0-7131-08DDEC609C6B",
                                "SelectParamFK": "592FC6A0-BBA0-4533-16F1-08DDEC609C6A"
                            },
                            {
                                "Id": "B7EF4D7D-BCD1-4E81-7132-08DDEC609C6B",
                                "SelectParamFK": "BBD33DB7-E8D6-4682-16F2-08DDEC609C6A"
                            },
                            {
                                "Id": "9C3A4BC9-A4F1-4EFC-7133-08DDEC609C6B",
                                "SelectParamFK": "154BACD4-C37E-4803-16F3-08DDEC609C6A"
                            },
                            {
                                "Id": "70C2E401-906A-4F8C-7134-08DDEC609C6B",
                                "SelectParamFK": "CDEB05CC-BA42-47C5-16F4-08DDEC609C6A"
                            },
                            {
                                "Id": "1A1BA57B-BA26-4EDA-7135-08DDEC609C6B",
                                "SelectParamFK": "8C636525-875D-44CE-16F5-08DDEC609C6A"
                            },
                            {
                                "Id": "40BC7485-4E83-4BDD-7136-08DDEC609C6B",
                                "SelectParamFK": "012CF7A8-12CD-4AF2-16F6-08DDEC609C6A"
                            },
                            {
                                "Id": "41553EC5-9F2A-4D20-7137-08DDEC609C6B",
                                "SelectParamFK": "AC1C74CE-E3F4-4F37-16F7-08DDEC609C6A"
                            },
                            {
                                "Id": "0BA8D638-9F54-490B-7138-08DDEC609C6B",
                                "SelectParamFK": "1BA2469E-A9D8-44F7-16F8-08DDEC609C6A"
                            },
                            {
                                "Id": "C4DFB22A-2D37-4FC6-7139-08DDEC609C6B",
                                "SelectParamFK": "5A371E8B-BF0C-46B3-16F9-08DDEC609C6A"
                            },
                            {
                                "Id": "A523D217-1EE2-481C-713A-08DDEC609C6B",
                                "SelectParamFK": "4CAC56D7-8023-4B2A-16FA-08DDEC609C6A"
                            },
                            {
                                "Id": "8015570F-5C02-4502-713B-08DDEC609C6B",
                                "SelectParamFK": "838285EF-0BDA-4338-16FB-08DDEC609C6A"
                            },
                            {
                                "Id": "6F468CF7-1C00-43BB-713C-08DDEC609C6B",
                                "SelectParamFK": "D793D611-F13F-4D76-16FC-08DDEC609C6A"
                            }
                        ];
                        ;
                        //for (var i = 0; i < result.length; i++) {
                        //    result[i].ruleConditions = [];
                        //}
                        var respounse = await this.HttpClientConf.AddDirs.addParamsAndRule(result);
                    } catch (e) {
                        console.log(e);
                    }
                },
                async getAnyOV() {
                    var resp = await this.HttpClientConf.getAnyOV("1ЭТ.674.152.231-12.5");
                    console.log()
                },
                //#endregion tests

                //#region edit to CRM
                async editProduct(data) {
                    // стартовый метод при приходе продукта на редактирование
                    this.applyBaseParams(this.compCtx, data.baseParam);
                    await this.trigerTypeTransformer("Префикс");
                    this.applyZipUI(data.baseParam)
                    //this.applyZip(this.compCtx, data);
                    var listOV = await this.getFiltredList();
                    if (listOV.length >= 1 && !this.Conf_BL_Api.isNullOrUndefined(data.baseParam.NumberOV)) {
                        await this.toggleRowSelection(listOV[0]);
                    }
                    this.comparisonOfParameters(data);
                    //this.updeteUiForTrigerIP00();
                    await this.sortedListOV();
                    console.log("test1")
                    this.nameButton = "Сохранить изменения"
                },
                applyZip(compCtx, data) {
                    // выставляет значения зипов согласно конфигурации
                    compCtx.OptionConstBlocks.optionType.forEach((optionType) => {
                        optionType.isSelect = this.getValueZipOVonCRM(optionType.name, data.baseParam);
                        if (data.configuration.options.some(e => e.nameType == optionType.name)) {
                            var option = data.configuration.options.find(e => e.nameType == optionType.name);
                            optionType.isSelect = option.addOrExclude;
                        }
                    });
                },
                getValueZipOVonCRM(nameType, ov) {
                    // Правки: достает значение из объекта СРМ есть похожий метод надо утрясти синтаксис
                    switch (nameType) {
                        case "Катки":
                            return ov.Rinks;
                            break;
                        case "ОПН":
                            return ov.OPN;
                            break;
                        case "Виброгасители":
                            return ov.VibrationIsolators;
                            break;
                        case "Предохранитель":
                            return ov.Fuse;
                            break;
                        default:
                            console.log("такой опции нет.");
                            return 1;
                            break;
                    }
                },
                applyBaseParams(compCtx, data) {
                    // пименяем параметры в контекст
                    compCtx.ApplicationTableFilters.numberOvInput = data.NumberOV;
                    compCtx.ApplicationTableFilters.Prefix = data.Prefix;
                    compCtx.ApplicationTableFilters.ScopeOfApplication = data.ScopeOfApplication;
                    compCtx.ApplicationTableFilters.CoolingSystemVoltage = data.CoolingSystemVoltage;
                    compCtx.ApplicationTableFilters.VoltageCO = data.VoltageCO;
                    compCtx.ApplicationTableFilters.VoltageBO = data.VoltageBO;
                    compCtx.ApplicationTableFilters.RectifiendCurrent = data.RectifiendCurrent;
                    compCtx.ApplicationTableFilters.RectifiendVoltage = data.RectifiendVoltage;
                    compCtx.ApplicationTableFilters.OverloadClass = data.OverloadClass;
                    compCtx.ApplicationTableFilters.THD = data.THD;
                    compCtx.ApplicationTableFilters.ClassEffect = data.ClassEffect;
                    compCtx.ApplicationTableFilters.Power = data.Power;
                    compCtx.ApplicationTableFilters.VoltagePrimary = data.VoltagePrimary;
                    compCtx.ApplicationTableFilters.VoltageSecondary = data.VoltageSecondary;
                    compCtx.ApplicationTableFilters.UK = data.UK;
                    compCtx.ApplicationTableFilters.ClimaticPerformance = data.ClimaticPerformance;
                    compCtx.ApplicationTableFilters.PlacementCategorycode = data.PlacementCategorycode;
                    compCtx.ApplicationTableFilters.WindingsMaterialFull = data.WindingsMaterialFull;
                    compCtx.ApplicationTableFilters.ConnectionGroup = data.ConnectionGroup;
                    compCtx.ApplicationTableFilters.TypeReg = data.TypeReg;
                    compCtx.ApplicationTableFilters.RegulationFull = data.RegulationFull;
                    compCtx.ApplicationTableFilters.IP = data.IP;
                    compCtx.ApplicationTableFilters.ExecutionHVW = data.ExecutionHVW;
                    compCtx.ApplicationTableFilters.ExecutionLVW = data.ExecutionLVW;
                    compCtx.ApplicationTableFilters.TypeBKT = data.TypeBKT;
                    compCtx.ApplicationTableFilters.ThermalProtectionCabinet = data.ThermalProtectionCabinet;
                    compCtx.ApplicationTableFilters.SeismicStability = data.SeismicStability;
                    compCtx.ApplicationTableFilters.PackageType = data.PackageType;
                    compCtx.ApplicationTableFilters.Ventilation = data.Ventilation;
                    compCtx.ApplicationTableFilters.TemperatureClasscode = data.TemperatureClasscode;
                    compCtx.ApplicationTableFilters.SetLVoutputBars = data.SetLVoutputBars;
                    compCtx.ApplicationTableFilters.RAL = data.RAL;
                    compCtx.ApplicationTableFilters.CorrosionProtection = data.CorrosionProtection;
                    compCtx.ApplicationTableFilters.SeaLevel = data.SeaLevel;
                    compCtx.ApplicationTableFilters.Frequency = data.Frequency;
                    compCtx.ApplicationTableFilters.OverloadClass = data.OverloadClass;
                    compCtx.ApplicationTableFilters.PhasesQuantity = data.PhasesQuantity;
                    compCtx.ApplicationTableFilters.ExecutionHVW = data.ExecutionHVW;
                    compCtx.ApplicationTableFilters.ExecutionLVW = data.ExecutionLVW;
                },
                getSelectParam(id) {
                    // поиск выбранного параметра
                    var result = null;
                    if (id != null || id != undefined) {
                        result = this.compCtx.Dir_Params.find(e => e.id == id);
                        result = result.value;
                    }
                    return result;
                },
                //#endregion edit to CRM

                //#region talk to CRM
                nullParamsToType(ov) {
                    if (ov.GroupTrans == "Силовой") {
                        ov.VoltageBO = null;
                        ov.VoltageCO = null;
                    }
                    if (ov.GroupTrans == "Преобразовательный") {
                        ov.VoltagePrimary = null;
                        ov.VoltageSecondary = null;
                    }
                },
                postToCRM(data) {
                    var dataToSend = {
                        sourceSystem: "conf",
                        sourceHub: "stconf",
                        message: "specification",
                        data: data
                    };
                    console.log("письмо от sourceSystem conf отправлено");
                    //var response = await this.HttpClientConf.IntegrationResponse.checkZip("6ЭТ.005.201-03");
                    //console.log(response);
                    // parent - это ссылка на родительское окно
                    parent.postMessage(JSON.stringify(dataToSend), "*"); // Укажите точный домен родительского приложения
                },
                postLoadDone() {
                    var dataToSend = {
                        sourceSystem: "conf",
                        sourceHub: "stconf",
                        message: "load_done",
                        data: {
                            baseParam: {},
                            configuration: {}
                        }
                    };
                    console.log("Конфигуратор загружен");
                    // parent - это ссылка на родительское окно
                    parent.postMessage(JSON.stringify(dataToSend), "*"); // Укажите точный домен родительского приложения
                },
                createDataToCrm() {
                    try {
                        var baseParam = this.getBaseParams();
                        this.Conf_BL_Api.checkingRequiredParameters(baseParam, this.compCtx);
                        var configuration = this.createConfToCRM2();
                        var configurationView = this.createConfForViewToCRM(baseParam.NumberOV);
                        var price = null;
                        if (configuration != null) {
                            price = this.calcFullPrice(configuration);
                            //configuration.price = price;
                            baseParam.Price = price;
                        }
                        if (configurationView != null) {
                            configurationView.price = price;
                            configurationView.NumberOV = this.compCtx.ApplicationTableFilters.selectedOV.NumberOV;
                        }
                        this.nullParamsToType(baseParam);
                        baseParam.ConfigurationChanges = this.createMessageUpdateOV(baseParam);
                        var data = {
                            baseParam: baseParam,
                            configuration: configurationView
                        }

                        console.log("baseParam", baseParam);
                        console.log("configuration", configuration);
                        console.log("data", data);
                        console.log("ConfigurationChanges", baseParam.ConfigurationChanges);
                        this.maxVoltageError(baseParam);
                        this.postToCRM(data);
                    } catch (e) {
                        console.warn(e);
                        ToastrMsgService.trigger_Err('Ошибка!', e.message);
                    }
                },
                createMessageUpdateOV(baseParam) {
                    var conf = this.createConfForViewToCRM();
                    if (conf == null || baseParam.ClassEffect == "Класс С") {
                        return "";
                    }
                    var result = ""
                    conf.options.forEach((option) => {
                        if (option.nameType != 'Тип упаковки') {
                            var chip = option.addOrExclude ? "добавить" : "исключить"
                            result += `${chip} ${option.nameType};`
                        }
                    })
                    console.log(result);
                    return result;
                },
                //
                getSelectConf(NumberOV) {
                    var configuration = null;
                    if (this.selectOvConf != null && this.selectOVIsUi()) {
                        configuration = {
                            NumberOV: NumberOV,
                            options: [],
                            fullConf: true,
                            price: this.selectOvConf.price,
                            priceOV: this.selectOvConf.priceOV
                        }
                        var listOptionType = this.compCtx.OptionConstBlocks.optionType.filter(e => e.isSelect);
                        //добавление всех выбраных опций из зарегистрированных
                        this.selectOvConf.options.forEach((option) => {
                            var isSelect = listOptionType.some(e => e.name == option.nameType);
                            if (isSelect && option.addOrExclude) {
                                configuration.options.push(option);
                            }
                            if (!isSelect && !option.addOrExclude) {
                                configuration.options.push(option);
                            }
                        });
                        // проверка выбрал ли МП больше опций чем зарегестрированно
                        listOptionType.forEach((typeParam) => {
                            var isOnList = this.selectOvConf.options.some(e => e.nameType == typeParam.name);
                            if (!isOnList) {
                                configuration.fullConf = false;
                                var option =
                                {
                                    numberZip: null,
                                    name: null,
                                    nameType: typeParam.name,
                                    addOrExclude: true
                                };
                                configuration.options.push(option);
                            }
                        });
                    }
                    return configuration
                },
                selectOVIsUi() {
                    if (this.compCtx.ApplicationTableFilters.selectedOV != null) {
                        var isUi = this.compCtx.Dir_CT_View.some(e => e.NumberOV == this.compCtx.ApplicationTableFilters.selectedOV.NumberOV);
                        return isUi;
                    }
                    return false;
                },
                getBaseParams() {
                    var configuration = this.createConfToCRM2();
                    var configurationView = this.createConfForViewToCRM();
                    var baseParam = this.Conf_BL_Api.createBaseParamsFromUI(this.compCtx);
                    if (this.selectOVIsUi()) {
                        var selectedOV = this.compCtx.ApplicationTableFilters.selectedOV
                        baseParam = this.Conf_BL_Api.createBaseParamsFromView(this.compCtx, selectedOV);
                        var price = this.getToUIFullPrice();
                        if (configuration != null &&
                            configuration.fullConf &&
                            baseParam.ClassEffect == "Класс С" &&
                            price != "-"
                        )
                        {
                            baseParam.NumberOV = this.compCtx.ApplicationTableFilters.newOV_full;
                            return baseParam;
                        }
                        if (configuration != null && (!configurationView.fullConf && price == "-")) {
                            baseParam.NumberOV = null;
                            baseParam.NumberGH = null;
                            baseParam.NumberTS = null;
                        }
                    }
                    return baseParam;
                },
                createDataToSend(massege, data) {
                    var dataToSend = {
                        sourceSystem: "conf",
                        sourceHub: "stconf",
                        message: massege,
                        data: data
                    };
                    return dataToSend;
                },
                //
                converValueZipZero(value) {
                    if (this.isBoolean(value)) {
                        return value;
                    }
                    if (value == "Нет" ||
                        value == "без дополнительных шин" ||
                        value == "Стретч-пленка (транспортная высота трансформатора до 2,7 м)" ||
                        value == "00") {
                        return "";
                    }
                    //if (!this.Conf_BL_Api.isNullOrUndefined(value)) {
                    //    return value.replace(' ', '');
                    //}
                    return value;
                },
                createConfToCRM(NumberOV) {
                    var configuration = null;
                    if (this.selectOvConf != null && this.selectOVIsUi()) {
                        var ov = this.compCtx.ApplicationTableFilters.selectedOV;
                        configuration = {
                            NumberOV: NumberOV,
                            options: [],
                            fullConf: true,
                            price: this.selectOvConf.price,
                            priceOV: this.selectOvConf.priceOV
                        }
                        this.compCtx.OptionConstBlocks.optionType.forEach((optionType) => {
                            var option = this.selectOvConf.options
                                .find(e => e.nameType == optionType.name);
                            var thereIsZip = this.getZipForOV(optionType.name, ov);
                            if (this.selectOvConf.options.some(e => e.nameType == optionType.name)) {
                                if (thereIsZip && !optionType.isSelect) {
                                    option.addOrExclude = false;
                                    configuration.options.push(option);
                                }
                                if (!thereIsZip && optionType.isSelect) {
                                    option.addOrExclude = true;
                                    configuration.options.push(option);
                                }
                            }
                            else {
                                if ((thereIsZip && !optionType.isSelect) ||
                                    (!thereIsZip && optionType.isSelect)) {
                                    configuration.fullConf = false;
                                    configuration.options = [];
                                    configuration.price = null;
                                    configuration.priceOV = null;
                                }
                            }
                        });
                    }
                    return configuration;
                },
                createConfForViewToCRM() {
                    var configuration = null;
                    if (this.selectOvConf != null && this.selectOVIsUi()) {
                        var ov = this.compCtx.ApplicationTableFilters.selectedOV;
                        var ovConf = this.selectOvConf.baseParams;
                        if (ovConf != undefined) {
                            console.log();
                        }
                        configuration = {
                            NumberOV: this.selectOvConf.NumberOV,
                            options: [],
                            fullConf: true,
                            price: this.selectOvConf.price,
                            priceOV: this.selectOvConf.priceOV
                        }
                        this.compCtx.OptionConstBlocks.optionType.forEach((optionType) => {
                            var flag = true;

                            var valueZipView = this.converValueZipZero(this.getZipForOV(optionType.name, ov));
                            var valueZipUI = this.converValueZipZero(this.compCtx.SelectedOptions[optionType.name]);
                            var option = this.selectOvConf.options
                                .find(e => e.nameType == optionType.name);
                            if (optionType.name == "ШТЗ") {
                                option = this.getOptionToConf(optionType.name, valueZipUI);
                            }
                            if (optionType.name == "Тип БКТ") {
                                console.log();
                            }
                            if (this.selectOvConf.options.some(e => e.nameType == optionType.name)) {
                                if (this.isBoolean(valueZipView)) {
                                    if (valueZipView == optionType.isSelect) {
                                        return;
                                    }
                                    if (valueZipView && !optionType.isSelect) {
                                        option.addOrExclude = false;
                                        configuration.options.push(option);
                                        flag = false;
                                    }
                                    if (!valueZipView && optionType.isSelect) {
                                        option.addOrExclude = true;
                                        configuration.options.push(option);
                                        flag = false;
                                    }
                                }
                                else {
                                    if (valueZipUI != valueZipView) {
                                        if (this.checZipInConf(optionType.name, valueZipUI) &&
                                            this.checZipInConf(optionType.name, valueZipView)) {
                                            // если имеет качественное значение и в конфигурации и в ОВ
                                            var optionUI = this.getOptionToConf(optionType.name, valueZipUI);
                                            optionUI.addOrExclude = true;
                                            configuration.options.push(optionUI);
                                            var optionConf = this.getOptionToConf(optionType.name, valueZipView);
                                            optionConf.addOrExclude = false;
                                            configuration.options.push(optionConf);
                                            flag = false;
                                        }
                                        if (this.Conf_BL_Api.isNullOrUndefined(valueZipUI) &&
                                            this.checZipInConf(optionType.name, valueZipView)) {
                                            // если в ЮИ условно пустое значение или "Нет"
                                            var optionConf = this.getOptionToConf(optionType.name, valueZipView);
                                            optionConf.addOrExclude = true;
                                            configuration.options.push(optionConf);
                                            flag = false;
                                        }
                                        if (this.Conf_BL_Api.isNullOrUndefined(valueZipView) &&
                                            this.checZipInConf(optionType.name, valueZipUI)) {
                                            // если в ОВ из заказщика условно пустое значение или "Нет"
                                            var optionConf = this.getOptionToConf(optionType.name, valueZipUI);
                                            optionConf.addOrExclude = true;
                                            configuration.options.push(optionConf);
                                            flag = false;
                                        }
                                    }
                                }
                            }
                            if (flag) {
                                if (this.isBoolean(valueZipView) &&
                                    optionType.isSelect != valueZipView) {
                                    this.notFullConf(configuration);
                                }
                                if (!this.isBoolean(valueZipView) &&
                                    valueZipUI != valueZipView &&
                                    optionType.name != "Тип упаковки") {
                                    this.notFullConf(configuration);
                                }
                                if (!this.isBoolean(valueZipView) && valueZipUI != valueZipView) {
                                    configuration.NumberOV = ov.NumberOV;
                                    configuration.price = null;
                                    configuration.priceOV = null;
                                }
                            }
                        });
                        //if (!this.checOldZip(ov, ovConf)) {
                        //    configuration.NumberOV = ov.NumberOV;
                        //    configuration.price = null;
                        //    configuration.priceOV = null;
                        //}
                    }
                    return configuration;
                },
                createConfToCRM2() {
                    var configuration = null;
                    if (this.selectOvConf != null && this.selectOVIsUi()) {
                        var ov = this.compCtx.ApplicationTableFilters.selectedOV;
                        var ovConf = this.selectOvConf.baseParams;
                        configuration = {
                            NumberOV: this.selectOvConf.NumberOV,
                            options: [],
                            fullConf: true,
                            price: this.selectOvConf.price,
                            priceOV: this.selectOvConf.priceOV
                        }
                        this.compCtx.OptionConstBlocks.optionType.forEach((optionType) => {
                            var flag = true;

                            var valueZipConf = this.converValueZipZero(this.getZipForOV(optionType.name, ovConf));
                            var valueZipView = this.converValueZipZero(this.getZipForOV(optionType.name, ov));
                            var valueZipUI = this.converValueZipZero(this.compCtx.SelectedOptions[optionType.name]);
                            var option = this.selectOvConf.options
                                .find(e => e.nameType == optionType.name);
                            if (optionType.name == "ШТЗ") {
                                option = this.getOptionToConf(optionType.name, valueZipUI);
                            }
                            if (optionType.name == "Принудительная вентиляция" && (valueZipUI == "Нет" || valueZipView == "Нет") && valueZipUI != valueZipView) {
                                this.notFullConf(configuration);
                                return;
                            }
                            if (this.ignorOptionList.includes(optionType.name) && valueZipUI != valueZipView) {
                                this.notFullConf(configuration);
                                return;
                            }
                            
                            if (this.selectOvConf.options.some(e => e.nameType == optionType.name)) {
                                if (this.isBoolean(valueZipView)) {
                                    if (valueZipConf && !optionType.isSelect) {
                                        option.addOrExclude = false;
                                        configuration.options.push(option);
                                        flag = false;
                                    }
                                    if (!valueZipConf && optionType.isSelect) {
                                        option.addOrExclude = true;
                                        configuration.options.push(option);
                                        flag = false;
                                    }
                                }
                                else {
                                    if (valueZipUI != valueZipConf) {
                                        
                                        if (this.checZipInConf(optionType.name, valueZipUI) &&
                                            this.checZipInConf(optionType.name, valueZipConf)) {
                                            // если имеет качественное значение и в конфигурации и в ОВ
                                            var optionUI = this.getOptionToConf(optionType.name, valueZipUI);
                                            optionUI.addOrExclude = true;
                                            configuration.options.push(optionUI);
                                            var optionConf = this.getOptionToConf(optionType.name, valueZipConf);
                                            optionConf.addOrExclude = false;
                                            configuration.options.push(optionConf);
                                            flag = false;
                                        }
                                        if (this.Conf_BL_Api.isNullOrUndefined(valueZipUI) &&
                                            this.checZipInConf(optionType.name, valueZipConf)) {
                                            // если в ЮИ условно пустое значение или "Нет"
                                            var optionConf = this.getOptionToConf(optionType.name, valueZipConf);
                                            optionConf.addOrExclude = true;
                                            configuration.options.push(optionConf);
                                            flag = false;
                                        }
                                        if (this.Conf_BL_Api.isNullOrUndefined(valueZipConf) &&
                                            this.checZipInConf(optionType.name, valueZipUI)) {
                                            // если в ОВ из заказщика условно пустое значение или "Нет"
                                            var optionConf = this.getOptionToConf(optionType.name, valueZipUI);
                                            optionConf.addOrExclude = true;
                                            configuration.options.push(optionConf);
                                            flag = false;
                                        }
                                    }
                                }
                            }
                            if (flag) {
                                if (this.isBoolean(valueZipView) &&
                                    optionType.isSelect != valueZipConf) {
                                    this.notFullConf(configuration);
                                }
                                if (!this.isBoolean(valueZipView) &&
                                    valueZipUI != valueZipConf &&
                                    valueZipUI != valueZipView &&
                                    optionType.name != "Тип упаковки") {
                                    this.notFullConf(configuration);
                                }
                                if (!this.isBoolean(valueZipView) && valueZipUI != valueZipConf) {
                                    configuration.NumberOV = ov.NumberOV;
                                    configuration.price = null;
                                    configuration.priceOV = null;
                                }
                            }
                        });
                        //if (!this.checOldZip(ov, ovConf)) {
                        //    configuration.NumberOV = ov.NumberOV;
                        //    configuration.price = null;
                        //    configuration.priceOV = null;
                        //}
                    }
                    return configuration;
                },
                checOldZip(ov, ovConf) {
                    // временный метод пока свойства снова не станут зипами
                    var listZip = ["Исполнение вводов ВН", "Исполнение вводов НН", "Степень защиты IP"];
                    var flag = true;
                    listZip.forEach((name) => {
                        var valueZipConf = this.getZipForOV(name, ovConf);
                        var valueZipView = this.getZipForOV(name, ov);
                        if (valueZipConf != valueZipView) {
                            flag = false;
                        }
                    });
                    return flag;
                },
                notFullConf(configuration) {
                    configuration.fullConf = false;
                    configuration.options = [];
                    configuration.price = null;
                    configuration.priceOV = null;
                },
                isBoolean(variable) {
                    return variable === true || variable === false;
                },
                checZipInConf(nameType, name) {
                    if (this.selectOVIsUi() && this.selectOvConf != null) {
                        return this.selectOvConf.options.some(e => e.nameType == nameType && e.name == name);
                    }
                    return false;
                },
                getOptionToConf(nameType, name) {
                    return this.selectOvConf.options.find(e => e.nameType == nameType && e.name == name);
                },
                getZipForOV(nameType, ov) {
                    if (this.Conf_BL_Api.isNullOrUndefined(ov)) {
                        return null;
                    }
                    switch (nameType) {
                        case "Катки":
                            return ov.Rinks;
                        case "ОПН":
                            return ov.OPN; // Оставляю как есть, так как это аббревиатура
                        case "Виброгасители":
                            return ov.VibrationIsolators;
                        case "Тип упаковки":
                            return ov.PackageType;
                        case "Предохранитель":
                            return ov.Fuse;
                        case "Комплект выводных шин":
                            return this.checkSetLVoutputBars(ov);
                        case "Степень защиты IP":
                            return ov.IP; // Оставляю как есть, так как это аббревиатура
                        case "Исполнение вводов ВН":
                            return ov.ExecutionHVW;
                        case "Исполнение вводов НН":
                            return ov.ExecutionLVW;
                        case "Тип БКТ":
                            return ov.TypeBKT;
                        case "ШТЗ":
                            return ov.ThermalProtectionCabinet;
                        case "Принудительная вентиляция":
                            return ov.Ventilation;
                        default:
                            console.log("такой опции нет.");
                            console.log(nameType);
                            return 1;
                    }
                },
                checkSetLVoutputBars(OV) {
                    if (OV.NumberOV == null || OV.NumberOV == undefined) {
                        return false;
                    }
                    var lastEl = OV.NumberOV.slice(-1);
                    var classEfect = OV.ClassEffect
                    if (classEfect == "Класс С") {
                        if (lastEl == "3" || 
                            lastEl == "5" ||
                            lastEl == "6" ||
                            lastEl == "7"
                        ) {
                            return true;
                        }
                    }
                    return false;
                },
                //#endregion talk to CRM

                //#region updateAvailableOptions
                async clearFullSelectParams() {
                    this.compCtx.ApplicationTableFilters.numberOvInput = "";
                    this.compCtx.ApplicationTableFilters.numberTSInput = "";
                    this.compCtx.ApplicationTableFilters.numberRequestCRMInput = "";
                    for (var i = 0; i < this.compCtx.Dir_ApplicationTables.length; i++) {
                        var typeParam = this.compCtx.Dir_ApplicationTables[i];
                        this.compCtx.SelectedParams[typeParam.name] = "";
                        this.compCtx.InputParams[typeParam.name] = "";
                    }
                    for (var i = 0; i < this.compCtx.OptionConstBlocks.optionType.length; i++) {
                        var optionType = this.compCtx.OptionConstBlocks.optionType[i];
                        this.compCtx.SelectedOptions[optionType.name] = "";
                        optionType.isSelect = false;
                    }
                    await this.getFiltredList();
                },
                checkSeismicStability(name) {
                    if (name == "Сейсмостойкость") {
                        var option = this.compCtx.OptionConstBlocks.optionType.find(e => e.name == "Виброгасители");
                        option.isVisoble = true;
                        if (this.compCtx.ApplicationTableFilters.SeismicStability == "8 баллов" ||
                            this.compCtx.ApplicationTableFilters.SeismicStability == "9 баллов") {
                            option.isSelect = false;
                            option.isVisoble = false;
                        }
                    }
                },
                isLineTypeParamVisible(typeParam) {
                    var listOptions = this.getAvailableOptionsToTypeParams(typeParam.id);
                    if (!typeParam.isVisoble) {
                        return false;
                    }
                    if (listOptions.length < 1) {
                        return false;
                    }
                    return true;
                },
                clearSelectParams(typeParam) {
                    // очещает выбранные дочерние параметры
                    var list1 = this.compCtx.Dir_ApplicationTables.filter(e => e.position > typeParam.position);
                    list1.forEach((p) => {
                        this.compCtx.SelectedParams[p.name] = "";
                        this.compCtx.InputParams[p.name] = "";
                    });
                },
                async trigerTypeTransformer(name) {
                    if (name == "Префикс") {
                        this.compCtx.ApplicationTableFilters.TypeTransformer =
                            this.compCtx.ApplicationTableFilters.typeTransformer ?? "";
                        var typeParamTrans = this.compCtx.Dir_ApplicationTables.find(e => e.name == "Тип трансформатора");
                        await this.updateAvailableOptions(typeParamTrans);
                    }
                },
                async updateAvailableOptions(typeParam) {
                    try {
                        //this.clearSelectParams(typeParam);

                        // после изменения оставляте только зависимыет элементы
                        var selectedParamId = this.compCtx.SelectedParams[typeParam.name];
                        var param = this.compCtx.Dir_AllParams.find(e => e.id == selectedParamId);
                        if (CTX_BL_CompResult.isNullOrUndefined(selectedParamId)) {
                            // переключение на пустое поле
                            var resultAvailableOptions = this.compCtx.Dir_AllParams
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
                            var dependingType = this.compCtx.Dir_RuleCondition.filter(e => e.parentParam.typeParamFK == param.typeParamFK);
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
                                var resultAvailableOptions = this.compCtx.Dir_AllParams
                                    .filter(e => e.typeParamFK == typeParamId && e.rule != null);
                                // оставляем только те что имеют ссылку на родительский параметр
                                resultAvailableOptions = resultAvailableOptions
                                    .filter(e => e.rule.ruleConditions.find(x => x.parentParamFK == selectedParamId) != null);
                                this.availableOptions = this.availableOptions.concat(resultAvailableOptions);
                            });
                        }
                        await this.trigerTypeTransformer(typeParam.name);
                        await this.checkSeismicStability(typeParam.name);
                        await this.getFiltredList();
                    } catch (e) {
                        console.log("error", e)
                    }
                },
                getAvailableOptionsToTypeParams(typeParamID) {
                    // выдает список варинтов параметра
                    var result = this.availableOptions.filter(e => e.typeParamFK == typeParamID);
                    if (this.availableOptions.length == 0) {
                        result = this.compCtx.Dir_AllParams.filter(e => e.typeParamFK == typeParamID);
                        this.availableOptions = this.compCtx.Dir_AllParams;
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
                },
                inputParamsShow(typeParam) {
                    // Определяет надо ли показывать input поле
                    var selectedParamId = this.compCtx.SelectedParams[typeParam.name];
                    if (!CTX_BL_CompResult.isNullOrUndefined(selectedParamId)) {
                        var param = this.compCtx.Dir_AllParams.find(e => e.id == selectedParamId);
                        if (param.value == "другой" || param.value == "укажите") {
                            return true;
                        }
                    }
                    return false;
                },
                //#endregion updateAvailableOption

                //#region optionsUI
                addColorStatus(condition) {
                    var element = document.getElementById('conf-result-status');
                    if (!this.Conf_BL_Api.isNullOrUndefined(element)) {
                        if (condition === 1) {
                            this.removeBackgroundClasses(element); // Очищаем старые классы
                            element.classList.add('bg-good');
                        } else if (condition === 2) {
                            this.removeBackgroundClasses(element);
                            element.classList.add('bg-secses');
                        } else {
                            this.removeBackgroundClasses(element);
                            element.classList.add('bg-bad');
                        }
                    }
                },
                removeBackgroundClasses(el) {
                    el.classList.forEach(className => {
                        if (className.startsWith('bg-')) {
                            el.classList.remove(className);
                        }
                    });
                },
                isRequiredParameter(isRequiredParameter) {
                    if (isRequiredParameter) {
                        return "*";
                    }
                    return "";
                },
                getStatus() {
                    var flag = false;
                    if (this.selectOVIsUi()) {
                        flag = this.getStatusConf();
                    }
                    if (flag) {
                        this.addColorStatus(2);
                        return "Техника согласована";
                    }
                    this.addColorStatus(3);
                    return "Такой техники ещё нет."
                },
                getStatusConf() {
                    var confView = this.createConfForViewToCRM();
                    var confPrice = this.createConfToCRM2();
                    if (confView == null || confPrice == null) {
                        return false;
                    }
                    var price = this.getToUIFullPrice();
                    if (confPrice.fullConf && price != "-") {
                        return true;
                    }
                    if (confView.fullConf && price == "-") {
                        return true;
                    }
                    return false;
                },
                isMabyOption(nameType) {
                    if (this.selectOVIsUi() && this.selectOvConf != null) {
                        return this.selectOvConf.options.some(e => e.nameType == nameType);
                    }

                    return false;
                },
                isMabyOptionCategory(nameType, name) {
                    var result = "👍";
                    
                    if (!this.selectOVIsUi() || this.selectOvConf == null) {
                        return "";
                    }
                    if (!this.selectOvConf.isReadyToWork) {
                        return "";
                    }
                    var valueZipConf = this.getZipForOV(nameType, this.compCtx.ApplicationTableFilters.selectedOV);
                    if (this.ignorOptionList.includes(nameType)) {
                        if (!this.Conf_BL_Api.isNullOrUndefined(name) && valueZipConf == name) {
                            return result;
                        }
                        return "";
                    }
                    if (nameType == "Принудительная вентиляция" && (valueZipConf == "Нет" || name == "Нет") && valueZipConf != name) {
                        return "";
                    }
                    if (this.selectOvConf.options.some(e => e.nameType == nameType && e.name == name)) {
                        return result;
                    }
                    if (!this.Conf_BL_Api.isNullOrUndefined(name) && valueZipConf == name) {
                        return result;
                    }
                    return "";
                },
                isNotNuulSelectOption(name) {
                    // Исполнение вводов не может быть null
                    if (name == "Исполнение вводов ВН" || name == "Исполнение вводов НН" || name == "Степень защиты IP") {
                        return true
                    }
                    return false;
                },
                getSelectOption(optionNameId, typeName) {
                    if (this.Conf_BL_Api.isNullOrUndefined(optionNameId)) {
                        return null;
                    }
                    var result = this.compCtx.OptionConstBlocks.optionName.find(e => e.id == optionNameId);
                    result = result.name;
                    return result;
                },
                async updateBoolZip(optionType) {
                    if (optionType.isSelect) {
                        if (optionType.optionNames.length == 1) {
                            var optionName = optionType.optionNames[0];
                            this.compCtx.SelectedOptions[optionType.name] = optionName.name;
                        }
                        if ((optionType.name == "ШТЗ") &&
                            this.compCtx.SelectedOptions["Тип БКТ"] != "") {
                            var optionName = optionType.optionNames.find(e => e.name.includes(this.compCtx.SelectedOptions["Тип БКТ"]));
                            this.compCtx.SelectedOptions["ШТЗ"] = "";
                            if (optionName != null) {
                                this.compCtx.SelectedOptions["ШТЗ"] = optionName.name;
                            }
                        }
                    }
                    await this.sortedListOV();
                },
                async sortedListOV() {
                    await this.getFiltredList()
                    this.compCtx.ApplicationTableFilters.updateThermalProtectionCabinet(this.compCtx.ApplicationTableFilters.TypeBKT);
                    var options = {
                        //bool ZIP
                        ThermalProtectionCabinet: this.compCtx.ApplicationTableFilters.ThermalProtectionCabinet,
                        Fuse: this.compCtx.ApplicationTableFilters.Fuse,
                        OPN: this.compCtx.ApplicationTableFilters.OPN,
                        Rinks: this.compCtx.ApplicationTableFilters.Rinks,
                        VibrationIsolators: this.compCtx.ApplicationTableFilters.VibrationIsolators,
                        SetLVoutputBars: this.compCtx.ApplicationTableFilters.SetLVoutputBars ?? false,
                        //ZIP
                        ExecutionLVW: this.compCtx.ApplicationTableFilters.ExecutionLVW,
                        ExecutionHVW: this.compCtx.ApplicationTableFilters.ExecutionHVW,
                        TypeBKT: this.compCtx.ApplicationTableFilters.TypeBKT,
                        IP: this.compCtx.ApplicationTableFilters.IP,
                        Ventilation: this.compCtx.ApplicationTableFilters.Ventilation,
                    }
                    this.updeteUiForTrigerIP00();
                    await this.getPriceToConf();
                    this.sortByCriteriaMatch(this.compCtx.Dir_CT_View, options);
                },
                updeteUiForTrigerIP00() {
                    // если IP == "00" то значит нет кожуха и цвета тоже
                    var IP = this.compCtx.ApplicationTableFilters.IP;
                    console.log("IP", IP)
                    var ral = this.compCtx.Dir_ApplicationTables.find(e => e.name == "Цвет кожуха (RAL)");
                    if (IP == "00") {
                        this.compCtx.ApplicationTableFilters.RAL = "";
                        ral.isRequiredParameter = false;
                        ral.isVisoble = false;
                    }
                    else {
                        ral.isRequiredParameter = true;
                        ral.isVisoble = true;
                    }
                },
                sortByCriteriaMatch(objects, criteria) {
                    return objects.sort((a, b) => {
                        var aMatches = this.countCriteriaMatches(a, criteria);
                        var bMatches = this.countCriteriaMatches(b, criteria);
                        return bMatches - aMatches; // Сортируем по убыванию количества совпадений
                    });
                },
                countCriteriaMatches(object, criteria) {
                    let matchCount = 0;
                    for (var key in criteria) {
                        if (this.Conf_BL_Api.isNullOrUndefined(criteria[key]) || criteria[key] == false) {
                            continue;
                        }
                        if (criteria.hasOwnProperty(key) && object.hasOwnProperty(key)) {
                            if (object[key] === criteria[key]) {
                                matchCount++;
                            }
                        }
                    }
                    return matchCount;
                },
                //#endregion optionsUI

                //#region selectOV
                isCanSelectedOV(OV) {
                    return true
                    if (OV.Price != null && OV.Price != 0) {
                        return true;
                    }
                    if (OV.IpsId == null) {
                        return false;
                    }
                    return true;
                },
                async toggleRowSelection(OV) {
                    if (!this.isCanSelectedOV(OV)) {
                        ToastrMsgService.trigger_warn('Трансформатор будет расчитан в течении 3-5 дней');
                        
                    }
                    else if (this.isRowSelected(OV)) {
                        this.compCtx.ApplicationTableFilters.selectedOV = null;
                        this.selectOvConf = null;
                    }
                    else {
                        OV["PackageType"] = "Стретч-пленка (транспортная высота трансформатора до 2,7 м)";
                        if (this.seltedConfIsNotCategoty(OV) || !this.Conf_BL_Api.isNullOrUndefined(OV.RequestNumber)) {
                            this.compCtx.ApplicationTableFilters.selectedOV = OV;
                            var confBaseParam = this.Conf_BL_Api.createConfBaseParam(OV);
                            if (!this.Conf_BL_Api.isNullOrUndefined(OV.RequestNumber)) {
                                confBaseParam.Power = "-";
                            }
                            this.selectOvConf = await this.HttpClientConf.OptionsConstructor
                                .getConfByCategory(confBaseParam);
                            console.log(this.selectOvConf);
                        }
                        this.compCtx.ApplicationTableFilters.selectedOV = OV;
                        this.selectOvConf["baseParams"] = await this.HttpClientConf.getAnyOV(this.selectOvConf.NumberOV);
                        if (!this.Conf_BL_Api.isNullOrUndefined(OV.RequestNumber)) {
                            this.selectOvConf["baseParams"] = OV;
                        }
                        this.selectOvConf["baseParams"]["PackageType"] = "Стретч-пленка (транспортная высота трансформатора до 2,7 м)";
                        this.applyBaseParamsOfView(this.compCtx, this.compCtx.ApplicationTableFilters.selectedOV);
                        this.firstSelectOvapplyZipUI(OV);
                        await this.getPriceToConf();
                        var optionType = this.compCtx.Dir_ApplicationTables.find(e => e.name == "Тип трансформатора");
                        await this.updateAvailableOptions(optionType);
                    }
                },
                seltedConfIsNotCategoty(OV) {
                    if (this.selectOVIsUi()) {
                        var confBaseParamNew = this.Conf_BL_Api.createConfBaseParam(OV);
                        var confBaseParamOld = this.Conf_BL_Api.createConfBaseParam(
                            this.compCtx.ApplicationTableFilters.selectedOV);
                        for (var nameEl in confBaseParamNew) {
                            if (nameEl == "productName") {
                                continue;
                            }
                            if (confBaseParamNew[nameEl] != confBaseParamOld[nameEl]) {
                                return true;
                            }
                        }
                        return false;
                    }
                    return true;
                },
                firstSelectOvapplyZipUI(ov) {
                    // выставляет значения зипов
                    this.compCtx.OptionConstBlocks.optionType.forEach((optionType) => {
                        var value = this.getZipForOV(optionType.name, ov);
                        if (this.isBoolean(value)) {
                            optionType.isSelect = value;
                            var listName = this.compCtx.OptionConstBlocks.optionName.filter(e => e.optionType.name == optionType.name);
                            this.compCtx.SelectedOptions[optionType.name] = listName[0].name;
                        }
                        else {
                            if (this.Conf_BL_Api.isNullOrUndefined(this.compCtx.SelectedOptions[optionType.name])) {
                                this.compCtx.SelectedOptions[optionType.name] = this.getZipForOV(optionType.name, ov);
                            }
                        }
                    });
                    this.compCtx.ApplicationTableFilters.TypeBKT = ov.TypeBKT;
                },
                applyZipUI(ov) {
                    // выставляет значения зипов
                    this.compCtx.OptionConstBlocks.optionType.forEach((optionType) => {
                        var value = this.getZipForOV(optionType.name, ov);
                        if (this.isBoolean(value)) {
                            optionType.isSelect = value;
                        }
                        else {
                            this.compCtx.SelectedOptions[optionType.name] = this.getZipForOV(optionType.name, ov);
                        }
                    });
                },
                isRowSelected(trans) {
                    if (this.compCtx.ApplicationTableFilters.selectedOV != null) {
                        return this.compCtx.ApplicationTableFilters.selectedOV.NumberOV == trans.NumberOV
                            && this.compCtx.ApplicationTableFilters.selectedOV.RequestNumber == trans.RequestNumber;
                    }
                    return false;
                },
                applyBaseParamsOfView(compCtx, data) {
                    // пименяем параметры в контекст
                    compCtx.ApplicationTableFilters.Prefix = data.Prefix;
                    compCtx.ApplicationTableFilters.TypeTransformer = data.GroupTrans;
                    compCtx.ApplicationTableFilters.VoltageCO = data.VoltagePrimary;
                    compCtx.ApplicationTableFilters.VoltageBO = data.VoltageSecondary;
                    compCtx.ApplicationTableFilters.ClassEffect = data.ClassEffect;
                    compCtx.ApplicationTableFilters.Power = data.Power;
                    compCtx.ApplicationTableFilters.VoltagePrimary = data.VoltagePrimary;
                    compCtx.ApplicationTableFilters.VoltageSecondary = data.VoltageSecondary;
                    compCtx.ApplicationTableFilters.UK = data.UK;
                    compCtx.ApplicationTableFilters.ClimaticPerformance = data.ClimaticPerformance;
                    compCtx.ApplicationTableFilters.WindingsMaterialFull = data.WindingsMaterialFull;
                    compCtx.ApplicationTableFilters.ConnectionGroup = data.ConnectionGroup;
                    compCtx.ApplicationTableFilters.TypeReg = data.TypeReg;
                    compCtx.ApplicationTableFilters.RegulationFull = data.RegulationFull;
                    compCtx.ApplicationTableFilters.IP = data.IP;
                    compCtx.ApplicationTableFilters.ExecutionHVW = data.ExecutionHVW;
                    compCtx.ApplicationTableFilters.ExecutionLVW = data.ExecutionLVW;
                    compCtx.ApplicationTableFilters.TypeBKT = data.TypeBKT;
                    compCtx.ApplicationTableFilters.ThermalProtectionCabinet = data.ThermalProtectionCabinet;
                    compCtx.ApplicationTableFilters.SeismicStability = data.SeismicStability;
                    compCtx.ApplicationTableFilters.PackageType = data.PackageType;
                    compCtx.ApplicationTableFilters.Ventilation = data.Ventilation;
                    compCtx.ApplicationTableFilters.TemperatureClasscode = data.TemperatureClasscode;
                    compCtx.ApplicationTableFilters.Frequency = data.Frequency;
                    compCtx.ApplicationTableFilters.OverloadClass = data.OverloadClass;
                    compCtx.ApplicationTableFilters.PhasesQuantity = data.PhasesQuantity;
                    compCtx.ApplicationTableFilters.RAL = data.RAL;
                    compCtx.ApplicationTableFilters.CorrosionProtection = data.CorrosionProtection;
                    compCtx.ApplicationTableFilters.RequestNumber = data.RequestNumber;
                    compCtx.ApplicationTableFilters.PlacementCategorycode = data.PlacementCategorycode;
                },
                //#endregion selectOV

                //#region price
                calcPriceSHTZ() {
                    var bkt = this.selectOvConf.options.filter(e => e.nameType == "Тип БКТ");
                    var shtz = this.selectOvConf.options.filter(e => e.nameType == "ШТЗ");
                    bkt.forEach((option) => {
                        var el = shtz.find(e => e.name.includes(option.name))
                        if (el != null) {
                            el.price -= option.price;
                        }
                    });
                },
                async getPriceToConf() {
                    try {
                        if (this.selectOvConf != null) {
                            var priceOV = await this.HttpClientConf.IntegrationResponse
                                .getPriceAny(this.selectOvConf.NumberOV);
                            if (this.Conf_BL_Api.isNullOrUndefined(priceOV) || priceOV == 0) {
                                priceOV = await this.getPriceForOldLogic() ?? 0;
                            }
                            this.selectOvConf.priceOV = priceOV;
                            console.log("priceOv", priceOV);
                            for (var i = 0; i < this.selectOvConf.options.length; i++) {
                                var priceOption = await this.HttpClientConf.IntegrationResponse
                                    .getPriceAny(this.selectOvConf.options[i].numberZip);
                                this.selectOvConf.options[i].price = priceOption;
                                console.log(this.selectOvConf.options[i].nameType,
                                    this.selectOvConf.options[i].price);
                            }
                            this.calcPriceSHTZ();
                        }
                    } catch (e) {
                        console.log("Error", e)
                    }
                },
                isPricePeriodEnd(date, price)
                {
                    if (price == null) {
                        return false;
                    }
                    const inputDate = new Date(date);
                    const today = new Date();
                    inputDate.setHours(0, 0, 0, 0);
                    today.setHours(0, 0, 0, 0);

                    if (inputDate < today) {
                        return true;
                    }
                    return false;
                },
                calcFullPrice(conf) {
                    var resultPrice = 0;
                    if (this.compCtx.ApplicationTableFilters.selectedOV != null &&
                        this.compCtx.ApplicationTableFilters.selectedOV.Price) {
                        if (this.isPricePeriodEnd(
                            this.compCtx.ApplicationTableFilters.selectedOV.PriceValidPeriod,
                            this.compCtx.ApplicationTableFilters.selectedOV.Price))
                        {
                            return null;
                        }
                        return this.compCtx.ApplicationTableFilters.selectedOV.Price;
                    }
                    if (conf != null) {
                        if (!conf.fullConf) {
                            return null;
                        }
                        if (this.Conf_BL_Api.isNullOrUndefined(conf.priceOV) || conf.priceOV == 0) {
                            return null;
                        }
                        resultPrice += conf.priceOV;
                        for (var i = 0; i < conf.options.length; i++) {
                            var option = conf.options[i];
                            if (option.price == 0) {
                                return null;
                            }
                            if (option.addOrExclude) {
                                resultPrice += option.price;
                            }
                            else {
                                resultPrice -= option.price;
                            }
                        }
                        conf.price = resultPrice;
                    }
                    return resultPrice;
                },
                getToUIFullPrice() {
                    var conf = this.createConfToCRM2();
                    var price = this.calcFullPrice(conf);

                    return this.convertPriceToUi(price);
                },
                convertPriceToUi(price) {
                    if (this.Conf_BL_Api.isNullOrUndefined(price) || price == 0) {
                        return "-"
                    }
                    this.addColorStatus(1);
                    return price;
                },
                priceValidityPeriodToUI() {
                    var result = ""
                    if (this.compCtx.ApplicationTableFilters.selectedOV != null &&
                        this.compCtx.ApplicationTableFilters.selectedOV.Price) {
                        var dateUI = this.Conf_BL_Api.input
                            .convertDateString(this.compCtx.ApplicationTableFilters.selectedOV.PriceValidityPeriod)
                        result += `Срок действия цены:${dateUI}`;

                    }
                    return ""
                },
                getPriceOption(nameType, name, isBool) {
                    var result = "цена: ";
                    if (!this.selectOVIsUi() || this.selectOvConf == null) {
                        return "";
                    }
                    if (!this.selectOvConf.isReadyToWork) {
                        return "";
                    }
                    var valueZipConf = this.getZipForOV(nameType, this.compCtx.ApplicationTableFilters.selectedOV);
                    if (nameType == "Принудительная вентиляция" && (valueZipConf == "Нет" || name == "Нет") && valueZipConf != name) {
                        return "";
                    }
                    if (this.ignorOptionList.includes(nameType) && valueZipConf != name) {
                        return "";
                    }
                    if (isBool && this.selectOvConf.options.some(e => e.nameType == nameType)) {
                        var options = this.selectOvConf.options.filter(e => e.nameType == nameType);
                        var optionPrice = options[0].price;
                        if (options.length > 1) {
                            name = this.compCtx.SelectedOptions[nameType];
                            var option = options.find(e => e.name == name);
                            optionPrice = option != null ? option.price : 0;
                        }
                        return result + `${this.convertPriceToUi(optionPrice)}`;
                    }
                    if (this.selectOvConf.options.some(e => e.nameType == nameType && e.name == name)) {
                        var option = this.selectOvConf.options.find(e => e.nameType == nameType && e.name == name);
                        return result + `${this.convertPriceToUi(option.price)}`;
                    }
                    return "";
                },
                calcPriceIP00() {
                    var resultPrice = 0;
                    if (this.selectOvConf != null && this.selectOvConf.priceOV != 0) {
                        var excludeOptions = this.selectOvConf.options.filter(e => e.addOrExclude == false);
                        var isNullPrice = false;
                        resultPrice += this.selectOvConf.priceOV;
                        if (excludeOptions != null) {
                            excludeOptions.forEach((option) => {
                                if (option.price == 0) {
                                    isNullPrice = true;
                                }
                                resultPrice -= option.price;
                            });
                            if (isNullPrice) {
                                resultPrice = 0
                            }
                        }
                    }
                    return resultPrice;
                },
                async getPriceForOldLogic() {
                    if (this.Conf_BL_Api.isNullOrUndefined(this.compCtx.ApplicationTableFilters.selectedOV)) {
                        return 0;
                    }
                    try {
                        var price = await this.HttpClientConf.IntegrationResponse
                            .getPriceByDesignation(
                                this.compCtx.ApplicationTableFilters.selectedOV.NumberOV,
                                this.compCtx.ApplicationTableFilters.PackageTypeId);
                        return price;
                    } catch (e) {
                        var selectedOV = this.compCtx.ApplicationTableFilters.selectedOV;
                        var queryData = '';
                        var query_data = this.Conf_BL_Api.price
                            .createOldDTO(this.compCtx.ApplicationTableFilters.selectedOV,
                                this.compCtx.ApplicationTableFilters.PackageTypeId);
                        //query_data.package = 100000006;
                        // разобрался вот до сюда
                        if (Number(selectedOV.Power) <= 100 &&
                            this.compCtx.ApplicationTableFilters.WindingsMaterialHVW === 'Cu' &&
                            this.compCtx.ApplicationTableFilters.WindingsMaterialLVW == 'Al') {
                            query_data.windingsMaterial = this.compCtx.ApplicationTableFilters.WindingsMaterialLVW;
                        } else {
                            query_data.windingsMaterial = this.compCtx.ApplicationTableFilters.WindingsMaterialHVW;
                        }

                        for (var prop in query_data) {
                            if (query_data[prop] != '' && query_data[prop] != undefined) {
                                var prop_value = query_data[prop];

                                queryData += `${prop}=${prop_value}&`;
                            }
                        }
                        var price = 0;
                        price = await this.HttpClientConf.IntegrationResponse.getPriceBySpecification(queryData);
                        return price;
                    }
                },
                //#endregion price

                async getFiltredList() {
                    try {
                        var filter = this.Conf_BL_Api.creatFitersObj(this.compCtx);
                        //console.log(filter);
                        var resultList = await this.HttpClientConf.gatFiltredList(filter);
                        this.compCtx.Dir_CT_View = resultList;
                        if (!this.selectOVIsUi()) {
                            this.compCtx.ApplicationTableFilters.selectedOV = null;
                        }
                        return resultList;
                    } catch (e) {
                        console.log(e);
                        console.log(resultList);
                    }
                }
            },
            computed: {
                
            },
            created() {
                window.addEventListener('message', async (event) => {
                    // Проверка, откуда пришли данные (опционально)
                    await this.innitEnvironment();
                    this.Conf_BL_Api.input.apllyDefaultParams(this.compCtx);
                    const receivedObject = JSON.parse(event.data);
                    console.log('Получен объект СРМ:', receivedObject);
                    if (receivedObject.sourceSystem == "crm" && receivedObject.sourceHub == "stconf") {
                        console.log('Получен объект СРМ:', receivedObject);
                    }
                    if (receivedObject.message == "edit") {
                        await this.editProduct(receivedObject.data);
                    }
                    // Обработайте полученный объект
                });
            },
            async mounted() {
                this.availableOptions = this.compCtx.Dir_AllParams;
                this.journalFilters = this.compCtx.Dir_CT_View;
                this.postLoadDone();
                var view = await getAllDirectories(`${window.apiResourcesConf.IntegrationZK}/ct-view-all`);
            },
        });

        //if (this.htmlTemplate == null) {
        //    htmlClient.getPageHtml(this.pageCode).then(html => {
        //        this.htmlTemplate = html;
        //        //console.log(html);
        //    });
        //}
    }
}