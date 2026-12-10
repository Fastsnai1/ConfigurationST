import { PRO_TRANS_STD_MATH_v5 as PRO_TRANS_STD_MATH } from '../math-models/math-model-standart.js';

export const CTX_BL_CompResult = {
    autoProps: {
        get lastSavedCompResult() {
            var compResultData = localStorage.getItem('compResult_1');
            if (compResultData) {
                return compResultData
            }
            return null;
        },
        set lastSavedCompResult(value) {
            if (value == null) {
                localStorage.removeItem('compResult_1');
                return;
            }
            localStorage.setItem("compResult_1", value);
        },
        get isAutosaveEnabled() {
            var value = localStorage.getItem('enableAutosave');
            if (value == null) {
                return false;
            }
            return JSON.parse(value);
        },
        set isAutosaveEnabled(value) {
            if (value == null) {
                localStorage.removeItem('enableAutosave');
                return;
            }

            localStorage.setItem("enableAutosave", value);
        },
        get localOrDefaultCompResult() {
            var idLocalCompResult = CTX_BL_CompResult.autoProps.lastSavedCompResult;
            if (idLocalCompResult == null) {
            }
            else {
            }
            CTX_BL_CompResult.autoProps.lastSavedCompResult = idLocalCompResult;
            return compResult;
        }
    },
    //!? создается после запуска автосохранения текущего расчета по таймауту
    autosaveCompResultTimer: null,
    input: {
        apply_TO_BD(ProTransCompCtx, compResultToBD, newNumberCompSheet = false) {
            ProTransCompCtx.BD.setBaseInput(compResultToBD.BD);

            ProTransCompCtx.LVW.setBaseInput(compResultToBD.LVW);

            ProTransCompCtx.HVW.setBaseInput(compResultToBD.HVW);

            //#region RS_UIP param
            ProTransCompCtx.RS.setBaseInput({
                widthAirChannel_1: compResultToBD.RS.widthAirChannel_1,
                widthAirChannel_2: compResultToBD.RS.widthAirChannel_2,
                widthAirChannel_3: compResultToBD.RS.widthAirChannel_3,
                widthAirChannel_4: compResultToBD.RS.widthAirChannel_4,
                compoundInternal: compResultToBD.RS.compoundInternal,
                compoundExternal: compResultToBD.RS.compoundExternal,
            });
            //#endregion RS_UIP param

            //#region MW_UIP param
            ProTransCompCtx.MW.setBaseInput({
                //!? BD UIP part
                diameterOfCircumscribedCircle: compResultToBD.MW.diameterOfCircumscribedCircle,
                //!? MW UIP part
                steelMark: compResultToBD.MW.steelMark,
                packetsQuantity: compResultToBD.MW.packetsQuantity,
                lastPacketWidth: compResultToBD.MW.lastPacketWidth,
                numberOfPacketWithChannel: compResultToBD.MW.numberOfPacketWithChannel,
                channelWidth: compResultToBD.MW.channelWidth,
                stepsQuantity: compResultToBD.MW.stepsQuantity,
                simmetricMagnet: compResultToBD.MW.simmetricMagnet,
                diameterOfHoles: compResultToBD.MW.diameterOfHoles,
                holesQuantity: compResultToBD.MW.holesQuantity,
                inductionPreliminary: compResultToBD.MW.inductionPreliminary,
                // сдесь должен быть ещё steelPackets
            });

            ProTransCompCtx.MW.setSteelPacketsInput(compResultToBD);
            //#endregion MW_UIP param

            ProTransCompCtx.CDS.setBaseInput(compResultToBD.CDS);
            //ProTransCompCtx.CDS.setCTInput(compResultToBD.CDS_PBV_CT);
            if (newNumberCompSheet) {
                ProTransCompCtx.CDS.numberCompSheet = compResultToBD.CDS.numberCompSheet;
                ProTransCompCtx.CDS.nameTransformer = compResultToBD.CDS.nameTransformer;
            }
            //ProTransCompCtx.setWindingSectionsInput(compResultToBD.WindingSections);
        },
        apply_TO_Optimal(ProTransCompCtx, optimalParam) {
            ProTransCompCtx.OptimalTrans.setBaseInput(optimalParam);
        },
    },
    isNullOrUndefined(variable) {
        var result = variable === null || variable === undefined;
        if (typeof variable === 'string') {
            result = result || variable === "";
        }
        return result;
    },
    createCompResult2(compCtx) {
        var steelPacketsToBD = [];
        for (var i = 0; i < compCtx.MW.SteelPackets.length; i++) {
            var paramPacket = {
                number: compCtx.MW.SteelPackets[i].number,
                correctionDelta: compCtx.MW.SteelPackets[i].correctionDelta,
                steelWeight: compCtx.MW.SteelPackets[i].steelWeight,
                thickness: compCtx.MW.SteelPackets[i].thickness,
                thickness_afterCorrection_DoubleSided: compCtx.MW.SteelPackets[i].thickness_afterCorrection_DoubleSided,
                thickness_afterCorrection: compCtx.MW.SteelPackets[i].thickness_afterCorrection,
                thickness_recommended: compCtx.MW.SteelPackets[i].thickness_recommended,
                thickness_userInputCorrection: compCtx.MW.SteelPackets[i].thickness_userInputCorrection,
                widthRecommended: compCtx.MW.SteelPackets[i].widthRecommended,
            };
            steelPacketsToBD.push(paramPacket);
        }

        var windingSectionsToBD = [];
        for (section of compCtx.WindingSections) {
            var paramSection = {
                sectionNumber: section.sectionNumber,
                coilsProgression: section.coilsProgression,
                coilsInSection: section.coilsInSection,
                axialChannel1: section.axialChannel[0],
                axialChannel2: section.axialChannel[1],
            };
            windingSectionsToBD.push(paramSection);
        }

        var compResultData = {
            id: compCtx.CDS.idCompResult,
            OptimalTrans: {
                isCalcNewFoil: compCtx.OptimalTrans.isCalcNewFoil,
                isCalcFullSteps: compCtx.OptimalTrans.isCalcFullSteps,
                Ukz: compCtx.OptimalTrans.Ukz,
                tmpOverheatingTop: compCtx.OptimalTrans.tmpOverheatingTop,
                tmpOverheatingTopLVW: compCtx.OptimalTrans.tmpOverheatingTopLVW,
                shortCircuitLosses: compCtx.OptimalTrans.shortCircuitLosses,
                deltaShortCircuitLosses: compCtx.OptimalTrans.deltaShortCircuitLosses,
                currentIdlingLosess: compCtx.OptimalTrans.currentIdlingLosess,
                doUseSizes: compCtx.OptimalTrans.doUseSizes,
                doUseSizesHVW: compCtx.OptimalTrans.doUseSizesHVW,
                minHigthHVW: compCtx.OptimalTrans.minHigthHVW,
                lengthTransLimits: compCtx.OptimalTrans.lengthTransLimits,
                widthTransLimits: compCtx.OptimalTrans.widthTransLimits,
                higthTransLimits: compCtx.OptimalTrans.higthTransLimits,
                widthAirChannel_1_range: compCtx.OptimalTrans.widthAirChannel_1_rangeOverride,
                widthAirChannel_2_range: compCtx.OptimalTrans.widthAirChannel_2_rangeOverride,
                channelAmongCoils_2_range: compCtx.OptimalTrans.channelAmongCoils_2_rangeOverride,
                compoundHVW_range: compCtx.OptimalTrans.compoundHVW_rangeOverride,
            },
            //!? добавить в сущности и БД
            CONST: {
                k1_coilOptimalEDS_Al: 0.444,
                k2_coilOptimalEDS_Cu: 0.48,
                k3_sectionsQuantity: 1750,
                k4_insulationOffset: 6,
                k6_windingElectricalHeight: 6,
                k7_AluminiumMaterialDensity: 2.7,
                k8_CuprumMaterialDensity: 8.9,
                k9_dispersionLosses: 7.92,
                k10_LVradialSize: 1.02,
                k11_HVradialSize: 1.02,
            },
            BD: {
                calcType: compCtx.COMP_TYPE.typeCode,
                calcTypeLong: compCtx.COMP_TYPE.engineeriingName,
                overloadClass: compCtx.BD.overloadClass,
                LVW_NumberUnits: compCtx.BD.LVW_NumberUnits,
                HVW_NumberUnits: compCtx.BD.HVW_NumberUnits,
                MW_NumberUnits: compCtx.BD.MW_NumberUnits,
                //
                diameterOfCircumscribedCircle: compCtx.MW.diameterOfCircumscribedCircle,
                power: compCtx.BD.power,
                frequency: compCtx.BD.frequency,
                phasesQuantity: compCtx.BD.phasesQuantity,
                PBV_steps: compCtx.BD.PBV_steps,
                PBV_percent: compCtx.BD.PBV_percent,
                seaLevel: compCtx.BD.seaLevel,
                ambientTemperature: compCtx.BD.ambientTemperature,
                seismicStability: compCtx.BD.seismicStability,
                temperaturePrived: compCtx.BD.temperaturePrived,
                computationsStandard: compCtx.BD.computationsStandard,
                connectionGroup: compCtx.BD.connectionGroup,
                k115: compCtx.BD.k115,
            },
            LVW: {
                testVoltage: compCtx.CDS.LVW_testVoltage,
                //SEC_RectWire параметры
                wireThickness_1: compCtx.LVW.wireThickness_1,
                wireThickness_2: compCtx.LVW.wireThickness_2,
                wireHeight_1: compCtx.LVW.wireHeight_1,
                wireHeight_2: compCtx.LVW.wireHeight_2,
                numberLayersInRadial: compCtx.LVW.numberLayersInRadial,
                numberRevolutionsAfterWinding: compCtx.LVW.numberRevolutionsAfterWinding,
                ringHeight: compCtx.LVW.ringHeight,

                //#region Cast
                sectionsQuantity: compCtx.LVW.sectionsQuantity,
                windingHeightPreliminary: compCtx.LVW.windingHeightPreliminary,
                sectionHeight: compCtx.LVW.sectionHeight,
                channelInHalfWinding: compCtx.LVW.channelInHalfWinding,
                turnsOnCoilsDestribution_1: compCtx.LVW.turnsOnCoilsDestribution_11,
                turnsOnCoilsDestribution_2: compCtx.LVW.turnsOnCoilsDestribution_21,
                turnsOnCoilsDestribution_3: compCtx.LVW.turnsOnCoilsDestribution_12,
                turnsOnCoilsDestribution_4: compCtx.LVW.turnsOnCoilsDestribution_22,
                turnsOnCoilsDestribution_5: compCtx.LVW.turnsOnCoilsDestribution_13,
                turnsOnCoilsDestribution_6: compCtx.LVW.turnsOnCoilsDestribution_23,
                channelAmongCoils_1: compCtx.LVW.channelAmongCoils_11,
                channelAmongCoils_2: compCtx.LVW.channelAmongCoils_21,
                channelAmongCoils_4: compCtx.LVW.channelAmongCoils_13,
                channelAmongCoils_5: compCtx.LVW.channelAmongCoils_23,
                sumSectionsHeights: compCtx.LVW.sumSectionsHeights,
                sumChannels: compCtx.LVW.sumChannels,
                compound: compCtx.LVW.compound,
                // для word
                distribTurnsInSections_1: compCtx.LVW.distribTurnsInSections_1,
                distribTurnsInSections_2: compCtx.LVW.distribTurnsInSections_2,
                radialSizeFormula: compCtx.LVW.radialSizeFormula,
                axialStructureFormula: compCtx.LVW.axialStructureFormula,
                //#endregion Cast

                //
                connectPhases: compCtx.LVW.connectPhases,
                UNominal: compCtx.LVW.UNominal,
                parallelCoilsQuanity: compCtx.LVW.parallelCoilsQuanity,
                windingElectricalHeight: compCtx.LVW.windingElectricalHeight,
                materialDensity: compCtx.LVW.materialDensity,
                k115: compCtx.LVW.k115,
                // CMP
                insulationHeight: compCtx.LVW.insulationHeight,
                channelWidthRecommended: compCtx.LVW.channelWidthRecommended,
                oneCoilEDS: compCtx.LVW.oneCoilEDS,
                coilSection: compCtx.LVW.coilSection.toFixed(1),
                currentDensity: compCtx.LVW.currentDensity,
                coilsQuantityBeforeChannel: compCtx.LVW.coilsQuantityBeforeChannel,
                radialSizeWithChannel: compCtx.LVW.radialSizeWithChannel,
                radialStructure: compCtx.LVW.radialStructure ?? "-",
                radialStructureRow: compCtx.LVW.radialStructureRow ?? "-",
                windingHeight: compCtx.LVW.windingHeight,
                foilHeightPlus40: compCtx.LVW.foilHeightPlus40,
                lathsWidth: compCtx.LVW.lathsWidth,

                //!? UIP_BASE
                //!? - набор общих свойств которые есть в обоих обмотках
                voltage: compCtx.BD.voltageSecondary,
                shortVoltage: compCtx.BD.voltageSecondary / 1000,
                material: compCtx.BD.windingsMaterialLVW,
                scheme: compCtx.BD.schemeLVW,
                //!? LVOUT: принятая ЭДС одного витка (предв.) — F10 (живёт в блоке LVW); у STD параметр отсутствует → undefined и не сохраняется
                oneCoilEDS_preliminarySelected: compCtx.LVW.oneCoilEDS_preliminarySelected,
                //
                placement: compCtx.LVW.placement,
                fireResistanceClass: compCtx.LVW.fireResistanceClass,
                coilsQuantity: compCtx.LVW.coilsQuantity,
                coilsAdjusting: compCtx.LVW.oneCoilEDS_adjusting,
                channelWidth: compCtx.LVW.channelWidth,
                channelsQuantity: compCtx.LVW.channelsQuantity,
                //
                foilThickness: compCtx.LVW.foilThickness,
                foilHeight: compCtx.LVW.foilHeight,
                //
                insulationType: compCtx.LVW.insulationType,
                insulationLayerThickness: compCtx.LVW.insulationLayerThickness,
                insulationLayersQuantity: compCtx.LVW.insulationLayersQuantity,

                heightOfEndInsulation: compCtx.LVW.heightOfEndInsulation,
                endInsulation_1: compCtx.LVW.endInsulation_1,
                endInsulation_2: compCtx.LVW.endInsulation_2,
                lathsQuantityInChannel: compCtx.LVW.lathsQuantityInChannel,
                //
                lineCurrent: compCtx.BD.lineCurrentLVW,
                phaseCurrent: compCtx.BD.phaseCurrentLVW,
                phaseVoltage: compCtx.BD.phaseVoltageLVW,
            },
            HVW: {
                testVoltage: compCtx.CDS.HVW_testVoltage,
                //RectWire параметры
                wireThickness_1: compCtx.HVW.wireThickness_1,
                wireThickness_2: compCtx.HVW.wireThickness_2,
                wireHeight_1: compCtx.HVW.wireHeight_1,
                wireHeight_2: compCtx.HVW.wireHeight_2,
                numberLayersInRadial: compCtx.HVW.numberLayersInRadial,
                numberRevolutionsAfterWinding: compCtx.HVW.numberRevolutionsAfterWinding,
                ringHeight: compCtx.HVW.ringHeight,
                //#region Параметры для круглого провода
                diametrWire: compCtx.HVW.diametrWire,
                sectionsQuantityInHeight: compCtx.HVW.sectionsQuantityInHeight,
                coilsInSection_1: compCtx.HVW.coilsInSection_1,
                coilsInSection_2: compCtx.HVW.coilsInSection_2,
                coilsInSection_3: compCtx.HVW.coilsInSection_3,
                coilsInSection_4: compCtx.HVW.coilsInSection_4,
                heightOfSpacesBetweenSections_1_2: compCtx.HVW.heightOfSpacesBetweenSections_1_2,
                heightOfSpacesBetweenSections_2_3: compCtx.HVW.heightOfSpacesBetweenSections_2_3,
                heightOfSpacesBetweenSections_3_4: compCtx.HVW.heightOfSpacesBetweenSections_3_4,
                gridThickness: compCtx.HVW.gridThickness,
                gridLayers: compCtx.HVW.gridLayers,
                //#endregion Параметры для круглого провода

                // парметры сексций для word
                distribTurnsInSections_1: compCtx.HVW.distribTurnsInSections_1,
                distribTurnsInSections_2: compCtx.HVW.distribTurnsInSections_2,
                radialSizeFormula: compCtx.HVW.radialSizeFormula,
                axialStructureFormula: compCtx.HVW.axialStructureFormula,
                //!? LVOUT: строка «Радиальное строение» расчётного листа (F22 → CDS.radialStructureHVW);
                //!? у STD геттера нет → "-" (как у LVW.radialStructure)
                radialStructure: compCtx.CDS.radialStructureHVW ?? "-",

                // параметры из нового контекста
                sumSectionsHeights: compCtx.HVW.sumSectionsHeights,
                sumChannels: compCtx.HVW.sumChannels,
                connectPhases: compCtx.HVW.connectPhases,
                UNominal: compCtx.HVW.UNominal,
                percent2_5: compCtx.HVW.percent2_5,
                percent5: compCtx.HVW.percent5,
                materialDensity: compCtx.HVW.materialDensity,
                k115: compCtx.HVW.k115,
                //CMP
                coilsQuantityRecommended: compCtx.HVW.coilsQuantityRecommended,
                coilsAdjustingRecommended: compCtx.HVW.coilsAdjustingRecommended,
                coilsQuantitySumWithAdjusting: compCtx.HVW.coilsQuantitySumWithAdjusting,
                oneCoilEDS: compCtx.HVW.oneCoilEDS,
                sectionsQuantityRecommended: compCtx.HVW.sectionsQuantityRecommended,
                coilsInSectionQuantity: compCtx.HVW.coilsInSectionQuantity,
                turnsOnCoilsDestribution_1: compCtx.HVW.turnsOnCoilsDestribution_1,
                turnsOnCoilsDestribution_2: compCtx.HVW.turnsOnCoilsDestribution_2,
                turnsOnCoilsDestribution_3: compCtx.HVW.turnsOnCoilsDestribution_3,
                turnsOnCoilsDestribution_4: compCtx.HVW.turnsOnCoilsDestribution_4,
                turnsOnCoilsDestribution_5: compCtx.HVW.turnsOnCoilsDestribution_5,
                turnsOnCoilsDestribution_6: compCtx.HVW.turnsOnCoilsDestribution_6,
                coilsTotal: compCtx.HVW.coilsTotal,
                coilSection: compCtx.HVW.coilSection.toFixed(1),
                currentDensity: compCtx.HVW.currentDensity,
                insulationThicknessRecommended: compCtx.HVW.insulationThicknessRecommended,
                insulationHeight: compCtx.HVW.insulationHeight,
                sectionHeight_1: compCtx.HVW.sectionHeight_1,
                sectionHeight_2: compCtx.HVW.sectionHeight_2,
                //!? LVOUT: F20 =Расчет!V15 → HVW.radialSizeRounded (Рад1, округл. до 0,5);
                //!? у STD radialSizeRounded отсутствует → прежнее значение (radialSize) не меняется
                radialSize: compCtx.HVW.radialSizeRounded ?? compCtx.HVW.radialSize,
                radialSizeTotal: compCtx.HVW.radialSizeTotal,
                channelAmongCoils: compCtx.HVW.channelAmongCoils,
                windingGeometricalHeight: compCtx.HVW.windingGeometricalHeight,
                windingElectricalHeight: compCtx.HVW.windingElectricalHeight,
                windingHeight: compCtx.HVW.windingHeight,
                no_windowHeight: compCtx.HVW.no_windowHeight,
                windingOverheating: compCtx.TMP.HVW.windingOverheating,
                coeffOfTemperature: compCtx.HVW.coeffOfTemperature,
                temperatureWindingHeight: compCtx.HVW.temperatureWindingHeight,

                //
                voltage: compCtx.BD.voltagePrimary,
                shortVoltage: compCtx.BD.voltagePrimary / 1000,
                material: compCtx.BD.windingsMaterialHVW,
                scheme: compCtx.BD.schemeHVW,
                //
                placement: compCtx.HVW.placement,
                fireResistanceClass: compCtx.HVW.fireResistanceClass,
                coilsQuantity: compCtx.HVW.coilsQuantity,
                coilsAdjusting: compCtx.HVW.coilsAdjusting,
                sectionsQuantity: compCtx.HVW.sectionsQuantity,
                channelInHalfWinding: compCtx.HVW.channelInHalfWinding,
                //!? LVOUT: «Число реек» (B19 листа «Тепловой расчет») → блок обмотки (winding-base)
                lathsQuantityInChannel: compCtx.HVW.lathsQuantityInChannel,
                //!? - набор свойств относящихся к фольге, одинаковы для обоих обмоток с т.з. структуры объекта
                foilThickness: compCtx.HVW.foilThickness,
                foilHeight: compCtx.HVW.foilHeight,
                //!? - набор свойств относящихся к изоляции, одинаковы для обоих обмоток с т.з. структуры объекта
                insulationType: compCtx.HVW.insulationType,
                insulationLayerThickness: compCtx.HVW.insulationLayerThickness,
                insulationLayersQuantity: compCtx.HVW.insulationLayersQuantity,
                parallelCoilsQuanity: compCtx.HVW.parallelCoilsQuanity,
                //
                channelAmongCoils_1: compCtx.HVW.channelAmongCoils_1,
                channelAmongCoils_2: compCtx.HVW.channelAmongCoils_2,
                channelAmongCoils_3: compCtx.HVW.channelAmongCoils_3,
                channelAmongCoils_4: compCtx.HVW.channelAmongCoils_4,
                channelAmongCoils_5: compCtx.HVW.channelAmongCoils_5,
                channelAmongCoils_6: compCtx.HVW.channelAmongCoils_6,
                channelAmongCoils_7: compCtx.HVW.channelAmongCoils_7,
                channelAmongCoils_8: compCtx.HVW.channelAmongCoils_8,
                channelAmongCoils_9: compCtx.HVW.channelAmongCoils_9,
                channelAmongCoils_10: compCtx.HVW.channelAmongCoils_10,
                channelAmongCoils_11: compCtx.HVW.channelAmongCoils_11,
                channelAmongCoils_12: compCtx.HVW.channelAmongCoils_12,
                //
                compound: compCtx.HVW.compound,
                compoundTop: compCtx.HVW.compoundTop,
                compoundLower: compCtx.HVW.compoundLower,
                airChannel: compCtx.HVW.airChannel,
                channelForPBV: compCtx.HVW.channelForPBV,
                //!? парметры MEV
                lineCurrent: compCtx.BD.lineCurrentHVW,
                phaseCurrent: compCtx.BD.phaseCurrentHVW,
                phaseVoltage: compCtx.BD.phaseVoltageHVW,
            },
            RS: {
                widthAirChannel_1: compCtx.RS.widthAirChannel_1,
                widthAirChannel_2: compCtx.RS.widthAirChannel_2,
                widthAirChannel_3: compCtx.RS.widthAirChannel_3,
                widthAirChannel_4: compCtx.RS.widthAirChannel_4,
                compoundInternal: compCtx.RS.compoundInternal,
                compoundExternal: compCtx.RS.compoundExternal,
                cylinderInnerDiameter: compCtx.RS.cylinderInnerDiameter,
                cylinderOuterDiameter: compCtx.RS.cylinderOuterDiameter,
                // LVW CMP
                radialSize_LVW: compCtx.RS.LWV_CMP.radialSize,
                innerCompound_LVW: compCtx.RS.LWV_CMP.innerCompound,
                outerCompound_LVW: compCtx.RS.LWV_CMP.outerCompound,
                innerDiameterByMetal_LVW: compCtx.RS.LWV_CMP.innerDiameterByMetal,
                outerDiameterByMetal_LVW: compCtx.RS.LWV_CMP.outerDiameterByMetal,
                innerDiameter_LVW: compCtx.RS.LWV_CMP.innerDiameter,
                outerDiameter_LVW: compCtx.RS.LWV_CMP.outerDiameter,
                // HVW CMP
                radialSize_HVW: compCtx.RS.HWV_CMP.radialSize,
                innerDiameter_HVW: compCtx.RS.HWV_CMP.innerDiameter,
                outerDiameter_HVW: compCtx.RS.HWV_CMP.outerDiameter,
                innerDiameterByMetal_HVW: compCtx.RS.HWV_CMP.innerDiameterByMetal,
                outerDiameterByMetal_HVW: compCtx.RS.HWV_CMP.outerDiameterByMetal,
                distanceBetweenAxis_HVW: compCtx.RS.HWV_CMP.distanceBetweenAxis,
                compoundExternalRecommended_HVW: compCtx.RS.HWV_CMP.compoundExternalRecommended,
            },
            MW: {
                steelMark: compCtx.MW.steelMark,
                packetsQuantity: compCtx.MW.packetsQuantity,
                lastPacketWidth: compCtx.MW.lastPacketWidth,
                numberOfPacketWithChannel: compCtx.MW.numberOfPacketWithChannel,
                channelWidth: compCtx.MW.channelWidth,
                stepsQuantity: compCtx.MW.stepsQuantity,
                simmetricMagnet: compCtx.MW.simmetricMagnet,
                diameterOfHoles: compCtx.MW.diameterOfHoles,
                holesQuantity: compCtx.MW.holesQuantity,
                steelThickness: compCtx.DIRS.STEEL.selected.steelEntry.thickness - 0.01,
                SteelPackets: compCtx.MW.SteelPackets,
                diameterOfCircumscribedCircle: compCtx.MW.diameterOfCircumscribedCircle,
                fillingCoefficient: compCtx.MW.CMP.fillingCoefficient,
                inductionPreliminary: compCtx.MW.CMP.inductionPreliminary,
                platesQuantityInStep: compCtx.MW.CMP.platesQuantityInStep,
                areaOfCircumscribedCircle: compCtx.MW.CMP.areaOfCircumscribedCircle,
                numberOfPacketWithChannelRecommended: compCtx.MW.CMP.numberOfPacketWithChannelRecommended,
                diameterOfCircumscribedCirclePreliminary: compCtx.MW.CMP.diameterOfCircumscribedCirclePreliminary,
                totalSteelWeight: Math.round(compCtx.MW.CMP.totalSteelWeight),
                packetsThickness_0_26mm: compCtx.MW.CMP.packetsThickness_0_26mm,
                magnetWireCoveredArea: compCtx.MW.CMP.magnetWireCoveredArea,
                areaOfSteppedFigure: compCtx.MW.CMP.areaOfSteppedFigure,
                circleFillingCoefficient: compCtx.MW.CMP.circleFillingCoefficient,
                S_AKT: compCtx.MW.CMP.S_AKT,
                I: compCtx.MW.CMP.I,
            },
            MW_SteelPackets: steelPacketsToBD,
            CDS:
            {   //
                TableSectionsTextarea: compCtx.CDS.tableSectionsTextarea,

                numberCompSheet: compCtx.CDS.numberCompSheet,
                nameTransformer: compCtx.CDS.nameTransformer,
                compSheetNote: compCtx.CDS.compSheetNote,
                priceOfTheFoundation: compCtx.CDS.priceOfTheFoundation,
                currentIdlingLosess: compCtx.CDS.currentIdlingLosess,
                tireLVW: compCtx.CDS.tireLVW,
                solderingLVW: compCtx.CDS.solderingLVW,
                numberOfInputsPBV: compCtx.CDS.numberOfInputsPBV,
                //
                Ukz_guaranteed: compCtx.CDS.Ukz_guaranteed,
                Ukz_deviation: compCtx.CDS.Ukz_deviation,
                LVW_testVoltage: compCtx.CDS.LVW_testVoltage,
                HVW_testVoltage: compCtx.CDS.HVW_testVoltage,
                Outputs: compCtx.CDS.CS.Outputs,
                magnetWire_L1: compCtx.CDS.CS.magnetWire_L1,
                magnetWire_L2: compCtx.CDS.CS.magnetWire_L2,
                magnetWire_L3: compCtx.CDS.CS.magnetWire_L3,
                magnetWire_L4: compCtx.CDS.CS.magnetWire_L4,
                CrossingPointsForCoils: compCtx.CDS.CS.CrossingPointsForCoils,
                ChannelsProfiles: compCtx.CDS.CS.ChannelsProfiles,
                //
                TSZ_shortCircuitLosses_preliminary: compCtx.CDS.TSZ.shortCircuitLosses_preliminary,
                TSZ_shortCircuitLosses_preliminary_75: compCtx.CDS.TSZ.shortCircuitLosses_preliminary_75,
                TS_shortCircuitLosses_preliminary: compCtx.CDS.TS.shortCircuitLosses_preliminary,
                TS_shortCircuitLosses_preliminary_75: compCtx.CDS.TS.shortCircuitLosses_preliminary_75,
            },
            LineVoltAdjustTable: compCtx.CT.LineVoltAdjustTable,
            PhaseVoltAdjustTable: compCtx.CT.PhaseVoltAdjustTable,
            CI:
            {
                currentCI_Guaranteed: compCtx.CI.currentCI_Guaranteed,
                currentCI_Deviation: compCtx.CI.currentCI_Deviation,
                currentIdlingLosess_Guaranteed: compCtx.CI.currentIdlingLosess_Guaranteed,
                currentIdlingLosess_Deviation: compCtx.CI.currentIdlingLosess_Deviation,
                techLosessCoeff: compCtx.CI.techLosessCoeff,
                coeff1: compCtx.CI.coeff1,
                inductionInMainSection: compCtx.CI.inductionInMainSection,
                coeff2: compCtx.CI.coeff2,
                inductionInHole: compCtx.CI.inductionInHole,
                steelMassInHole: compCtx.CI.steelMassInHole,
                steelMassWithoutHole: compCtx.CI.steelMassWithoutHole,
                specificLosess: compCtx.CI.specificLosess,
                specificLosessInductionHole: compCtx.CI.specificLosessInductionHole,
                fullMagPowerInductionHole: compCtx.CI.fullMagPowerInductionHole,
                specificLosessInductionMain: PRO_TRANS_STD_MATH.CMN.RoundWithIndex(compCtx.CI.specificLosessInductionMain, 4),
                fullMagPowerInductionMain: compCtx.CI.fullMagPowerInductionMain,
                currentIdlingLosess: PRO_TRANS_STD_MATH.CMN.RoundWithPrecision_50(compCtx.CI.currentIdlingLosess),
                reactivePowerLosess: compCtx.CI.reactivePowerLosess,
                activeCurrentIdling: compCtx.CI.activeCurrentIdling,
                currentCI: compCtx.CI.currentCI,
            },
            TMP_LVW:
            {
                temperatureCoefficient: compCtx.TMP.LVW.temperatureCoefficient,
                ohmicLosess: compCtx.TMP.LVW.ohmicLosess,
                connectionLosses: compCtx.TMP.LVW.connectionLosses,
                totalLosses: compCtx.TMP.LVW.totalLosses,
                coolingArea: compCtx.TMP.LVW.coolingArea,
                heatWaves: compCtx.TMP.LVW.heatWaves,
                windingOverheating: compCtx.TMP.LVW.windingOverheating,
                windingOverheatingPermissibleMaxTemp: compCtx.TMP.LVW.windingOverheatingPermissibleMaxTemp,
            },
            TMP_HVW:
            {
                compoundThicknessAverage: compCtx.TMP.HVW.compoundThicknessAverage,
                totalLosses: compCtx.TMP.HVW.totalLosses,
                areaRay: compCtx.TMP.HVW.areaRay,
                areaConvection: compCtx.TMP.HVW.areaConvection,
                areaCooling: compCtx.TMP.HVW.areaCooling,
                heatWaves: compCtx.TMP.HVW.heatWaves,
                windingOverheating: compCtx.TMP.HVW.windingOverheating,
                temperatureWindingHeight: compCtx.TMP.HVW.temperatureWindingHeight,
                ohmicLosess: compCtx.TMP.HVW.ohmicLosess,
                lossesWithTemperature80: compCtx.TMP.HVW.lossesWithTemperature80,
                windingOverheatingPermissibleMaxTemp: compCtx.TMP.HVW.windingOverheatingPermissibleMaxTemp,
            },
            TMP_MW:
            {
                scatteringLossesOnRod: compCtx.TMP.MW.scatteringLossesOnRod,
                scatteringLossesOnYoke: compCtx.TMP.MW.scatteringLossesOnYoke,
                magnetTemperature: compCtx.TMP.MW.magnetTemperature,
                magnetTemperaturePermissibleMaxTemp: compCtx.TMP.MW.magnetTemperaturePermissibleMaxTemp,
                scatteringLossesOnRod: compCtx.TMP.MW.scatteringLossesOnRod,
                scatteringLossesOnRod: compCtx.TMP.MW.scatteringLossesOnRod,
            },
            SCP:
            {
                weightCompound: compCtx.SCP.weightCompound,
                weightIP00: compCtx.SCP.weightIP00,
                weightIP21: compCtx.SCP.weightIP21,
                weightIP33: compCtx.SCP.weightIP33,
                shortCircuitLossesTS_75: compCtx.SCP.shortCircuitLossesTS_75,
                shortCircuitLossesTSZ: compCtx.SCP.shortCircuitLossesTSZ,
                shortCircuitLossesTSZ_75: compCtx.SCP.shortCircuitLossesTSZ_75,
                shortCircuitLosses: compCtx.SCP.shortCircuitLosses,
                Ukz: compCtx.SCP.Ukz,
                AlCu_temperaturingCoefficient: compCtx.SCP.AlCu_temperaturingCoefficient,
                LVW_windingHeight: compCtx.SCP.LVW.windingHeight,
                LVW_shortCircuitLosses: compCtx.SCP.LVW.shortCircuitLosses,
                HVW_windingHeight: compCtx.SCP.HVW.windingHeight,
                HVW_shortCircuitLosses: compCtx.SCP.HVW.shortCircuitLosses,
                HVW_additionalLosses: compCtx.SCP.additionalLosses,
            },
            IC:
            {
                sigma: compCtx.IC.sigma,
                coefficientRogovskogo: compCtx.IC.coefficientRogovskogo,
                windingDiameterAverage: compCtx.IC.windingDiameterAverage,
                dispersionChannelWidth: compCtx.IC.dispersionChannelWidth,
            },
            WindingSections: compCtx.CDS.tableSections,
            WindingSectionsLVW: compCtx.LVW.tableSections ?? [],
        };
        return compResultData;
    },
    //[Obsolete] Перенесено в пространство имен tech-specification-api.js в части объектов, моделей, доков
    //[Obsolete] Метод createTechSpec не должен вызывать внутри приколы типа: await HTTP_CLIENT.COMP_RESULT.getById(crmRequest.compResultID)
    // async createTechSpec(crmRequest, compCtx) {
    //     var compResult = await HTTP_CLIENT.COMP_RESULT.getById(crmRequest.compResultID)
    //     var result = {
    //         Number: compCtx.CDS.TechnicalSpecification.number,
    //         ProductName: crmRequest.productName,
    //         Power: crmRequest.power,
    //         PhasesQuantity: compResult.BD.phasesQuantity,
    //         PBV_steps: compResult.BD.PBV_steps,
    //         PBV_percent: compResult.BD.PBV_percent,
    //         Frequency: crmRequest.frequency,
    //         ConnectionGroup: crmRequest.connectionGroup,
    //         ComputationsStandard: compResult.BD.computationsStandard,
    //         VoltagePrimary: compResult.HVW.voltage,
    //         VoltageSecondary: compResult.LVW.voltage,
    //         CurrentIdlingLosess: compResult.CI.currentIdlingLosess,
    //         Ukz: compResult.SCP.Ukz,
    //         TestVoltageLevelHVW: compResult.CDS.HVW_testVoltage,
    //         TestVoltageLevelLVW: compResult.CDS.LVW_testVoltage,
    //         Dimensions: compCtx.CDS.TechnicalSpecification.dimensions,
    //         DistanceBetweenRollers: compCtx.CDS.TechnicalSpecification.distanceBetweenRollers,
    //         IP: crmRequest.IP_ProtectionType,
    //         PlacementHVW: compResult.HVW.placement,
    //         PlacementLVW: compResult.LVW.placement,
    //         AdditionalData: compCtx.CDS.TechnicalSpecification.additionalData,
    //         WindingsMaterial: compResult.BD.materialToWord,
    //     }

    //     switch (crmRequest.IP_ProtectionType?.toUpperCase()) {
    //         case `IP21`:
    //             result.TotalSteelWeight = compResult.SCP.weightIP21;
    //             result.ShortCircuitLosses = `${compResult.SCP.ShortCircuitLossesTSZ}/${compResult.SCP.ShortCircuitLossesTSZ_75}`;
    //             break;

    //         case `IP33`:
    //             result.TotalSteelWeight = compResult.SCP.weightIP33;
    //             result.ShortCircuitLosses = `${compResult.SCP.ShortCircuitLossesTSZ}/${compResult.SCP.ShortCircuitLossesTSZ_75}`;
    //             break;

    //         default:
    //             result.ShortCircuitLosses = `${compResult.SCP.ShortCircuitLosses}/${compResult.SCP.ShortCircuitLossesTS_75}`;
    //             result.TotalSteelWeight = compResult.SCP.weightIP00;
    //             break;
    //     }
    //     return result;
    // },

    //[Obsolete] Перенесено в пространство имен tech-specification-api.js в части объектов, моделей, доков
    // - в новом месте созданы и задокументированы и типы и фабрики объектов
    // createTechSpecToZC(techSpec, compResult) {
    //     const ctTsObject = {
    //         CT_TS_ID: null, // ID строки, присваивается автоматически (нет прямого соответствия в techSpec)
    //         DATE_REG: null, // Дата регистрации ТС в Protrans (нет соответствия в techSpec)
    //         ZAYVKA_LINE_UID: null, // UID строки из таблицы ZAYVKA_LINES (нет соответствия в techSpec)
    //         PEOPLE_TUID: null, // UID сотрудника из переданного справочника (нет соответствия в techSpec)
    //         S: techSpec.Power || null, // Мощность, кВА
    //         PHAS: techSpec.PhasesQuantity || null, // Число фаз
    //         F: techSpec.Frequency || null, // Частота, Гц
    //         U1: techSpec.VoltagePrimary || null, // Напряжение ВН, кВ
    //         U2: techSpec.VoltageSecondary || null, // Напряжение НН, кВ
    //         VID_REG: 2, // Вид регулирования: 1 - РПН, 2 - ПБВ (определяем по наличию steps или percent)
    //         REGUL_UP: compResult.BD.PBV_steps, // Ступеней вверх (нет прямого соответствия, возможно нужно вычислять исходя из PBV_steps)
    //         REGUL_DOWN: compResult.BD.PBV_steps, // Ступеней вниз (нет прямого соответствия, возможно нужно вычислять исходя из PBV_steps)
    //         REGUL_STUP: techSpec.PBV_percent || null, // Величина ступени, %
    //         SHEM_SOED_TUID: null, // UID схемы соединения из справочника (из techSpec.ConnectionGroup нужно получить UID)
    //         T1: compResult.BD.temperaturePrived, // Температура 1 для измерения потерь КЗ, град (нет соответствия в techSpec)
    //         PKZ_T1: null, // Потери КЗ при температуре 1, Вт (нет соответствия в techSpec)
    //         T2: compResult.BD.temperaturePrived, // Температура 2 для измерения потерь КЗ, град (нет соответствия в techSpec)
    //         PKZ_T2: null, // Потери КЗ при температуре 2, Вт (нет соответствия в techSpec)
    //         UKZ: techSpec.Ukz || null, // Напряжение КЗ, %
    //         PXX: Math.ceil(compResult.CI.currentIdlingLosess), // Потери ХХ, Вт (нет соответствия в techSpec)
    //         IXX: techSpec.CurrentIdlingLosess || null, // Ток ХХ, %
    //         IP_TUID: null, // UID степени защиты IP из справочника (из techSpec.IP нужно получить UID)
    //         ISP_VVOD_BH: null, // UID исполнения вводов ВН из справочника (из techSpec.PlacementHVW нужно получить UID)
    //         ISP_VVOD_HH: null, // UID исполнения вводов НН из справочника (из techSpec.PlacementLVW нужно получить UID)
    //         U_ISP_BH_1: techSpec.TestVoltageLevelHVW || null, // Исп.напряжение ВН - Одноминутное, кВ
    //         U_ISP_BH_2: null, // Исп.напряжение ВН - ПГИ, кВ (нет соответствия в techSpec)
    //         U_ISP_HH_1: techSpec.TestVoltageLevelLVW || null, // Исп.напряжение НН - Одноминутное, кВ
    //         U_ISP_HH_2: null, // Исп.напряжение НН - ПГИ, кВ (нет соответствия в techSpec)
    //         MAT_OBM_BH: compResult.BD.windingsMaterialHVW === "Cu" ? 1 : compResult.BD.windingsMaterialHVW === "Al" ? 2 : null, // Материал обмоток ВН: 1 - медь, 2 - алюминий
    //         MAT_OBM_HH: compResult.BD.windingsMaterialLVW === "Cu" ? 1 : compResult.BD.windingsMaterialLVW === "Al" ? 2 : null, // Материал обмоток НН: 1 - медь, 2 - алюминий
    //         GOST_TUID: null, // uid ГОСТа (во всем неоговоренном) - согласно справочнику
    //         PRIM: techSpec.AdditionalData || null, // Примечание
    //         PEREGR: compResult.BD.overloadClass, // Класс перегрузок (нет соответствия в techSpec)
    //         T_OKR: compResult.BD.ambientTemperature, // Температура окружающей среды
    //         SEYSM: compResult.BD.seismicStability, // Сейсмостойкость (нет соответствия в techSpec)
    //         ZAGR: null, // Степень загрязнения (нет соответствия в techSpec)
    //         KLB: null, // Класс безопасности (нет соответствия в techSpec)
    //         CLASS_EFF_TUID: null, // UID класса эффективности согласно справочнику (нет соответствия в techSpec)
    //     };
    //     return ctTsObject;
    // },
    async getlocalOrDefaultCompResult() {
        var idLocalCompResult = CTX_BL_CompResult.autoProps.lastSavedCompResult;
        var compResultForWork = null;
        if (idLocalCompResult == null) {
            console.warn('В хранилище пусто');
            compResultForWork = await HTTP_CLIENT.COMP_RESULT.getDefault();
            //var compResult = await HTTP_CLIENT.COMP_RESULT.getLocalCompurarionResult(defaultCompResult);
            CTX_BL_CompResult.autoProps.lastSavedCompResult = compResultForWork.id;
        }
        else {
            try {
                // console.warn('В хранилище найден ранее сохраненный расчет с ID: ' + idLocalCompResult);
                compResultForWork = await HTTP_CLIENT.COMP_RESULT.getById(idLocalCompResult);
            } catch (e) {
                console.warn('Такого трасформатора в хранилище нет, применен Default');
                compResultForWork = await HTTP_CLIENT.COMP_RESULT.getDefault();
                //var compResult = await HTTP_CLIENT.COMP_RESULT.getLocalCompurarionResult(defaultCompResult);
                CTX_BL_CompResult.autoProps.lastSavedCompResult = compResultForWork.id;
            }
        }

        if (compResultForWork == null) {
            throw new Error('Не поддерживаемое состояние!');
        }
        return compResultForWork;
    },

    async updateLocalCompResult() {
        try {
            var compResult = CTX_BL_CompResult.createCompResult2(ProTransCompCtx);
            compResult.id = CTX_BL_CompResult.autoProps.lastSavedCompResult;
            var response = await HTTP_CLIENT.COMP_RESULT.saveInCache(compResult);
            console.log(response);
            //ToastrMsgService.trigger_Success('Базовый расчёт обнавлён!', response);
        } catch (e) {
            console.log(e);
            ToastrMsgService.trigger_Err('Ошибка!', e.message);
        }
    },

    autoSaveCallback() {
        console.warn('работает автосохранение');
        //CTX_BL_CompResult.autoProps.lastSavedCompResult = CTX_BL_CompResult.createCompResult2(ProTransCompCtx);
    },
    async startAutosave(timeout = 5000) {
        this.autosaveCompResultTimer = setInterval(await this.updateLocalCompResult, timeout);
    },
    stopAutosave() {
        clearInterval(this.autosaveCompResultTimer);
    },
    checkAutoSave() {
        if (CTX_BL_CompResult.autoProps.isAutosaveEnabled) {
            console.log('АВТОСОХРАНЕНИЕ ВКЛЮЧЕНО');
            console.log('запускаем...');

            this.startAutosave();
        }
        else {
            console.log('АВТОСОХРАНЕНИЕ ВЫКЛЮЧЕНО');
        }
    },
}