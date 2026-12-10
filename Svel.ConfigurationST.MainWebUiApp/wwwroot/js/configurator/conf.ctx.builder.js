//import { ConfiguratorComputationsContext as CTX } from './conf.ctx.impl.js';
//import { ApplicationTablesFiltred as Filters } from './bloks-bl/application-tables.js';
import { BaseParamsConstructor as BPConst } from './bloks-bl/base-params-constructor.js';
import { init_hlp } from '../pro-trans-core/v5/comp-ctx/ctx.builder.js';
import { versionedImport } from '../utils.js';

///////
export var ctxInstance = {};
export var Filters = {};
export class ConfiguratorCtxBuilder_DIRS {
    //static _enableTests = _enableTestsGlobal;
    static type = '[DIRS]';
    static async BuildBlock(ctx, apiResources) {
        var step = {
            code: '01',
            message: 'Инициализация справочников Configurator',
            stepSucceeded: true
        };
        init_hlp.print.st(step);
        //!? получаем справочники и заполняем ими контекст
        var r = await getAllDirectories(`${apiResources.ApplicationTables}/all`);
        var params = await getAllDirectories(`${apiResources.ApplicationTables}/params`);
        var view = await getAllDirectories(`${apiResources.IntegrationZK}/ct-view`);
        r.sort((a, b) => a.position - b.position);
        ctx.Dir_CT_View = view;
        ctx.Dir_ApplicationTables = r;
        ctx.Dir_Params = params.params;
        ctx.Dir_Rule = params.rule;
        r.forEach((typeParam) => {
            typeParam.params = [];
            typeParam.isVisoble = true;
        });
        var listZip = ["Комлпект выводных шин НН (боковое или верхнее)",
            "Принудительная вентиляция",
            "ШТЗ", "Контроль температуры", "Тип упаковки",
            "Исполнение вводов ВН", "Исполнение вводов НН", "Степень защиты IP", "Закладные пластины"];
        ctx.Dir_ApplicationTables = ctx.Dir_ApplicationTables.filter(e => !listZip.includes(e.name));
        params.rule.forEach((rule) => {
            rule.selectParam = params.params.find(e => e.id == rule.selectParamFK);
        });
        params.ruleCondition.forEach((ruleCondition) => {
            ruleCondition.rule = params.rule.find(e => e.id == ruleCondition.ruleFk);
        });
        ctx.Dir_RuleCondition = params.ruleCondition;
        params.params.forEach((param) => {
            param.typeParam = r.find(e => param.typeParamFK == e.id);
            param.ruleConditions = params.ruleCondition.filter(e => e.parentParamFK == param.id);
            var rule = params.rule.find(e => e.selectParamFK == param.id);
            if (rule != null) {
                param.rule = rule;
                var ruleConditions = params.ruleCondition.filter(e => e.ruleFk == rule.id);
                param.rule.ruleConditions = ruleConditions;
            }
        });
        ctx.Dir_AllParams = params.params;
        await this.addOptionConst(ctx, apiResources);
        init_hlp.print.fin(step.code, 'Загрузка справочников Configurator завершена');
    };
    static async addOptionConst(ctx, apiResources) {
        var allBlocks = await getAllDirectories(`${apiResources.OptionsConstructor}/blocks`);
        ctx.OptionConstBlocks = allBlocks;
        //var listZip = ["Исполнение вводов ВН", "Исполнение вводов НН", "Степень защиты IP"];
        //allBlocks.optionType = allBlocks.optionType.filter(e => !listZip.includes(e.name));
        allBlocks.optionType.sort((a, b) => a.position - b.position);
        allBlocks.optionType.sort((a, b) => (b.isBool === a.isBool) ? 0 : (b.isBool ? -1 : 1));
        allBlocks.zipColection.forEach((el) => {
            el.zipMaterial = allBlocks.zipMaterial.find(e => e.id == el.zipMaterialFk);
        });
        allBlocks.optionType.forEach((el) => {
            el.isSelect = false;
            el.isVisoble = true;
        });
        allBlocks.optionName.forEach((el) => {
            var optionType = allBlocks.optionType.find(e => e.id == el.optionTypeFk)
            el.optionType = optionType;
        });
        allBlocks.optionZip.forEach((el) => {
            var optionName = allBlocks.optionName.find(e => e.id == el.optionNameFk);
            el.optionName = optionName;
            el.zipColections = allBlocks.zipColection.filter(e => el.id == e.optionZipFk) ?? [];
        });
        allBlocks.possibleConfiguration.forEach((el) => {
            var optionZip = allBlocks.optionZip.find(e => e.id == el.optionZipFk)
            el.optionZip = optionZip;
        });
        allBlocks.configuration.forEach((el) => {
            var possibleConfigurations = allBlocks.possibleConfiguration.filter(e => e.configurationFk == el.id)
            el.possibleConfigurations = possibleConfigurations;
        });
        allBlocks.optionType.forEach((el) => {
            el.optionNames = allBlocks.optionName.filter(e => e.optionTypeFk == el.id);
        });
        ctx.Configurations = allBlocks.configuration;
    };
}
export class ConfiguratorCtxBuilder_Blocs {
    //static _enableTests = _enableTestsGlobal;
    static type = '[BLOCS]';
    static async BuildBlock(ctx, apiResources) {
        var step = {
            code: '02',
            message: 'Инициализация разделов Configurator',
            stepSucceeded: true
        };
        init_hlp.print.st(step);
        //!? получаем справочники и заполняем ими контекст
        await this.AddSelectedParams(ctx);
        init_hlp.print.fin(step.code, 'Создание разделов Configurator завершена');
        ctx.ApplicationTableFilters = new Filters(ctx);
        ctx.BPConst = new BPConst(ctx);
    };
    static async AddSelectedParams(ctx) {
        for (var i = 0; i < ctx.Dir_ApplicationTables.length; i++) {
            var typeParam = ctx.Dir_ApplicationTables[i];
            ctx.SelectedParams[typeParam.name] = "";
            ctx.InputParams[typeParam.name] = "";
        }
        for (var i = 0; i < ctx.OptionConstBlocks.optionType.length; i++) {
            var optionType = ctx.OptionConstBlocks.optionType[i];
            ctx.SelectedOptions[optionType.name] = "";
        }
    }
}

export class ConfiguratorCtxBuilder_Main {
    static async BuildCtx(apiResources) {
        //ctxInstance = new CTX();
        await this.innitEnvironment();
        await ConfiguratorCtxBuilder_DIRS.BuildBlock(ctxInstance, apiResources);
        await ConfiguratorCtxBuilder_Blocs.BuildBlock(ctxInstance, apiResources);
        return ctxInstance;
    };
    static async innitEnvironment() {
        try {
            const v_CTX = versionedImport('./conf.ctx.impl.js');
            const { ConfiguratorComputationsContext } = await import(v_CTX);
            ctxInstance = new ConfiguratorComputationsContext();
            const v_ApplicationTablesFiltred = versionedImport('./bloks-bl/application-tables.js');
            const { ApplicationTablesFiltred } = await import(v_ApplicationTablesFiltred);
            Filters = ApplicationTablesFiltred;
        } catch (error) {
            console.error('Ошибка при импорте модулi in bilder', error);
            // Можно перебросить ошибку дальше или вернуть какое-то значение по умолчанию
            throw error; // Или return null;
        }
    };
}