//import { reactive } from 'vue';
import { IdentityService } from '../main-app/identity/identity.js';
import { Conf_BL_Api } from '../configurator/bl-extensions/conf-bl-api.js';
import { HttpClientConf } from '../configurator/conf.ctx.http.js';
import { CTX_BL_CompResult } from '../pro-trans-core/v5/bl-extensions/comp-result-api.js';

export class OptionsConstructorCompPageApp extends PageViewModelInstanceAbstract {
    constructor(htmlClient) {
        super({
            pageCode: 'options-constructor',
            pageName: 'Создание конфигураций',
            pageDescription: '',
            htmlTemplate: null,
        }, {
            data() {
                return {
                    compCtx: Vue.reactive(ConfiguratorCompCtx),
                    createOptions: {
                        select: {
                            optionType: null,
                            optionName: null,
                            optionZip: null,
                            addOrEx: null,
                            materialDesign: null,
                        },
                        create: {
                            optionType: null,
                            optionName: null,
                            optionZip: null,
                            nameProduct: null,
                            addOrEx: null,
                            materialQuantity: 1,
                            materialAddOrExclude: null,
                            materialDesign: null,
                            materialDesignList: null,
                            isVirtualZip: false,
                        },
                    },
                    zipList: [],
                    zipFilters: {
                        type: "",
                        name: "",
                        designation: "",
                    },
                    availableOptions: [],
                    applicationTableFilters: {},
                    journalFilters: [],
                    createRule: {
                        select: {
                            isInputParam: false,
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
                    selectedConfigurations: [],
                    pageHeader: 'начните работу с выбора страницы в главном меню ProTrans',
                    isCalcInnit: false,
                    lablePrice: "",
                    userData: null
                }
            },
            methods: {
                getSelectParam(id) {
                    var result = null;
                    if (id != null || id != undefined) {
                        result = this.compCtx.Dir_Params.find(e => e.id == id);
                        result = result.value;
                    }
                    return result;
                },
                visobelToAdmin() {
                    if (IdentityService.currentUser?.userRoles?.includes("Администратор")) {
                        return true;
                    }
                    return false;
                },

                //#region addConfigurations

                async addToSelectedConfigurations(ov) {
                    var flag = ov.ThereIsConfiguration
                    if (!this.selectedConfigurations.some(e => e.NumberOV == ov.NumberOV)) {
                        var conf = await HttpClientConf.OptionsConstructor.getConfByProductName(ov.NumberOV);
                        this.selectedConfigurations.push(conf);
                    }
                    if (!flag) {
                        this.removeToSelectedConfigurations(ov)
                    }
                },
                removeToSelectedConfigurations(ov) {
                    this.selectedConfigurations = this.selectedConfigurations.filter(product => product.NumberOV !== ov.NumberOV);
                    this.compCtx.Dir_CT_View.forEach((el) => {
                        if (el.NumberOV == ov.NumberOV) {
                            el.thereIsConfiguration = false;
                        }
                    });
                },
                async createSelectedConfigurations() {
                    var selectList = this.compCtx.Dir_CT_View.filter(e => e.thereIsConfiguration);
                    for (var i = 0; i < selectList.length; i++) {
                        var ov = selectList[i];
                        await this.addToSelectedConfigurations(ov);
                    }
                },
                getShortInfo(conf) {
                    var result = ""
                    conf.options.forEach((option) => {
                        var addOrExclude = option.addOrExclude ? "+" : "-";
                        var nameType = option.nameType;
                        result += `${nameType}(${addOrExclude})`
                    });
                    if (result == "") {
                        result = "Конфигураций ещё нет"
                    }
                    return result;
                },
                async addConfigurationToBD() {
                    try {
                        for (var i = 0; i < this.selectedConfigurations.length; i++) {
                            var selectConf = this.selectedConfigurations[i];
                            var ov = await HttpClientConf.getAnyOV(selectConf.NumberOV);
                            var confBaseParam = Conf_BL_Api.createConfBaseParam(ov);
                            var response = await HttpClientConf.OptionsConstructor.addConfigurationShort(
                                confBaseParam,
                                this.createOptions.select.optionZip,
                                this.createOptions.create.addOrEx);
                            this.selectedConfigurations[i].options.push(response.newOption);
                            this.pushOrUpdateConf(response.element);
                            //await Conf_BL_Api.price.calcPost(selectConf.NumberOV, "OV");
                            ToastrMsgService.trigger_Success(`Добавлена конфигурация для ${ov.NumberOV}`, response.massege.massege);
                        }
                    } catch (e) { ToastrMsgService.trigger_Err('Ошибка!', e.message); }
                },
                pushOrUpdateConf(conf) {
                    if (this.compCtx.Configurations.some(e => e.productName == conf.productName)) {
                        var index = this.compCtx.Configurations.findIndex(e => e.productName == conf.productName);
                        this.compCtx.Configurations[index].possibleConfigurations.push(conf.possibleConfigurations[0]);
                    }
                    else {
                        this.compCtx.Configurations.push(conf);
                    }
                },
                async deleteConfiguration(option, ov) {
                    try {
                        var id = option.id;
                        var response = await HttpClientConf.OptionsConstructor.deleteConfiguration(id);
                        this.compCtx.OptionConstBlocks.possibleConfiguration =
                            this.compCtx.OptionConstBlocks.possibleConfiguration.filter(e => e.id != id);
                        this.compCtx.Configurations.forEach((conf) => {
                            conf.possibleConfigurations = conf.possibleConfigurations.filter(e => e.id != id)
                        });
                        this.selectedConfigurations.forEach((e) => {
                            e.options = e.options.filter(e => e.id != id)
                        });
                        ToastrMsgService.trigger_Success(`Удалены ${option.nameType} из ${ov.NumberOV}`, response.massege);
                    } catch (e) { ToastrMsgService.trigger_Err('Ошибка!', e.message); }
                },
                thereIsConfiguration(ov) {
                    var result = this.compCtx.Configurations
                        .some(e => e.productName == ov && e.possibleConfigurations.length > 0);

                    return result ? "да" : "нет";
                },
                //#endregion addConfigurations

                //#region createOptions
                getVirtualZips() {
                    var result = this.compCtx.OptionConstBlocks.optionZip.filter(e => e.isVirtualZip == true);
                    return result ?? [];
                },
                getListMabeOptionZipToName(zips) {
                    return zips
                        .filter(e => e.optionNameFk == this.createOptions.select.optionName);
                },
                getListMabeOptionZip() {
                    return this.compCtx.OptionConstBlocks.optionZip
                        .filter(e => e.optionName.optionTypeFk == this.createOptions.select.optionType);
                },
                getListMabeOptionName() {
                    return this.compCtx.OptionConstBlocks.optionName
                        .filter(e => e.optionTypeFk == this.createOptions.select.optionType);
                },
                getShortListOptionType(type) {
                    var result = `Тип ${type.name}:[`;
                    var listName = this.compCtx.OptionConstBlocks.optionName.filter(e => e.optionTypeFk == type.id);
                    listName.forEach((el) => {
                        result += ` ${el.name},`
                    });
                    result += "]; "
                    return result;
                },
                createDesignationZip(shortNameType, shortNameName, classTrans = "A") {
                    var randomThreeDigit = this.createOptions.create.optionZip;
                    if (Conf_BL_Api.isNullOrUndefined(this.createOptions.create.optionZip)) {
                        randomThreeDigit = Math.floor(Math.random() * 900) + 100;
                    }
                    var result = `CFG.${classTrans}.${shortNameType}-${shortNameName}.${randomThreeDigit}`;
                    return result;
                },
                async addOptionType() {
                    try {
                        var response = await HttpClientConf.OptionsConstructor.addOptionType(
                            this.createOptions.create.optionType);
                        this.compCtx.OptionConstBlocks.optionType.push(response.element);
                        ToastrMsgService.trigger_Success('Создан тип опции', response.massege);
                    } catch (e) {
                        ToastrMsgService.trigger_Err('Ошибка!', e.message);
                    }
                },
                async addOptionName() {
                    try {
                        var response = await HttpClientConf.OptionsConstructor.addOptionName(
                            this.createOptions.create.optionName,
                            this.createOptions.select.optionType);
                        this.compCtx.OptionConstBlocks.optionName.push(response.element);
                        ToastrMsgService.trigger_Success('Создано наминование опции', response.massege);
                    } catch (e) {
                        ToastrMsgService.trigger_Err('Ошибка!', e.message);
                    }
                },
                async addOptionZip() {
                    try {
                        var typeZip = this.compCtx.OptionConstBlocks.optionType
                            .find(e => e.id == this.createOptions.select.optionType);
                        var nameZip = this.compCtx.OptionConstBlocks.optionName
                            .find(e => e.id == this.createOptions.select.optionName);
                        var zip = {
                            name: `${typeZip.name}-${nameZip.name}`,
                            designation: this.createDesignationZip(typeZip.shortName, nameZip.shortName, this.lablePrice),
                            isVirtualZip: this.createOptions.create.isVirtualZip,
                            zipColections: [],
                        };
                        if (!this.createOptions.create.isVirtualZip) {
                            var zipsToXML = await HttpClientConf.IntegrationResponse.checkZip(this.createOptions.create.optionZip);
                            zip = zipsToXML.find(e => e.designation == this.createOptions.create.optionZip);
                        }
                        if (zip != null) {
                            zip.ArtId = zip.arT_ID;
                            var response = await HttpClientConf.OptionsConstructor.addOptionZip(
                                zip,
                                this.createOptions.select.optionName);
                            response.element.zipColections = response.element.zipColections ?? [];
                            this.compCtx.OptionConstBlocks.optionZip.push(response.element);
                            this.zipList.push(response.element);
                            if (!this.createOptions.create.isVirtualZip) {
                                //await Conf_BL_Api.price.calcPost(response.element.designation, response.element.name);
                            }
                            ToastrMsgService.trigger_Success('Создан ЗИП', response.massege);
                        }
                        else {
                            ToastrMsgService.trigger_Err('Ошибка!', `Объекта ${this.createOptions.create.optionZip} нет в хранилище`);
                        }
                    } catch (e) { ToastrMsgService.trigger_Err('Ошибка!', e.message); }
                },
                async addMaterial() {
                    try {
                        var matToXML = await HttpClientConf.IntegrationResponse.checkZip(this.createOptions.create.materialDesign);
                        var material = matToXML.find(e => e.designation == this.createOptions.create.materialDesign);
                        if (material != null) {
                            var response = await HttpClientConf.OptionsConstructor.addMaterial(
                                material);
                            this.compCtx.OptionConstBlocks.zipMaterial.push(response.element);
                            //await Conf_BL_Api.price.calcPost(response.element.designation, response.element.name);
                            ToastrMsgService.trigger_Success('Материал инициализирован', response.massege);
                            return response.element;
                        }
                        else {
                            ToastrMsgService.trigger_Err('Ошибка!', `Объекта ${this.createOptions.create.materialDesign} нет в хранилище`);
                        }
                    } catch (e) { ToastrMsgService.trigger_Err('Ошибка!', e.message); }
                },
                async addMaterialToColection() {
                    try {
                        var colection = {
                            Quantity: this.createOptions.create.materialQuantity,
                            AddOrExclude: this.createOptions.create.materialAddOrExclude,
                        }
                        var response = await HttpClientConf.OptionsConstructor.addMaterialToColection(
                            colection,
                            this.createOptions.select.materialDesign,
                            this.createOptions.select.optionZip);
                        var zip = this.compCtx.OptionConstBlocks.optionZip
                            .find(e => e.id == this.createOptions.select.optionZip);
                        zip.zipColections.push(response.element);
                        ToastrMsgService.trigger_Success(`В зип добавлен материал`, response.massege);
                    } catch (e) {
                        ToastrMsgService.trigger_Err('Ошибка!', e.message);
                    }
                },
                async addListMaterialToColection() {
                    let str = this.createOptions.create.materialDesignList;
                    let noSpaces = str.split(' ').join('');
                    var listMat = noSpaces.split('+');
                    for (var i = 0; i < listMat.length; i++) {
                        var mat = this.compCtx.OptionConstBlocks.zipMaterial.find(e => e.designation == listMat[i]);
                        if (Conf_BL_Api.isNullOrUndefined(mat)) {
                            this.createOptions.create.materialDesign = listMat[i];
                            mat = await this.addMaterial();
                        }
                        this.createOptions.select.materialDesign = mat.id;
                        await this.addMaterialToColection();
                    }
                    this.createOptions.create.materialDesignList = "";
                },
                async deletOptionZip(id) {
                    try {
                        var response = await HttpClientConf.OptionsConstructor.deleteOptionZip(id);
                        this.compCtx.OptionConstBlocks.optionZip =
                            this.compCtx.OptionConstBlocks.optionZip.filter(e => e.id != id);
                        this.zipList = this.zipList.filter(e => e.id != id);
                        this.compCtx.Configurations.forEach((conf) => {
                            conf.possibleConfigurations = conf.possibleConfigurations.filter(e => e.optionZip.id != id)
                        });
                        ToastrMsgService.trigger_Success('ЗИП удален', response.massege);
                    } catch (e) { ToastrMsgService.trigger_Err('Ошибка!', e.message); }
                },
                async testCreateFullVirtualZIP() {
                    const numbers = [
                        "100-4",
                        "160-4",
                        "250-4",
                        "400-4",
                        "630-6",
                        "1000-6",
                        "1000-8",
                        "1250-6",
                        "1600-6",
                        "2000-6",
                        "2500-6",
                        "3200-6"
                    ]
                    for (var i = 0; i < numbers.length; i++) {
                        this.createOptions.create.optionZip = `${numbers[i]}`;
                        await this.addOptionZip();
                    }
                },
                //#endregion createOptions

                //#region createRule
                getListMabeParent() {
                    if (this.createRule.select.typeParam == null) {
                        return [];
                    }
                    var typeParam = this.compCtx.Dir_ApplicationTables
                        .find(e => e.id == this.createRule.select.typeParam);
                    var typeParamsParent = this.compCtx.Dir_ApplicationTables
                        .filter(e => (e.position <= typeParam.position) &&
                            (e.id != this.createRule.select.typeParam));
                    if (typeParam.name == "Префикс") {
                        typeParamsParent = this.compCtx.Dir_ApplicationTables.filter(e => e.name == "Тип трансформатора")
                    }
                    var result = [];
                    typeParamsParent.forEach((typeParam) => {
                        var list1 = this.compCtx.Dir_Params
                            .filter(e => e.typeParamFK == typeParam.id);
                        if (list1.length > 0) {
                            result = result.concat(list1);
                        }
                    });
                    return result;
                },
                getListMabeSelect() {
                    var result = this.compCtx.Dir_Params.filter(e => e.typeParamFK == this.createRule.select.typeParam);
                    return result;
                },
                async addTypeParam() {
                    try {
                        var response = await HttpClientConf.addTypeParam(
                            this.createRule.select.typeValue,
                            this.createRule.create.typeParam,
                            this.createRule.select.isInputParam);
                        ToastrMsgService.trigger_Success('Тип создан!', response);
                    } catch (e) { ToastrMsgService.trigger_Err('Ошибка!', e.message); }
                },
                async addParam() {
                    try {
                        var response = await HttpClientConf.addParam(this.createRule.select.typeParam, this.createRule.create.param);
                        ToastrMsgService.trigger_Success('Пораметр добавлен', response);
                    } catch (e) { ToastrMsgService.trigger_Err('Ошибка!', e.message); }
                },
                async addParamsAndRule() {
                    try {
                        var response = await HttpClientConf.addParamsAndRule(
                            this.createRule.select.typeParam,
                            this.createRule.select.parentParam,
                            this.createRule.create.param);
                        ToastrMsgService.trigger_Success('Пораметр добавлен с правилом', response);
                    } catch (e) { ToastrMsgService.trigger_Err('Ошибка!', e.message); }
                },
                async addRuleAndConditonToParam() {
                    try {
                        var response = await HttpClientConf.addRuleAndConditonToParam(
                            this.createRule.select.param, this.createRule.select.parentParam);
                        ToastrMsgService.trigger_Success('Добавлено правило параметру', response);
                    } catch (e) { ToastrMsgService.trigger_Err('Ошибка!', e.message); }
                },
                //#endregion createRule

                //#region updateAvailableOptions
                isLineTypeParamVisible(typeParam) {
                    if (Conf_BL_Api.isNullOrUndefined(typeParam)) {
                        return false;
                    }
                    var listOptions = this.getAvailableOptionsToTypeParams(typeParam.id);
                    //if (typeParam.isInputParam) {
                    //    return true;
                    //}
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
                    this.clearSelectParams(typeParam);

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
                    await this.getFiltredList();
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
                        nameA = Conf_BL_Api.isConvertibleToNumber(nameA) ? Number(nameA) : nameA;
                        nameB = Conf_BL_Api.isConvertibleToNumber(nameB) ? Number(nameB) : nameB;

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

                //#region filters
                zipFiltersBy_type: function (optionZip) {
                    if (this.zipFilters.type === "") { return true; }
                    return optionZip.optionName.optionType.name.toLowerCase().includes(this.zipFilters.type);
                },
                zipFiltersBy_name: function (optionZip) {
                    if (this.zipFilters.name === "") { return true; }
                    return optionZip.optionName.name.toLowerCase().includes(this.zipFilters.name);
                },
                //#endregion filters

                async getFiltredList() {
                    try {
                        var filter = Conf_BL_Api.creatFitersObj(this.compCtx);
                        filter.IP = "00";
                        var resultList = await HttpClientConf.gatFiltredList(filter);
                        this.compCtx.Dir_CT_View = resultList;
                    } catch (e) {
                        console.log(e);
                        console.log(resultList);
                    }
                },
                isMabyOption(nameType) {
                    //if (this.selectOVIsUi() && this.selectOvConf != null) {
                    //    return this.selectOvConf.options.some(e => e.nameType == nameType);
                    //}
                    return false;
                },
                createConstBP() {
                    var dict = this.compCtx.Dir_ApplicationTables;
                    var result = [
                        dict.find(e => e.name == "Частота"),
                        dict.find(e => e.name == "Префикс"),
                        dict.find(e => e.name == "Класс энергоэффективности"),
                        dict.find(e => e.name == "Мощность трансформатора"),
                        dict.find(e => e.name == "Напряжение обмотки ВН"),
                        dict.find(e => e.name == "Напряжение обмотки НН"),
                        dict.find(e => e.name == "Схема и группа соединения"),
                        dict.find(e => e.name == "Вид регулирования напряжения"),
                        dict.find(e => e.name == "Материал обмоток"),
                        dict.find(e => e.name == "Степень защиты IP"),
                        dict.find(e => e.name == "Тип трансформатора"),
                        dict.find(e => e.name == "Глубина регулирования напряжения"),
                        dict.find(e => e.name == "Напряжение короткого замыкания"),
                        dict.find(e => e.name == "Количество фаз")
                    ];
                    result.sort((a, b) => a.position - b.position);
                    return result;
                },
                async calcPostFullZip(zip) {
                    await Conf_BL_Api.price.calcPostFullZip(zip);
                },
            },
            computed: {
                zipFiltered: function () {
                    return this.zipList
                        .filter(this.zipFiltersBy_type)
                        .filter(this.zipFiltersBy_name)
                },
                materialDesignation: {
                    // GET: когда нужно показать значение в UI (превращаем ID -> designation)
                    get() {
                        // Подстраховка, если массив еще не загрузился
                        const materials = this.compCtx?.OptionConstBlocks?.zipMaterial || [];
                        const selected = materials.find(
                            item => String(item.id) === String(this.createOptions.select.materialDesign)
                        );
                        return selected ? selected.designation : '';
                    },

                    // SET: когда пользователь вводит текст или выбирает из списка (превращаем designation -> ID)
                    set(value) {
                        const materials = this.compCtx?.OptionConstBlocks?.zipMaterial || [];
                        const selected = materials.find(
                            item => item.designation === value
                        );

                        // Если нашли точное совпадение, записываем ID.
                        // Если пользователь стер текст или ввел что-то, чего нет в списке, сбрасываем в null.
                        this.createOptions.select.materialDesign = selected ? selected.id : null;
                    }
                },
            },
            async mounted() {
                console.log("test2");
                await getAllDirectories(`${window.apiResourcesConf.IntegrationZK}/ct-view-all`);
                await this.createSelectedConfigurations();
                this.zipList = this.compCtx.OptionConstBlocks.optionZip;
            },
        });

        if (this.htmlTemplate == null) {
            htmlClient.getPageHtml(this.pageCode).then(html => {
                this.htmlTemplate = html;
            });
        }
    }
}