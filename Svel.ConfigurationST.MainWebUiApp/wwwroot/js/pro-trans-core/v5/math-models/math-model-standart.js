export const PRO_TRANS_STD_MATH_v5 = {
    CMN: {
        priceOfTheFoundation(_ctx) {
            var result =
                _ctx.Price.costCompound +
                _ctx.Price.costFoilHVW +
                _ctx.Price.costFoilLVW +
                _ctx.Price.costGrid +
                _ctx.Price.costInsulationHVW +
                _ctx.Price.costInsulationLVW +
                _ctx.Price.costSteel;
            return result;
        },
        /**
        * Расчет ЭДС одного витка
        *
        * @param {number} phaseCurrent - фазное напряжение(НН или ВН)
        * @param {number} coilsQuantity - количество витков обмотки(НН или ВН)
        * @returns {number}
        */
        oneCoilEDS: (phaseCurrent, coilsQuantity) => PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(phaseCurrent / coilsQuantity, 2),
        /**
        * Округление до желаемого знака после запятой
        *
        * @param {number} number - число
        * @param {number} index - знак до которого хотим округлить
        * @returns {number}
        */
        RoundWithIndex: (number, index) => +number.toFixed(index),
        /**
        * Расчет сечения витка
        *
        * @param {number} foilThickness - толщина фольги
        * @param {number} foilHeight - высота фольги
        * @returns {number}
        */
        coilSection: (foilThickness, foilHeight) => foilThickness * foilHeight,
        roundMathJS(num, index) {
            var coef = Math.pow(10, index);
            return Math.round(num * coef) / coef;
        },
        ceilMathJS(num, index) {
            var coef = Math.pow(10, index);
            var el1 = Math.ceil(num * coef);
            return el1 / coef;
        },
        RoundWithPrecision_05(value) {
            var integer = Math.floor(value);
            var fraction = value - integer;

            //округляем к нижнему целому числу (например 73,24 -> 73)
            if (fraction < 0.25) { return integer; }
            //округляем до 0.5    (например 73,3 -> 73,5)
            if (fraction >= 0.25 && fraction < 0.5) { return integer + 0.5; }
            // округляем до 0.5
            if (fraction >= 0.5 && fraction < 0.75) { return integer + 0.5; }
            // округляем к верхнему целому числу (например 73,76 -> 74)
            if (fraction >= 0.75) { return integer + 1; }
        },
        RoundWithPrecision_minus05(value) {
            var integer = Math.ceil(value);
            var fraction = value - integer;

            //округляем к нижнему целому числу (например 73,24 -> 73)
            if (fraction < 0.25) { return integer; }
            //округляем до 0.5    (например 73,3 -> 73,5)
            if (fraction >= 0.25 && fraction < 0.5) { return integer - 0.5; }
            // округляем до 0.5
            if (fraction >= 0.5 && fraction < 0.75) { return integer - 0.5; }
            // округляем к верхнему целому числу (например 73,76 -> 74)
            if (fraction >= 0.75) { return integer - 1; }
        },
        RoundWithPrecision_05_v2(value) {
            //Если остаток(цифры после запятой = n) n > 0 и n <= 0, 5 тогда результат = основное число + 0, 5
            //            пример: 60,05 -- > 0,05 < 0, 5 -- > 60,5
            //--
            //Если остаток(цифры после запятой = n) n > 0, 5 и n < 1, тогда результат = основное число + 1
            //            пример: 59, 7 -- > 0, 7 > 0, 5 но < 1 -- > 59 + 1 = 60
            //--
            //Если получаем целое число без остатка, тогда оставляем его целым и ничего не меняем
            var integerPart = Math.floor(value);
            var ost = value - integerPart;
            var result = 0;
            if (ost < 0.5) {
                result = integerPart + 0.5;
            }
            else if (ost > 0.5) {
                result = integerPart + 1;
            }
            return result;
        },
        RoundWithPrecision_10(value) {
            var remainderOfDevision = value % 10;

            var result = 0;

            if (remainderOfDevision >= 5) {
                result = Math.ceil(value / 10) * 10;
            }
            else {
                result = value - remainderOfDevision;
            }

            return result;
        },
        RoundWithPrecision_50(value) {
            var remainderOfDevision = value % 50;

            var result = 0;

            if (remainderOfDevision > 0) {
                result = Math.ceil(value / 50) * 50;
            }
            else {
                result = value - remainderOfDevision;
            }

            return result;
        },
        RoundWithPrecision_100(value) {
            var remainderOfDevision = value % 100;

            var result = 0;

            if (remainderOfDevision > 0) {
                result = Math.ceil(value / 100) * 100;
            }
            else {
                result = value - remainderOfDevision;
            }

            return result;
        },
        RoundWithPrecision_X(value, precision) {
            console.warn('RoundWithPrecision_X');
            console.log('value:', value);
            console.log('precision:', precision);

            var integer = Math.floor(value);
            var fraction = value - integer;

            var result_value_devided_on_precision = value / precision;
            console.log('result_value_devided_on_precision:', result_value_devided_on_precision);

            var ost_devide_value_on_precision = value % precision;
            //if (r_del >= precision / 2) {
            //    console.log('(r_del >= precision / 2) R:', 0);
            //}
            //else {
            //}
        }
    },
    PC: {
        oneCoilEDS_preliminary(highVoltage_windingsMaterial,
            k1_coilOptimalEDS_Al, k2_coilOptimalEDS_Cu, power) {
            try {
                var currentMaterialOptimalEDS = -1;
                switch (highVoltage_windingsMaterial) {
                    case 'Al':
                        currentMaterialOptimalEDS = k1_coilOptimalEDS_Al;
                        break;
                    case 'Cu':
                        currentMaterialOptimalEDS = k2_coilOptimalEDS_Cu;
                        break;
                    default: throw new Error(highVoltage_windingsMaterial + ' - its unknown windings material');
                }
                var computedResult = PRO_TRANS_STD_MATH_v5.PC.coilOptimalEDS(
                    currentMaterialOptimalEDS,
                    power
                );
                return computedResult;
            } catch (e) {
                if (typeof COMP_CTX_EVENTS_SVC !== "undefined") {
                    COMP_CTX_EVENTS_SVC.emitter.pramComputaionErrorRaised({
                        handledParamId: 'PC_CMP_oneCoilEDS_preliminary',
                        message: e.message,
                        inputDependencies: {
                            BID_UIP_highVoltage_windingsMaterial: highVoltage_windingsMaterial,
                            CMN_CCP_k1_coilOptimalEDS_Al: k1_coilOptimalEDS_Al,
                            CMN_CCP_k2_coilOptimalEDS_Cu: k2_coilOptimalEDS_Cu,
                        },
                    });
                    throw e;
                }
            }
        },
        /**
       * Расчет оптимального ЭДС витка
       *
       * @param {number} k_eds - оптимальный коэффициент ЭДС витка для соотв. материала обмоток
       * @param {number} power - мощность трансформатора
       * @example
       * // returns 19.67739820199815
       * _math_calcCoilOptimalEDS(0.44, 2000);
       * @returns {number}
       */
        coilOptimalEDS(materialEDSCoefficient, power) {
            var act1 = materialEDSCoefficient * Math.sqrt(power);
            var act2 = PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(act1, 1);
            return act2;
            //return math
            //    .chain(materialEDSCoefficient)
            //    .multiply(math.sqrt(power))
            //    .round(1) // дефолтное округление до десятых
            //    .done()
        },
        /**
        * Расчет диаметра описанной окружности
        *
        * @param {number} power - мощность трансформатора
        * @example
        * // returns 279.47301148503806
        * _math_calcDiameterOfCircumscribedCircle(2000);
        * @returns {number}
        */
        diameterOfCircumscribedCircle(power) {
            var action1 = power / 3;
            var action2 = Math.pow(action1, 0.25);
            var action3 = action2 * 55;
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(action3, 1);
            //return math.chain(power)
            //    .divide(3)
            //    .pow(0.25)
            //    .multiply(55)
            //    .round(1) // дефолтное округление до десятых
            //    .done();
        }
    },
    MEV: {
        k115(windingsMaterialHVW, temperaturePrived) {
            if (windingsMaterialHVW == 'Cu') {
                if (temperaturePrived == 120) {
                    return 2.747;
                }
                return 2.72;
            }

            if (windingsMaterialHVW == 'Al') {
                if (temperaturePrived == 120) {
                    return 14.65;
                }
                return 14.4;
            }
            throw new Error('Unknown alg branch');
        },
        temperaturingCoefficient(lowVoltageWindingsMaterial) {
            if (lowVoltageWindingsMaterial == 'Al') {
                return 1.15;
            }
            if (lowVoltageWindingsMaterial == 'Cu') {
                return 1.145;
            }
            throw Error('Unknown algorithm branch'); //округление до сотых
        },
        /**
        * Расчет линейного тока, I, для ВН и НН
        *
        * @param {number} power - мощность трансформатора
        * @param {number} voltage - напряжение первичное или вторичное
        * @returns {number} если на входе voltage - первичное напряжение, возврат значения фазного тока для ВН
        *                   если на входе voltage - вторичное напряжение, возврат значения фазного тока для НН
        */
        lineCurrent(power, voltage) {
            var numerator = power * Math.pow(10, 3);
            var denominator = Math.sqrt(3) * voltage;
            var resultValue = numerator / denominator;
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(resultValue, 2); //округление до сотых
        },
        /**
        * Получение значения фазного напряжения Uf
        *
        * @param {number} schemeAndConnectionsGroup - схема и группа соединений, ВН или НН
        * @param {number} voltage - напряжение, первичное или вторичное
        *
        * @returns {number} значение Uf
        */
        phaseVoltage(schemeAndConnectionsGroup, voltage) {
            //switch (schemeAndConnectionsGroup) {
            //    case Schemes.D: return voltage;
            //    case Schemes.Y: return math.round(voltage / Math.sqrt(3), 2);
            //    default: throw new Error(schemeAndConnectionsGroup + ' - its unknown scheme type');
            //}
            if (schemeAndConnectionsGroup == "Y") {
                return Number((voltage / Math.sqrt(3)).toFixed(2));
            }
            return Number(voltage);
        },
        /**
        * Получение значения фазного тока Uf, для ВН и НН
        *
        * @param {number} scheme - схема и группа соединений, ВН или НН
        * @param {number} power -
        * @param {number} voltage - первичное или вторичное напряжение
        * @param {number} lineCurrent - линейный ток ВН
        *
        * @returns {number} значение Uf
        */
        phaseCurrent(scheme, power, voltage, lineCurrent) {
            // на базе типа схемы определяется ветка логики для расчёта параметра
            switch (scheme) {
                // если на входе в расчёт выбрана схема и группа соединений Y
                case "Y": return lineCurrent;
                // если на входе в расчёт выбрана схема и группа соединений D
                case "D":
                    var bracketsResult = (power / voltage) / 3;
                    var resultRaw = bracketsResult * Math.pow(10, 3);
                    return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(resultRaw, 2); //округление до сотых
                default: throw new Error(scheme + ' - its unknown scheme type');
            }
        }
    },
    CTC: {
        percent2_5(Uf_highVoltage, pbv_proc, high_voltage_coilsQuantity,
            reg_coils_vn, eds_coil_vn) {
            var action1 = 0.01 * pbv_proc + 1;
            var action2 = Uf_highVoltage * action1;
            var action3 = high_voltage_coilsQuantity + reg_coils_vn;
            var action4 = action3 * eds_coil_vn;
            var action5 = action2 / action4;
            var action6 = 1 - action5;

            var resultRaw = action6 * 100;
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(resultRaw, 3);
        },
        percent5(Uf_highVoltage, pbv_proc, high_voltage_coilsQuantity,
            reg_coils_vn, eds_coil_vn) {
            var action1 = 2 * 0.01 * pbv_proc + 1;
            var action2 = Uf_highVoltage * action1;

            var action3 = high_voltage_coilsQuantity + (2 * reg_coils_vn);
            var action4 = action3 * eds_coil_vn;

            var action5 = action2 / action4;

            var action6 = 1 - action5;
            var resultRaw = action6 * 100;
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(resultRaw, 3);
        },
        materialDensity(BID_UIP_highVoltage_windingsMaterial,
            k8_CuprumMaterialDensity,
            k7_AluminiumMaterialDensity) {
            if (BID_UIP_highVoltage_windingsMaterial == 'Cu') {
                return k8_CuprumMaterialDensity;
            }

            if (BID_UIP_highVoltage_windingsMaterial == 'Al') {
                return k7_AluminiumMaterialDensity;
            }
            throw new Error('Unknown alg branch');
        },
        // формула подходит для обоих обмоток, входные параметры мапятся на свойства 1к1
        UNominal(phaseVoltage, coilsQuantity, oneCoilEDS) {
            var action1 = coilsQuantity * oneCoilEDS;
            var action2 = phaseVoltage / action1;
            var action3 = 1 - action2;
            var resultRaw = action3 * 100;
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(resultRaw, 3);
        },
        //!? новая версия с мультипликатором для получения типа процента
        //!? percentMultipler = 1 => формула возвращает расчет для процента 2.5
        //!? percentMultipler = 2 => формула возвращает расчет для процента 5
        //!? что значит вся эта петрушка и проценты я не в курсе, просто тупо держать такую математику в двух местах, проще вынести множитель
        percentGeneralized(hv_phaseVoltage, hv_coilsQuantity, hv_coilsAdjusting, hv_oneCoilEDS, PBV_percent, percentMultipler) {
            var action1 = percentMultipler * 0.01 * PBV_percent + 1;
            var action2 = hv_phaseVoltage * action1;
            var action3 = hv_coilsQuantity + (percentMultipler * hv_coilsAdjusting);
            var action4 = action3 * hv_oneCoilEDS;
            var action5 = action2 / action4;
            var action6 = 1 - action5;
            var resultRaw = action6 * 100;
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(resultRaw, 3);
        }
    },
    LVW: {
        /**
        * Рекомендованное число витков
        *
        * @param {number} compCtx - фазное напряжение НН
        * @param {number} LVW_UIP_oneCoilEDS_adjusting -
        * @param {number} PC_CMP_oneCoilEDS_preliminary -
        * @param {number} lowVoltage_phaseVoltage - фазное напряжение НН
        * @returns {number}
        */
        coilsQuantityRecommended(compCtx, LVW_UIP_oneCoilEDS_adjusting,
            PC_CMP_oneCoilEDS_preliminary,
            lowVoltage_phaseVoltage) {
            //? Какой-то спец костыль который аналитик попросил реализовать
            //? Как именно это реализовать архитектурно, в логике контекста, я пока не придумал
            //!? первое простое решение, приравниваем LVW_UIP_oneCoilEDS_adjusting к PC_CMP_oneCoilEDS_preliminary
            //!? предварительно округлив.
            if (LVW_UIP_oneCoilEDS_adjusting === 0) {
                LVW_UIP_oneCoilEDS_adjusting = Math.round(PC_CMP_oneCoilEDS_preliminary);
            }
            var resultRaw =
                lowVoltage_phaseVoltage /
                LVW_UIP_oneCoilEDS_adjusting;
            //!? дефолтное округление до 10-х
            return Math.round(resultRaw);
        },
        foilHeightPlus40(foilHeight) {
            return foilHeight + 40;
        },
        lathsWidth(UIP_channelWidth) {
            var result = UIP_channelWidth * 0.75;
            return Math.round(result);
        },
        coeffOfTemperature(UIP_lowVoltage_windingsMaterial) {
            if (UIP_lowVoltage_windingsMaterial == 'Al') {
                return 1.15;
            }
            return 1.145;
        },
        testVoltage(paramsRow) {
            //var paramsRow = compCtx.getTestVoltageParams(compCtx.getParamValue('BID_UIP_voltageSecondary'));
            return `${paramsRow.workMax}/${paramsRow.varyingForOneMinute}/${paramsRow.PGI}/${paramsRow.SGI}`;
        },
        /**
        * Расчет количества витков обмотки НН
        *
        * @param {number} phaseVoltageLow - фазное напряжение НН
        * @param {number} coilEdsRecommended - ЭДС витка, рекомендованное
        * @returns {number}
        */
        coilsQuantity: (phaseVoltageLow, coilEdsRecommended) => PRO_TRANS_STD_MATH_v5.CMN.roundMathJS((phaseVoltageLow / coilEdsRecommended), 1),

        /**
        * Расчет высоты изоляции
        *
        * @param {number} foilHeight высота фольги, mm
        * @param {number} heightOfEndIsolation высота торцевой изоляции, мм
        * @returns {number}
        */
        insulationHeight(_ctx) {
            var foilHeight = _ctx.LVW.foilHeight;
            var heightOfEndIsolation = _ctx.LVW.heightOfEndInsulation;
            var ac1 = 2 * heightOfEndIsolation;
            var ac2 = ac1 + foilHeight - 5;
            return ac2;
            //return math.chain(2)
            //    .multiply(heightOfEndIsolation)
            //    .add(foilHeight)
            //    .subtract(5)
            //    .done();
        },

        /**
       * Расчет ширины канала
       *
       * @param {number} foilHeight высота фольги, mm
       * @returns {number}
       */
        channelWidth(foilHeight) {
            var resultRaw = Math.sqrt(foilHeight / 2);
            return Math.ceil(resultRaw);
        },

        /**
        * Расчет количества витков до канала
        *
        * @param {number} coilsQuantityUserInput количество витков введённое пользователем
        * @param {number} channelsQuantity количество каналов
        * @returns {number}
        */
        coilsQuantityBeforeChannel(coilsQuantityUserInput, channelsQuantity) {
            var act1 = channelsQuantity + 1;
            var resultRaw = coilsQuantityUserInput / act1;
            //!? дефолтное округление вниз, до целых
            return Math.floor(resultRaw)
        },

        /**
        * Расчет радиального размера с каналом
        *
        * @param {number} foilThickness толщина фольги
        * @param {number} insulationLayersQuantity количество слоёв изоляции
        * @param {number} insulationLayerThickness толщина изоляции
        * @param {number} coilsQuantity количество витков введённое пользователем
        * @param {number} channelWidth ширина канала введённая пользователем
        * @param {number} channelsQuantity количество каналов введённое пользователем
        * @returns {number}
        */
        radialSizeWithChannel(_ctx) {
            var foilThickness = _ctx.LVW.foilThickness;
            var insulationLayersQuantity = _ctx.LVW.insulationLayersQuantity;
            var insulationLayerThickness = _ctx.LVW.insulationLayerThickness;
            var coilsQuantity = _ctx.LVW.coilsQuantity;
            var channelWidth = _ctx.LVW.channelWidth;
            var channelsQuantity = _ctx.LVW.channelsQuantity;
            var k10_LVradialSize = _ctx.CONST.k10_LVradialSize;
            //
            var ac1 = insulationLayersQuantity * insulationLayerThickness;
            var ac2 = ac1 + foilThickness;

            var formulaBracketsFirstPart = ac2;
            //math.chain(insulationLayersQuantity)
            ////action 1.1
            //.multiply(insulationLayerThickness)
            ////action 1.2
            //.add(foilThickness)
            //.done();
            var ac3 = formulaBracketsFirstPart * coilsQuantity;
            var ac4 = ac3 + insulationLayerThickness;
            var ac5 = ac4 * k10_LVradialSize;
            var ac6 = channelWidth * channelsQuantity;
            var ac7 = ac5 + ac6;
            var formulaSecondPart = ac7;
            //math.chain(formulaBracketsFirstPart)
            //.multiply(coilsQuantity)
            //.add(insulationLayerThickness)
            //.multiply(k10_LVradialSize)
            //.add(math.multiply(channelWidth, channelsQuantity))
            //.done();

            return PRO_TRANS_STD_MATH_v5.CMN.RoundWithPrecision_05(formulaSecondPart);
        },

        /**
        * Расчет плотности тока обмотки НН
        *
        * @param {number} lowPhaseCurrent фазный ток НН
        * @param {number} coilSectionLow сечение витка обмотки НН
        * @returns {number}
        */
        currentDensity: (_ctx) =>
            PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(_ctx.BD.phaseCurrentLVW / _ctx.LVW.coilSection, 2),

        /**
       * Расчет высоты обмотки
       *
       * @param {number} foilHeightUserInput высота фольги(UI)
       * @param {number} heightOfEndIsolation высота торцевой изоляции
       * @returns {number}
       */
        windingHeight(_ctx) {
            var foilHeightUserInput = _ctx.LVW.foilHeight;
            var heightOfEndInsulation = _ctx.LVW.heightOfEndInsulation;
            var act1 = 2 * heightOfEndInsulation;
            return act1 + foilHeightUserInput;
        },
    },
    HVW: {
        sumChannels(_ctx) {
            var action1 =
                _ctx.HVW.channelAmongCoils_1 *
                _ctx.HVW.channelAmongCoils_4;
            var action2 =
                _ctx.HVW.channelAmongCoils_2 *
                _ctx.HVW.channelAmongCoils_5;
            var action3 =
                _ctx.HVW.channelAmongCoils_3 *
                _ctx.HVW.channelAmongCoils_6;
            var action4 =
                _ctx.HVW.channelAmongCoils_10 *
                _ctx.HVW.channelAmongCoils_7;
            var action5 =
                _ctx.HVW.channelAmongCoils_11 *
                _ctx.HVW.channelAmongCoils_8;
            var action6 =
                _ctx.HVW.channelAmongCoils_12 *
                _ctx.HVW.channelAmongCoils_9;
            var action7 =
                action1 + action2 + action3 +
                action4 + action5 + action6;
            var action8 = action7 * _ctx.HVW.parallelCoilsQuanity;
            var action9 =
                _ctx.HVW.channelForPBV *
                _ctx.HVW.parallelCoilsQuanity;
            var action10 =
                _ctx.HVW.channelInHalfWinding +
                action9 + action8;
            return action10;
        },
        sumSectionsHeights(_ctx) {
            var result =
                _ctx.HVW.parallelCoilsQuanity *
                _ctx.HVW.sectionsQuantity *
                _ctx.HVW.insulationHeight;
            return result;
        },
        currentDensityPreliminary(_ctx) {
            if (_ctx.BD.windingsMaterialLVW == "Al") {
                return 1.2;
            }
            return 1.8;
        },
        parallelWiresQuantity_Decreaser(parallelWiresQuantity) {
            if (parallelWiresQuantity === 1) {
                return 2;
            }
            if (parallelWiresQuantity > 1) {
                return 3;
            }
            throw new Error('Unknown alg branch');
        },
        channelForPBV_Multipler(parallelWiresQuantity) {
            if (parallelWiresQuantity > 1) {
                return 2;
            }
            else {
                return 1;
            }
        },
        coeffOfTemperature(lowVoltage_windingsMaterial) {
            if (lowVoltage_windingsMaterial == 'Al') {
                return 1.15;
            }
            return 1.145;
        },
        temperatureWindingHeight(compoundUIP, windingGeometricalHeight) {
            return 2 * compoundUIP + windingGeometricalHeight;
        },
        windingHeight(_ctx) {
            return 2 * _ctx.HVW.compound +
                _ctx.HVW.windingGeometricalHeight;
        },

        testVoltage(paramsRow) {
            //var paramsRow = compCtx.getTestVoltageParams(compCtx.getParamValue('BID_UIP_voltagePrimary'));
            return `${paramsRow.workMax}/${paramsRow.varyingForOneMinute}/${paramsRow.PGI}/${paramsRow.SGI}`
        },
        no_windowHeight(HVW_CMP_windingHeight, LVW_CMP_windingHeight, HVW_UIP_airChannel) {
            //var HVW_CMP_windingHeight = compCtx.getParamValue('HVW_CMP_windingHeight');
            //var LVW_CMP_windingHeight = compCtx.getParamValue('LVW_CMP_windingHeight');
            //var HVW_UIP_airChannel = compCtx.getParamValue('HVW_UIP_airChannel');
            var result = 0;

            if (HVW_CMP_windingHeight > LVW_CMP_windingHeight) {
                result = HVW_CMP_windingHeight + HVW_UIP_airChannel;
            }
            else {
                result = LVW_CMP_windingHeight + HVW_UIP_airChannel;
            }
            return result;
        },

        windingElectricalHeight(_ctx) {
            return _ctx.HVW.windingGeometricalHeight -
                _ctx.CONST.k6_windingElectricalHeight;
        },
        radialSizeTotal(_ctx) {
            var action1 = _ctx.HVW.radialSize * _ctx.CONST.k11_HVradialSize;
            var result = PRO_TRANS_STD_MATH_v5.CMN.RoundWithPrecision_05(action1);
            return result;
        },
        insulationHeight(_ctx) {
            return _ctx.HVW.foilHeight + _ctx.CONST.k4_insulationOffset;
        },
        insulationThicknessRecommended(hvw_uip_foilThickness, bid_uip_windingMaterial) {
            switch (true) {
                case
                    bid_uip_windingMaterial === 'Al' &&
                    hvw_uip_foilThickness >= 0.3 && hvw_uip_foilThickness <= 1.2:
                    return 0.036;

                case
                    bid_uip_windingMaterial === 'Al' &&
                    hvw_uip_foilThickness > 1.2:
                    return 0.05;

                case
                    bid_uip_windingMaterial === 'Al' &&
                    hvw_uip_foilThickness < 0.3:
                    return 0.023;

                case
                    bid_uip_windingMaterial === 'Cu' &&
                    hvw_uip_foilThickness >= 0.3 && hvw_uip_foilThickness <= 1.2:
                    return 0.05;

                case
                    bid_uip_windingMaterial === 'Cu' &&
                    hvw_uip_foilThickness > 1.2:
                    return 0.075;

                case
                    bid_uip_windingMaterial === 'Cu' &&
                    hvw_uip_foilThickness < 0.3:
                    return 0.036;

                default: throw new Error('Not supported algorithm branch!');
            }

            throw new Error('Not supported algorithm branch!');
        },

        currentDensity(MEV_CMP_highVoltage_phaseCurrent, CMP_coilSection, UIP_parallelWiresQuantity) {
            var act1 = MEV_CMP_highVoltage_phaseCurrent / CMP_coilSection;
            var resultRaw = act1 / UIP_parallelWiresQuantity;
            //math
            //.chain(MEV_CMP_highVoltage_phaseCurrent)
            //.divide(CMP_coilSection)
            //.divide(UIP_parallelWiresQuantity)
            //.done();

            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(resultRaw, 2);
        },
        coilSection(_ctx) {
            return _ctx.HVW.foilHeight * _ctx.HVW.foilThickness;
        },
        coilsTotal(CMP_turnsOnCoilsDestribution_5, CMP_turnsOnCoilsDestribution_6) {
            return CMP_turnsOnCoilsDestribution_5 +
                CMP_turnsOnCoilsDestribution_6;
        },
        /**
        * Расчет значения "ВН, Количество витков (рекомендованное значение)"
        *
        * @param {number} hv_phaseVoltage - фазное напряжение ВН
        * @param {number} lv_oneCoilEDS - ЭДС одного витка обмотки НН
        * @returns {number}
        */
        coilsQuantitRecommended(hv_phaseVoltage, lv_oneCoilEDS) {
            var resultRaw = hv_phaseVoltage / lv_oneCoilEDS;
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(resultRaw, 1);
        },
        /**
        * Расчет значения "ВН, Регулировочные витки (рекомендованное значение)"
        *
        * @param {number} hv_coilsQuantityRecommended ВН, количество витков рекомендованное
        * @param {number} pbv_proc - ПБВ, процент
        * @returns {number}
        */
        coilsAdjustingRecommended(hv_coilsQuantityRecommended, pbv_proc) {
            var ac1 = pbv_proc * 0.01;
            var resultRaw = hv_coilsQuantityRecommended * ac1;
            //var resultRaw = math.multiply(hv_coilsQuantityRecommended, math.multiply(pbv_proc, 0.01));
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(resultRaw, 2);
        },
        /**
        * Расчет значения "ВН, Количество витков с учетом регулируемых витков"
        *
        * @param {number} hv_ui_coilsQuantity количество витков введённых пользователем
        * @param {number} hv_ui_coilsAdjustingQuantity - количество регулировочных витков введённых пользователем
        * @param {number} pbv_steps - ПБВ, шаги
        * @returns {number}
        */
        coilsQuantitySumWithAdjusting(hv_ui_coilsQuantity, hv_ui_coilsAdjustingQuantity, pbv_steps) {
            var act1 = hv_ui_coilsAdjustingQuantity * pbv_steps;

            var resultRaw = act1 + hv_ui_coilsQuantity;
            //math
            //.chain(hv_ui_coilsAdjustingQuantity)
            //.multiply(pbv_steps)
            //.add(hv_ui_coilsQuantity)
            //.done();
            return resultRaw;
        },
        turnsOnCoilsDestribution_3(hv_ui_sectionsQuantity, turnsOnCoilsDestribution_1, cmp_coilsInSectionQuantity,
            ui_parallelWiresQuantity) {
            var act1 = 1 - turnsOnCoilsDestribution_1 + cmp_coilsInSectionQuantity;
            var bracketsResult = act1
            //math.chain(1)
            //.subtract(turnsOnCoilsDestribution_1)
            //.add(cmp_coilsInSectionQuantity)
            //.done();
            var act2 = hv_ui_sectionsQuantity * bracketsResult * ui_parallelWiresQuantity;
            var resultRaw = act2;
            //math
            //.chain(hv_ui_sectionsQuantity)
            //.multiply(bracketsResult)
            //.multiply(ui_parallelWiresQuantity)
            //.done();

            return Math.round(resultRaw);
        },

        /**
        * Расчет значения "ВН, Количество секций (рекомендованное значение)"
        *
        * @param {number} hv_phaseVoltage ВН, фазное напряжение
        * @param {number} k3_sectionsQuantity - Количество секций, коэффициент
        * @param {number} pbv_steps - ПБВ, шаги
        * @returns {number}
        */
        sectionsQuantityRecommended(hv_phaseVoltage, k3_sectionsQuantity) {
            var resultRaw = hv_phaseVoltage / k3_sectionsQuantity;
            return Math.ceil(resultRaw);
        },
        /**
        * Расчет значения "ВН, Количество витков в секции"
        *
        * @param {number} cmp_coilsQuantitySumWithAdjusting ВН, Количество витков с учетом регулируемых витков
        * @param {number} ui_sectionsQuantity Количество секций (UI)
        * @returns {number}
        */
        coilsInSectionQuantity(cmp_coilsQuantitySumWithAdjusting, ui_sectionsQuantity) {
            var resultRaw = cmp_coilsQuantitySumWithAdjusting / ui_sectionsQuantity;
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(resultRaw, 3);
        },
        /**
        * Расчет значения "ВН, Высота секции 1"
        *
        * Формула работает для любых вариантов значений HVW_UIP_parallelWiresQuantity
        *
        * @param {number} LVW_UIP_foilHeight - высота фольги обмотки НН
        * @param {number} HVW_UIP_parallelWiresQuantity -
        * @param {number} HVW_UIP_sectionsQuantity -
        * @param {number} HVW_UIP_channelForPBV -
        * @returns {number}
        */
        sectionHeight_1(_ctx) {
            var LVW_UIP_foilHeight = _ctx.LVW.foilHeight;
            var HVW_UIP_parallelWiresQuantity = _ctx.HVW.parallelCoilsQuanity;
            var HVW_UIP_sectionsQuantity = _ctx.HVW.sectionsQuantity;
            var HVW_UIP_channelForPBV = _ctx.HVW.channelForPBV;
            var HVW_LCFP_channelForPBV_Multipler = _ctx.HVW.channelForPBV_Multipler;
            var HVW_LCFP_parallelWiresQuantity_Decreaser = _ctx.HVW.parallelWiresQuantity_Decreaser;
            //
            var action1 = HVW_UIP_sectionsQuantity * HVW_UIP_parallelWiresQuantity;
            var action2 = action1 - HVW_LCFP_parallelWiresQuantity_Decreaser;
            var action3 = action2 * 10;
            // скобки сначала
            var bracketsResult = action3;
            //math
            //.chain(HVW_UIP_sectionsQuantity)
            //.multiply(HVW_UIP_parallelWiresQuantity)
            //.subtract(HVW_LCFP_parallelWiresQuantity_Decreaser)
            //.multiply(10) // умножение добавляем вместе с результатом скобок, по логике
            //.done();

            //!? применение мультипликатора канала ПБВ
            var act2_1 = HVW_UIP_channelForPBV * HVW_LCFP_channelForPBV_Multipler;

            var act2 =
                LVW_UIP_foilHeight -
                bracketsResult -
                act2_1;

            var resultRaw =
                act2 /
                HVW_UIP_sectionsQuantity /
                HVW_UIP_parallelWiresQuantity;

            //logMathFunction('_math_calcSectionHeight_1',
            //            {
            //                LVW_UIP_foilHeight: LVW_UIP_foilHeight,
            //                HVW_UIP_parallelWiresQuantity: HVW_UIP_parallelWiresQuantity,
            //                HVW_UIP_sectionsQuantity: HVW_UIP_sectionsQuantity,
            //                HVW_UIP_channelForPBV: HVW_UIP_channelForPBV,
            //                HVW_LCFP_channelForPBV_Multipler: HVW_LCFP_channelForPBV_Multipler,
            //                HVW_LCFP_parallelWiresQuantity_Decreaser: HVW_LCFP_parallelWiresQuantity_Decreaser,
            //            },
            //            math.round(resultRaw, 2)
            //            //,
            //            //{
            //            //    action1: action1,
            //            //    action2: action2,
            //            //    action3: action3,
            //            //    action4: action4,
            //            //}
            //        );

            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(resultRaw, 1);
        },
        windingGeometricalHeight(
            HVW_UIP_parallelWiresQuantity,
            HVW_CMP_insulationHeight,
            HVW_UIP_sectionsQuantity,

            HVW_UIP_channelAmongCoils_1,
            HVW_UIP_channelAmongCoils_2,
            HVW_UIP_channelAmongCoils_3,
            HVW_UIP_channelAmongCoils_4,
            HVW_CMP_channelAmongCoils_5,
            HVW_UIP_channelAmongCoils_6,
            HVW_UIP_channelAmongCoils_7,
            HVW_UIP_channelAmongCoils_8,
            HVW_UIP_channelAmongCoils_9,
            HVW_UIP_channelAmongCoils_10,
            HVW_UIP_channelAmongCoils_11,
            HVW_UIP_channelAmongCoils_12,

            HVW_UIP_channelForPBV,
            HVW_LCFP_channelForPBV_Multipler,
            HVW_UIP_channelInHalfWinding) {
            var act1 = HVW_CMP_insulationHeight * HVW_UIP_sectionsQuantity * HVW_UIP_parallelWiresQuantity;
            var act2 = HVW_UIP_channelAmongCoils_1 * HVW_UIP_channelAmongCoils_4;
            var act3 = HVW_UIP_channelAmongCoils_2 * HVW_CMP_channelAmongCoils_5;
            var act4 = HVW_UIP_channelAmongCoils_3 * HVW_UIP_channelAmongCoils_6;
            var act4_1 = HVW_UIP_channelAmongCoils_10 * HVW_UIP_channelAmongCoils_7;
            var act4_2 = HVW_UIP_channelAmongCoils_11 * HVW_UIP_channelAmongCoils_8;
            var act4_3 = HVW_UIP_channelAmongCoils_12 * HVW_UIP_channelAmongCoils_9;

            var act5 = HVW_UIP_channelForPBV * HVW_LCFP_channelForPBV_Multipler;

            var resultRaw = act1 + act2 + act3 + act4 + act5 + act4_1 + act4_2 + act4_3;
            if (HVW_UIP_parallelWiresQuantity != 1) {
                resultRaw += HVW_UIP_channelInHalfWinding
            }
            return resultRaw;
        },
        radialSize(_ctx) {
            var HVW_CMP_turnsOnCoilsDestribution_1 = _ctx.HVW.turnsOnCoilsDestribution_1;
            var HVW_UIP_foilThickness = _ctx.HVW.foilThickness;
            var HVW_UIP_insulationLayersQuantity = _ctx.HVW.insulationLayersQuantity;
            var HVW_UIP_insulationLayerThickness = _ctx.HVW.insulationLayerThickness;

            var act1 = HVW_UIP_insulationLayersQuantity * HVW_UIP_insulationLayerThickness;
            var act2 = act1 + HVW_UIP_foilThickness;
            var result = act2 * HVW_CMP_turnsOnCoilsDestribution_1;
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(result, 2);

            //var bracketsResult = HVW_CMP_turnsOnCoilsDestribution_1 - 1;
            //var formulaFirstPart = HVW_CMP_turnsOnCoilsDestribution_1 * HVW_UIP_foilThickness;
            //var formulaSecondPart = bracketsResult * HVW_UIP_insulationLayersQuantity * HVW_UIP_insulationLayerThickness;

            //var resultRaw = formulaFirstPart + formulaSecondPart;

            //return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(resultRaw, 2);
        },
        channelAmongCoils(HVW_UIP_parallelWiresQuantity, HVW_UIP_sectionsQuantity) {
            if (HVW_UIP_parallelWiresQuantity == 1) {
                return HVW_UIP_sectionsQuantity - 2;
            }
            else {
                return HVW_UIP_sectionsQuantity * 2 - 4;
            }
        },
        channelAmongCoils_5(
            HVW_CMP_channelAmongCoils,
            HVW_UIP_channelAmongCoils_4,
            HVW_UIP_channelAmongCoils_6,
            HVW_UIP_channelAmongCoils_7,
            HVW_UIP_channelAmongCoils_8,
            HVW_UIP_channelAmongCoils_9,
        ) {
            return HVW_CMP_channelAmongCoils
                - HVW_UIP_channelAmongCoils_4
                - HVW_UIP_channelAmongCoils_6
                - HVW_UIP_channelAmongCoils_7
                - HVW_UIP_channelAmongCoils_8
                - HVW_UIP_channelAmongCoils_9
                ;
        }
    },
    SCP: {
        weightCompound(_ctx) {
            var action1 =
                Math.pow(_ctx.RS.HWV_CMP.outerDiameter, 2) -
                Math.pow(_ctx.RS.HWV_CMP.innerDiameter, 2);
            var action2 =
                action1 * 0.25 * Math.PI *
                _ctx.HVW.windingHeight;
            var action3 =
                Math.pow(_ctx.RS.HWV_CMP.outerDiameterByMetal, 2) -
                Math.pow(_ctx.RS.HWV_CMP.innerDiameterByMetal, 2);
            var action4 =
                action3 * 0.25 * Math.PI *
                _ctx.HVW.sectionsQuantity *
                _ctx.HVW.parallelCoilsQuanity *
                _ctx.HVW.foilHeight;
            var action5 = _ctx.HVW.windingHeight * 6600;
            var action6 = action2 - action4 + action5;
            var action7 = action6 * Math.pow(10, -9) * 1900 * 3;
            return Math.ceil(action7);
        },
        weightIP00(_ctx) {
            var action1 =
                _ctx.SCP.LVW.windingHeight +
                _ctx.SCP.HVW.windingHeight +
                _ctx.MW.CMP.totalSteelWeight +
                _ctx.SCP.weightCompound;
            var action2 = action1 * 1.15;
            return PRO_TRANS_STD_MATH_v5.CMN.RoundWithPrecision_100(action2);
        },
        weightIP21(_ctx) {
            var action1 =
                _ctx.SCP.LVW.windingHeight +
                _ctx.SCP.HVW.windingHeight +
                _ctx.MW.CMP.totalSteelWeight +
                _ctx.SCP.weightCompound;
            var action2 = action1 * 1.26;
            return PRO_TRANS_STD_MATH_v5.CMN.RoundWithPrecision_100(action2);
        },
        weightIP33(_ctx) {
            var action1 =
                _ctx.SCP.LVW.windingHeight +
                _ctx.SCP.HVW.windingHeight +
                _ctx.MW.CMP.totalSteelWeight +
                _ctx.SCP.weightCompound;
            var action2 = action1 * 1.4;
            return PRO_TRANS_STD_MATH_v5.CMN.RoundWithPrecision_100(action2);
        },
        windingHeightLVW(_ctx) {
            var RS_LVW_CMP_innerDiameter = _ctx.RS.LWV_CMP.innerDiameter;
            var RS_LVW_CMP_outerDiameter = _ctx.RS.LWV_CMP.outerDiameter;
            var LVW_UIP_coilsQuantity = _ctx.LVW.coilsQuantity;
            var LVW_materialDensity = _ctx.LVW.materialDensity;
            var LVW_CMP_coilSection = _ctx.LVW.coilSection;

            var action1 = RS_LVW_CMP_innerDiameter + RS_LVW_CMP_outerDiameter;
            var action2 = action1 * Math.pow(10, -6);
            var action3 = 3 * LVW_UIP_coilsQuantity * Math.PI *
                LVW_materialDensity *
                LVW_CMP_coilSection * action2
            var action4 = action3 / 2;
            return Math.round(action4);
        },
        shortCircuitLossesLVW(LVW_CMP_currentDensity, k115,
            SCP_LVW_windingHeight) {
            var resultRaw = k115 *
                LVW_CMP_currentDensity *
                LVW_CMP_currentDensity *
                SCP_LVW_windingHeight;
            return Math.round(resultRaw);
        },
        windingHeightHVW(innerDiameterByMetal, outerDiameterByMetal, CMP_coilsQuantitySumWithAdjusting,
            UIP_parallelWiresQuantity, CMP_coilSection, materialDensity) {
            var action1 = innerDiameterByMetal + outerDiameterByMetal;
            var action2 = action1 * Math.pow(10, -6);
            var action3 = 3 * CMP_coilsQuantitySumWithAdjusting *
                UIP_parallelWiresQuantity *
                materialDensity *
                Math.PI * CMP_coilSection *
                action2;
            var action4 = action3 / 2;
            return Math.round(action4);
        },
        shortCircuitLossesHVW(HVW_CMP_currentDensity, HVW_UIP_coilsQuantity,
            HVW_UIP_parallelWiresQuantity, HVW_CMP_coilSection,
            RS_HWV_CMP_innerDiameterByMetal, RS_HWV_CMP_outerDiameterByMetal,
            HVW_materialDensity, k115) {
            var action1 = RS_HWV_CMP_innerDiameterByMetal + RS_HWV_CMP_outerDiameterByMetal;
            var action2 = action1 * Math.pow(10, -6);
            var action3 = 3 *
                HVW_UIP_coilsQuantity *
                HVW_UIP_parallelWiresQuantity *
                HVW_materialDensity *
                Math.PI *
                HVW_CMP_coilSection * action2;
            var action4 = Math.round(action3 / 2);
            var action5 = k115 *
                HVW_CMP_currentDensity * HVW_CMP_currentDensity *
                action4;
            return Math.round(action5);
        },
        reactive_Ukz(_ctx) {
            var BID_UIP_frequency = _ctx.BD.frequency;
            var BID_UIP_power = _ctx.BD.power;
            var IC_CMP_coefficientRogovskogo = _ctx.IC.coefficientRogovskogo;
            var IC_CMP_windingDiameterAverage = _ctx.IC.windingDiameterAverage;
            var IC_CMP_dispersionChannelWidth = _ctx.IC.dispersionChannelWidth;
            var LVW_UIP_foilHeight = _ctx.LVW.foilHeight;
            var HVW_CMP_windingGeometricalHeight = _ctx.HVW.windingGeometricalHeight;
            var HVW_CMP_oneCoilEDS = _ctx.HVW.oneCoilEDS;
            var k9_dispersionLosses = _ctx.CONST.k9_dispersionLosses;

            var action1 = k9_dispersionLosses * BID_UIP_frequency *
                BID_UIP_power * Math.PI *
                IC_CMP_coefficientRogovskogo *
                IC_CMP_windingDiameterAverage *
                IC_CMP_dispersionChannelWidth *
                Math.pow(10, -4);

            var action2 = LVW_UIP_foilHeight +
                HVW_CMP_windingGeometricalHeight;

            var action3 = 3 * action2 * 0.5 *
                HVW_CMP_oneCoilEDS * HVW_CMP_oneCoilEDS;

            var action4 = action1 / action3;

            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(action4, 2);
        },
        dispersionLosses(SCP_CMP_reactive_Ukz, BID_UIP_power) {
            var x =
                SCP_CMP_reactive_Ukz *
                BID_UIP_power
                * 0.06;
            return Math.ceil(x);
        },
        lvwAdditionalLossesMin(LVW_UIP_coilsQuantity, MEV_CMP_lowVoltage_phaseCurrent,
            MEV_CMP_highVoltage_phaseCurrent, HVW_CMP_coilsQuantitySumWithAdjusting,
            BID_UIP_frequency, LVW_UIP_foilThickness, LVW_CMP_radialSizeWithChannel,
            LVW_CMP_currentDensity, LVW_CMP_coilSection, LVW_UIP_foilHeight, SCP_LCFP_AlCu_temperaturingCoefficient, RS_LWV_CMP_innerDiameter) {
            var wadd2 = 0;

            var wadd2_action1 =
                LVW_UIP_coilsQuantity *
                MEV_CMP_lowVoltage_phaseCurrent;

            var wadd2_action2 =
                HVW_CMP_coilsQuantitySumWithAdjusting *
                MEV_CMP_highVoltage_phaseCurrent;

            var wadd2_action3 = Math.pow(wadd2_action1 / wadd2_action2, 2) / 3;

            var wadd2_action4 =
                0.238 * Math.sqrt(1 / SCP_LCFP_AlCu_temperaturingCoefficient)
                * BID_UIP_frequency
                * MEV_CMP_highVoltage_phaseCurrent
                * HVW_CMP_coilsQuantitySumWithAdjusting;
            var wadd2_action5 = wadd2_action4 * wadd2_action3;

            var wadd2_action6 =
                Math.pow(10, 3) *
                LVW_UIP_foilHeight;

            var wadd2_action7 = wadd2_action5 / wadd2_action6;

            var wadd2_action8 =
                wadd2_action7 * Math.pow(LVW_UIP_foilThickness, 2);

            var wadd2_action9 =
                RS_LWV_CMP_innerDiameter +
                LVW_CMP_radialSizeWithChannel;

            var wadd2_action10 =
                wadd2_action9 *
                Math.PI *
                3 *
                LVW_CMP_currentDensity *
                LVW_UIP_coilsQuantity *
                LVW_CMP_coilSection *
                Math.pow(10, -6);

            var wadd2_action11 = wadd2_action10 * wadd2_action8;

            wadd2 = wadd2_action11;
            return Math.round(wadd2);
        },
        lvwAdditionalLossesMax(LVW_UIP_coilsQuantity, MEV_CMP_lowVoltage_phaseCurrent,
            MEV_CMP_highVoltage_phaseCurrent, HVW_CMP_coilsQuantitySumWithAdjusting,
            BID_UIP_frequency, LVW_UIP_foilThickness, LVW_CMP_radialSizeWithChannel,
            LVW_CMP_currentDensity, LVW_CMP_coilSection, SCP_LCFP_AlCu_temperaturingCoefficient,
            HVW_CMP_windingGeometricalHeight, RS_LWV_CMP_innerDiameter) {
            var wfr_2 = 0;
            var wfr_2_action1 =
                LVW_UIP_coilsQuantity *
                MEV_CMP_lowVoltage_phaseCurrent;

            var wfr_2_action2 =
                HVW_CMP_coilsQuantitySumWithAdjusting *
                MEV_CMP_highVoltage_phaseCurrent;

            var wfr_2_action3 = Math.pow(wfr_2_action1 / wfr_2_action2, 2) / 3;

            var wfr_2_action4 =
                0.238 * Math.sqrt(1 / SCP_LCFP_AlCu_temperaturingCoefficient)
                * BID_UIP_frequency
                * MEV_CMP_highVoltage_phaseCurrent
                * HVW_CMP_coilsQuantitySumWithAdjusting;
            var wfr_2_action5 = wfr_2_action4 * wfr_2_action3;

            var wfr_2_action6 =
                Math.pow(10, 3) *
                HVW_CMP_windingGeometricalHeight;  //? меняем на геометрическую высоту обмотки ВН

            var wfr_2_action7 = wfr_2_action5 / wfr_2_action6;

            var wfr_2_action8 =
                wfr_2_action7 * Math.pow(LVW_UIP_foilThickness, 2);

            var wfr_2_action9 =
                RS_LWV_CMP_innerDiameter +
                LVW_CMP_radialSizeWithChannel;

            var wfr_2_action10 =
                wfr_2_action9 *
                Math.PI *
                3 *
                LVW_CMP_currentDensity *
                LVW_UIP_coilsQuantity *
                LVW_CMP_coilSection *
                Math.pow(10, -6) * 3.5; //? добавляется мультипликатор 3.5

            var wfr_2_action11 = wfr_2_action10 * wfr_2_action8;

            wfr_2 = wfr_2_action11;
            return Math.round(wfr_2);
        },
        lvwAdditionalLosses(lvwAdditionalLossesMin, lvwAdditionalLossesMax) {
            return lvwAdditionalLossesMin + lvwAdditionalLossesMax;
        },
        hvwAdditionalLossesMin(HVW_UIP_coilsQuantity, HVW_CMP_coilsQuantitySumWithAdjusting,
            MEV_CMP_highVoltage_phaseCurrent, BID_UIP_frequency, HVW_CMP_windingGeometricalHeight,
            SCP_LCFP_AlCu_temperaturingCoefficient, HVW_UIP_foilThickness, HVW_CMP_radialSizeTotal,
            HVW_CMP_currentDensity, HVW_CMP_coilSection, HWV_CMP_innerDiameterByMetal) {
            var wadd1 = 0;

            var wadd1_action1 =
                HVW_UIP_coilsQuantity *
                MEV_CMP_highVoltage_phaseCurrent;

            var wadd1_action2 =
                HVW_CMP_coilsQuantitySumWithAdjusting *
                MEV_CMP_highVoltage_phaseCurrent;

            var wadd1_action3 = Math.pow(wadd1_action1 / wadd1_action2, 2) / 3;

            var wadd1_action4 =
                0.238 * Math.sqrt(1 / SCP_LCFP_AlCu_temperaturingCoefficient)
                * BID_UIP_frequency
                * MEV_CMP_highVoltage_phaseCurrent
                * HVW_CMP_coilsQuantitySumWithAdjusting;

            var wadd1_action5 = wadd1_action4 * wadd1_action3;

            var wadd1_action6 =
                Math.pow(10, 3) *
                HVW_CMP_windingGeometricalHeight;

            var wadd1_action7 = wadd1_action5 / wadd1_action6;

            var wadd1_action8 =
                wadd1_action7 * Math.pow(HVW_UIP_foilThickness, 2);

            var wadd1_action9 =
                HWV_CMP_innerDiameterByMetal +
                HVW_CMP_radialSizeTotal;

            var wadd1_action10 =
                wadd1_action9 *
                Math.PI *
                3 *
                HVW_CMP_currentDensity *
                HVW_UIP_coilsQuantity *
                HVW_CMP_coilSection *
                Math.pow(10, -6);

            var wadd1_action11 = wadd1_action10 * wadd1_action8;

            wadd1 = Math.round(wadd1_action11);
            return wadd1;
        },
        hvwAdditionalLossesMax(HVW_UIP_coilsQuantity, HVW_CMP_coilsQuantitySumWithAdjusting,
            MEV_CMP_highVoltage_phaseCurrent, BID_UIP_frequency, HVW_CMP_windingGeometricalHeight,
            SCP_LCFP_AlCu_temperaturingCoefficient, HVW_UIP_foilThickness, HVW_CMP_radialSizeTotal,
            HVW_CMP_currentDensity, HVW_CMP_coilSection, RS_HWV_CMP_innerDiameterByMetal) {
            var wfr_1 = 0;

            var wfr_1_action1 =
                HVW_UIP_coilsQuantity *
                MEV_CMP_highVoltage_phaseCurrent;

            var wfr_1_action2 =
                HVW_CMP_coilsQuantitySumWithAdjusting *
                MEV_CMP_highVoltage_phaseCurrent;

            var wfr_1_action3 = Math.pow(wfr_1_action1 / wfr_1_action2, 2) / 3;

            var wfr_1_action4 =
                0.238 * Math.sqrt(1 / SCP_LCFP_AlCu_temperaturingCoefficient)
                * BID_UIP_frequency
                * MEV_CMP_highVoltage_phaseCurrent
                * HVW_CMP_coilsQuantitySumWithAdjusting;
            var wfr_1_action5 = wfr_1_action4 * wfr_1_action3;

            var wfr_1_action6 =
                Math.pow(10, 3) *
                HVW_CMP_windingGeometricalHeight;

            var wfr_1_action7 = wfr_1_action5 / wfr_1_action6;

            var wfr_1_action8 =
                wfr_1_action7 * Math.pow(HVW_UIP_foilThickness, 2);

            var wfr_1_action9 =
                RS_HWV_CMP_innerDiameterByMetal +
                HVW_CMP_radialSizeTotal;

            var wfr_1_action10 =
                wfr_1_action9 *
                Math.PI *
                3 *
                HVW_CMP_currentDensity *
                HVW_UIP_coilsQuantity *
                HVW_CMP_coilSection *
                Math.pow(10, -6)
                * 2.5;

            var wfr_1_action11 = wfr_1_action10 * wfr_1_action8;
            wfr_1 = Math.round(wfr_1_action11);
            return wfr_1;
        },
        hvwAdditionalLosses(hvwAdditionalLossesMin, hvwAdditionalLossesMax) {
            return hvwAdditionalLossesMin + hvwAdditionalLossesMax;
        },
        shortCircuitLosses(SCP_CMP_lowVoltage_shortCircuitLosses, SCP_CMP_highVoltage_shortCircuitLosses,
            SCP_CMP_additionalLosses, SCP_CMP_dispersionLosses,
            SCP_CMP_lowVoltage_additionalLosses, SCP_CMP_highVoltage_additionalLosses, BID_UIP_power) {
            try {
                var resultRaw =
                    SCP_CMP_lowVoltage_shortCircuitLosses +
                    SCP_CMP_highVoltage_shortCircuitLosses +
                    SCP_CMP_additionalLosses +
                    SCP_CMP_dispersionLosses +
                    SCP_CMP_lowVoltage_additionalLosses +
                    SCP_CMP_highVoltage_additionalLosses;

                if (BID_UIP_power < 1000) {
                    var result = PRO_TRANS_STD_MATH_v5.CMN.RoundWithPrecision_10(resultRaw);
                }
                else {
                    var result = PRO_TRANS_STD_MATH_v5.CMN.RoundWithPrecision_50(resultRaw);
                }
                return result;
            } catch (e) {
                console.log(e);
            }
        },
        active_Ukz(BID_UIP_power, SCP_CMP_shortCircuitLosses) {
            var action1 = 10 * BID_UIP_power;

            var action2 = SCP_CMP_shortCircuitLosses / action1;

            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(action2, 2);
        },
        Ukz(SCP_CMP_active_Ukz, SCP_CMP_reactive_Ukz) {
            var underTheSquareRoot =
                (SCP_CMP_active_Ukz * SCP_CMP_active_Ukz) +
                (SCP_CMP_reactive_Ukz * SCP_CMP_reactive_Ukz);

            var resultRaw = Math.sqrt(underTheSquareRoot);

            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(resultRaw, 2).toFixed(2);
        },
        connectionLosses(MEV_CMP_lowVoltage_phaseCurrent) {
            return Math.round(MEV_CMP_lowVoltage_phaseCurrent);
        },
        ohmicLosess(SCP_CMP_lowVoltage_shortCircuitLosses) {
            return SCP_CMP_lowVoltage_shortCircuitLosses;
        },
        totalLosses(SCP_CMP_LV_ohmicLosess, SCP_CMP_LV_connectionLosses,
            SCP_CMP_lvwAdditionalLossesMin, SCP_CMP_lvwAdditionalLossesMax) {
            return SCP_CMP_LV_ohmicLosess +
                SCP_CMP_LV_connectionLosses +
                SCP_CMP_lvwAdditionalLossesMin +
                SCP_CMP_lvwAdditionalLossesMax;
        },
        coolingArea(LVW_CMP_foilHeightPlus40, LVW_UIP_channelsQuantity,
            LVW_CMP_radialSizeWithChannel, LVW_CMP_lathsWidth,
            LVW_UIP_lathsQuantityInChannel, RS_LWV_CMP_innerDiameter) {
            var action1 =
                RS_LWV_CMP_innerDiameter +
                LVW_CMP_radialSizeWithChannel;

            var action2 = Math.PI * LVW_CMP_foilHeightPlus40 * (LVW_UIP_channelsQuantity * 2 + 2);

            var action3 =
                LVW_CMP_lathsWidth *
                LVW_UIP_lathsQuantityInChannel;

            var action4 = (LVW_UIP_channelsQuantity * 2 + 0.5) * LVW_CMP_foilHeightPlus40;
            var action5 = action1 * action2 - action3 * action4;
            var action6 = action5 * 3 * Math.pow(10, -6);

            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(action6, 2);
        },
        heatWaves(SCP_CMP_totalLosses, SCP_CMP_LV_coolingArea) {
            var result = SCP_CMP_totalLosses / SCP_CMP_LV_coolingArea;
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(result, 2);
        },
        windingOverheating(LVW_CMP_foilHeightPlus40, SCP_CMP_LV_heatWaves) {
            var action1 = 472 - (0.08 * LVW_CMP_foilHeightPlus40);
            var action2 = SCP_CMP_LV_heatWaves / action1;
            var action3 = Math.pow(action2, 0.8) * 80;
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(action3, 1);
        },
    },
    CT: {
        coefTransform(HVW_param, LVW_param) {
            return Number((HVW_param / LVW_param).toFixed(3));
        },
        coefTransformWline(HVW_param, LVW_param, shemeHVW, shemeLVW) {
            var result = PRO_TRANS_STD_MATH_v5.CT.coefTransform(HVW_param, LVW_param);
            if (shemeHVW == "Y") { result *= Math.sqrt(3); }
            if (shemeLVW == "Y") { result /= Math.sqrt(3); }
            return Number(result.toFixed(3));
        },
        deviation(coefVolt, coefСoil) {
            var result = ((coefVolt - coefСoil) * 100 / coefVolt);
            return Number(result.toFixed(3));
        },
        calcVoltAdjustTable(
            voltAdjustTable,
            voltHVW, voltLVW,
            shemeHVW, shemeLVW,
            PBV_steps, PBV_percent,
            coilsAdjustingHVW, coilsQuantityHVW, coilsQuantityLVW, thisPhaseTable) {
            var voltageStep = voltHVW * PBV_percent / 100;
            var maxVoltHVW = voltHVW + voltageStep * PBV_steps;
            var maxCoilsQuantityHVW = coilsQuantityHVW + coilsAdjustingHVW * PBV_steps;
            for (var i = 0; i < (PBV_steps * 2 + 1); i++) {
                var transformCoeffU = PRO_TRANS_STD_MATH_v5.CT.coefTransform(maxVoltHVW, voltLVW);
                var transformCoeffW = PRO_TRANS_STD_MATH_v5.CT.coefTransform(maxCoilsQuantityHVW, coilsQuantityLVW);
                var transformCoeffWLine = PRO_TRANS_STD_MATH_v5.CT.coefTransformWline(maxCoilsQuantityHVW, coilsQuantityLVW, shemeHVW, shemeLVW);
                var deviation = PRO_TRANS_STD_MATH_v5.CT.deviation(transformCoeffU, transformCoeffWLine);
                if (thisPhaseTable) {
                    deviation = PRO_TRANS_STD_MATH_v5.CT.deviation(transformCoeffU, transformCoeffW);
                }

                var row = {
                    positionNumber: `${i + 1}-${i + 2}`,
                    voltageHVW: Number(maxVoltHVW.toFixed(3)),
                    voltageLVW: voltLVW,
                    coilsQuantityHVW: maxCoilsQuantityHVW,
                    coilsQuantityLVW: coilsQuantityLVW,
                    //transformCoeffU: transformCoeffU,
                    //transformCoeffW: transformCoeffW,
                    //transformCoeffWLine: transformCoeffWLine,
                    deviation: deviation,
                };
                voltAdjustTable.push(row);
                maxVoltHVW -= voltageStep;
                maxCoilsQuantityHVW -= coilsAdjustingHVW;
            }
            return voltAdjustTable;
        },
    },
    IC: {
        sigma(_ctx) {
            var action1 =
                _ctx.RS.HWV_CMP.innerDiameterByMetal -
                _ctx.RS.LWV_CMP.outerDiameter;
            var action2 = action1 * 0.5;
            var action3 = action2 +
                _ctx.LVW.radialSizeWithChannel +
                _ctx.HVW.radialSizeTotal;
            var action4 =
                _ctx.LVW.foilHeight +
                _ctx.HVW.windingGeometricalHeight;
            var action5 = action4 * 0.5 * Math.PI;
            var action6 = action3 / action5;
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(action6, 3);
        },
        coefficientRogovskogo(sigma) {
            var action1 = Math.exp(-1 / sigma);
            var action2 = 1 - action1;
            var action3 = sigma * action2;
            var action4 = 1 - action3;
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(action4, 3);
        },
        windingDiameterAverage(RS_LVW_CMP_innerDiameter,
            RS_LVW_CMP_outerDiameter,
            RS_HVW_CMP_innerDiameterByMetal,
            RS_HVW_CMP_outerDiameterByMetal) {
            var action1 = RS_LVW_CMP_innerDiameter +
                RS_LVW_CMP_outerDiameter;
            var action2 = action1 / 2;
            var action3 = RS_HVW_CMP_innerDiameterByMetal +
                RS_HVW_CMP_outerDiameterByMetal;
            var action4 = action3 / 2;
            var action5 = action2 + action4;
            var action6 = action5 / 2;
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(action6, 1);
        },
        dispersionChannelWidth(
            RS_HVW_CMP_innerDiameterByMetal,
            RS_LVW_CMP_outerDiameter,
            HVW_CMP_radialSizeTotal,
            LVW_CMP_radialSizeWithChannel) {
            var action1 = (RS_HVW_CMP_innerDiameterByMetal - RS_LVW_CMP_outerDiameter) / 2;
            var action2 = (HVW_CMP_radialSizeTotal + LVW_CMP_radialSizeWithChannel) / 3;
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(action1 + action2, 2);
        },
    },
    TMP: {
        ohmicLosess(SCP_CMP_LVW_OR_HVW_shortCircuitLosses) {
            return SCP_CMP_LVW_OR_HVW_shortCircuitLosses;
        },
        LVW: {
            connectionLosses(MEV_CMP_lowVoltage_phaseCurrent) {
                return PRO_TRANS_STD_MATH_v5.CMN.RoundWithPrecision_50(MEV_CMP_lowVoltage_phaseCurrent);
            },
            totalLosses(SCP_CMP_LV_ohmicLosess, SCP_CMP_LV_connectionLosses,
                SCP_CMP_lvwAdditionalLossesMin, SCP_CMP_lvwAdditionalLossesMax) {
                return SCP_CMP_LV_ohmicLosess +
                    SCP_CMP_LV_connectionLosses +
                    SCP_CMP_lvwAdditionalLossesMin +
                    SCP_CMP_lvwAdditionalLossesMax;
            },
            coolingArea(LVW_CMP_foilHeightPlus40, LVW_UIP_channelsQuantity,
                LVW_CMP_radialSizeWithChannel, LVW_CMP_lathsWidth,
                LVW_UIP_lathsQuantityInChannel, RS_LWV_CMP_innerDiameter) {
                var action1 =
                    RS_LWV_CMP_innerDiameter +
                    LVW_CMP_radialSizeWithChannel;

                var action2 = Math.PI * LVW_CMP_foilHeightPlus40 * (LVW_UIP_channelsQuantity * 2 + 2);

                var action3 =
                    LVW_CMP_lathsWidth *
                    LVW_UIP_lathsQuantityInChannel;
                if (LVW_UIP_channelsQuantity == 0) {
                    action3 = 1;
                }

                var action4 = (LVW_UIP_channelsQuantity * 2 + 0.5) * LVW_CMP_foilHeightPlus40;
                var action5 = action1 * action2 - action3 * action4;
                var action6 = action5 * 3 * Math.pow(10, -6);

                return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(action6, 2);
            },
            heatWaves(SCP_CMP_totalLosses, SCP_CMP_LV_coolingArea) {
                var result = SCP_CMP_totalLosses / SCP_CMP_LV_coolingArea;
                return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(result, 2);
            },
            windingOverheating(LVW_CMP_foilHeightPlus40, SCP_CMP_LV_heatWaves) {
                var action1 = 472 - (0.08 * LVW_CMP_foilHeightPlus40);
                var action2 = SCP_CMP_LV_heatWaves / action1;
                var action3 = Math.pow(action2, 0.8) * 80;
                return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(action3, 1);
            },
            compoundThicknessAverage(RS_compoundInternal, RS_HVW_compoundExternalRecommended) {
                var r = (RS_compoundInternal + RS_HVW_compoundExternalRecommended) / 4;
                return r;
            },
        },
        HVW: {
            compoundThicknessAverage(RS_compoundInternal, RS_HVW_compoundExternalRecommended) {
                var r = (RS_compoundInternal + RS_HVW_compoundExternalRecommended) / 4;
                return r;
            },
            totalLosses(SCP_CMP_highVoltage_shortCircuitLosses,
                SCP_CMP_hvwAdditionalLossesMin,
                SCP_CMP_hvwAdditionalLossesMax) {
                var r = SCP_CMP_highVoltage_shortCircuitLosses +
                    SCP_CMP_hvwAdditionalLossesMin +
                    SCP_CMP_hvwAdditionalLossesMax
                return r;
            },
            areaRay(RS_HVW_outerDiameter,
                RS_HVW_distanceBetweenAxis,
                HVW_CMP_windingHeight) {
                var action1 =
                    RS_HVW_outerDiameter +
                    RS_HVW_distanceBetweenAxis * 4;
                var action2 = action1 * HVW_CMP_windingHeight * Math.pow(10, -6);
                return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(action2, 2);
            },
            areaConvection(RS_HVW_innerDiameter,
                RS_HVW_outerDiameter,
                HVW_CMP_windingHeight) {
                var action1 = RS_HVW_innerDiameter + RS_HVW_outerDiameter / 3;
                var action2 =
                    action1 * Math.PI *
                    HVW_CMP_windingHeight
                    * 3 * Math.pow(10, -6);
                return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(action2, 2);
            },
            areaCooling(RS_HVW_innerDiameter,
                RS_HVW_outerDiameter,
                HVW_CMP_windingHeight) {
                var action1 = RS_HVW_innerDiameter + RS_HVW_outerDiameter;
                var action2 = action1 * 0.5 * 6 * HVW_CMP_windingHeight *
                    Math.PI * Math.pow(10, -6);
                return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(action2, 2);
            },
            heatWaves(TMP_HVW_totalLosses, TMP_HVW_areaCooling) {
                return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(TMP_HVW_totalLosses / TMP_HVW_areaCooling, 2);
            },
            windingOverheating(TMP_HVW_totalLosses,
                TMP_HVW_lossesWithTemperature80,
                TMP_HVW_heatWaves,
                TMP_HVW_compoundThicknessAverage) {
                var action1 = TMP_HVW_totalLosses / TMP_HVW_lossesWithTemperature80;
                var action1_1 = Math.pow(action1, 0.8) * 80;
                var action2 = TMP_HVW_heatWaves * TMP_HVW_compoundThicknessAverage *
                    2 * Math.pow(10, -3) + action1_1;
                return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(action2, 1);
            },
            temperatureWindingHeight(HVW_UIP_compound, HVW_CMP_windingGeometricalHeight) {
                var r = 2 * HVW_UIP_compound +
                    HVW_CMP_windingGeometricalHeight;
                return r;
            },
            lossesWithTemperature80(HVW_CMP_windingHeight,
                TMP_HVW_areaConvection,
                TMP_HVW_areaRay) {
                var action1 = 700 / HVW_CMP_windingHeight;

                var action1_1 = Math.pow(action1, 0.25)
                var action2 = 495 * action1_1 *
                    TMP_HVW_areaConvection +
                    (900 * TMP_HVW_areaRay);
                return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(action2, 2);
            },
        },
        MW: {
            scatteringLossesOnRod(MW_diameterOfCircumscribedCircle, HVW_CMP_no_windowHeight) {
                var act1 = MW_diameterOfCircumscribedCircle * Math.PI * 3 *
                    HVW_CMP_no_windowHeight;
                var act2 = act1 / 10000 * 6;
                return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(act2, 3);
            },
            scatteringLossesOnYoke(RS_CMP_HVW_distanceBetweenAxis,
                MW_SteelPackets0_widthRecommended,
                MW_diameterOfCircumscribedCircle) {
                var act1 = 2 * RS_CMP_HVW_distanceBetweenAxis +
                    MW_SteelPackets0_widthRecommended;
                var act2 = MW_diameterOfCircumscribedCircle * Math.PI * 2 * act1;
                var act3 = act2 - (Math.pow(MW_diameterOfCircumscribedCircle, 2) * 0.7854);
                var act4 = act3 / 10000 * 12;
                return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(act4, 3);
            },
            magnetTemperature(CI_currentIdlingLosess,
                TMP_MW_scatteringLossesOnYoke,
                scatteringLossesOnRod) {
                var act1 = CI_currentIdlingLosess /
                    (TMP_MW_scatteringLossesOnYoke + scatteringLossesOnRod);
                var act2 = Math.pow(act1, 0.3) * 100;
                return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(act2, 1);
            },
        },
    },
    CI: {
        specificLosess(_ctx) {
            var action1 =
                _ctx.MW.CMP.totalSteelWeight *
                _ctx.CI.techLosessCoeff;
            var action2 = _ctx.CI.currentIdlingLosess / action1;
            return PRO_TRANS_STD_MATH_v5.CMN.RoundWithIndex(action2, 3);
        },
        techLosessCoeff(BID_UIP_power) {
            if (BID_UIP_power <= 100) {
                return 1.2;
            }
            else {
                return 1.15;
            }
        },
        coeff1(BID_UIP_frequency, HVW_CMP_oneCoilEDS, MW_CMP_S_AKT) {
            var action1 = 4.44 *
                BID_UIP_frequency *
                MW_CMP_S_AKT / 10000;

            var action2 = HVW_CMP_oneCoilEDS / action1;
            return action2;
        },
        coeff2(MW_diameterOfHoles,
            HVW_CMP_packetsThickness_0_26mm,
            MW_CMP_S_AKT,
            CI_inductionInMainSection) {
            var action1 = (MW_diameterOfHoles / 1000) / 2;
            var action2 = action1 * 1.785 *
                HVW_CMP_packetsThickness_0_26mm / 1000;
            var action3 = MW_CMP_S_AKT - action2 * 10000;
            var action4 = CI_inductionInMainSection *
                MW_CMP_S_AKT / action3;

            return action4;
        },
        steelMassInHole(MW_diameterOfHoles, HVW_CMP_packetsThickness_0_26mm, MW_CMP_S_AKT) {
            var action1 = (MW_diameterOfHoles / 1000) / 2;
            var action2 = action1 * 1.785 * HVW_CMP_packetsThickness_0_26mm / 1000;
            var action3 = MW_CMP_S_AKT / 10000 - action2;
            var action4 = action3 * (MW_diameterOfHoles / 1000) * 7650;
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(action4, 3);
        },
        steelMassWithoutHole(HVW_CMP_totalSteelWeight, MW_holesQuantity, CI_steelMassInHole) {
            var result = HVW_CMP_totalSteelWeight -
                MW_holesQuantity * CI_steelMassInHole;
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(result, 1);
        },
        currentIdlingLosess(CI_steelMassWithoutHole,
            CI_specificLosessInductionMain,
            MW_holesQuantity,
            CI_steelMassInHole,
            CI_specificLosessInductionHole,
            CI_techLosessCoeff) {
            var action1 =
                CI_steelMassWithoutHole *
                CI_specificLosessInductionMain +
                MW_holesQuantity *
                CI_steelMassInHole *
                CI_specificLosessInductionHole;
            var action2 = CI_techLosessCoeff * action1;
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(action2, 2);
        },
        reactivePowerLosess(CI_steelMassWithoutHole,
            CI_fullMagPowerInductionMain,
            MW_holesQuantity,
            CI_steelMassInHole,
            CI_fullMagPowerInductionHole) {
            var action1 =
                CI_steelMassWithoutHole *
                CI_fullMagPowerInductionMain +
                MW_holesQuantity *
                CI_steelMassInHole *
                CI_fullMagPowerInductionHole;
            var action1 = 1.1 * action1;
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(action1, 2);
        },
        activeCurrentIdling(BID_UIP_power, CI_currentIdlingLosess) {
            var action1 = BID_UIP_power * 1000;
            var action2 = CI_currentIdlingLosess * 100 / action1;
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(action2, 3);
        },
        reactiveCurrentIdling(BID_UIP_power, CI_reactivePowerLosess) {
            var action1 = BID_UIP_power * 1000;
            var action2 = CI_reactivePowerLosess * 100 / action1;
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(action2, 3);
        },
        currentCI(CI_activeCurrentIdling, CI_reactivePowerLosess, techLosessCoeff) {
            var action1 =
                CI_activeCurrentIdling * CI_activeCurrentIdling +
                CI_reactivePowerLosess * CI_reactivePowerLosess;
            var action2 = Math.sqrt(action1) * techLosessCoeff;
            return PRO_TRANS_STD_MATH_v5.CMN.roundMathJS(action2, 3);
        },
    },
    BAK: {
        //logMathFunction('TransformationCoefficients_math_coefficient_2_5',MEV_CMP_highVoltage_phaseVoltage
        //    {
        //        Uf_highVoltage: Uf_highVoltage,
        //        pbv_proc: pbv_proc,
        //        high_voltage_coilsQuantity: high_voltage_coilsQuantity,
        //        reg_coils_vn: reg_coils_vn,
        //        eds_coil_vn: eds_coil_vn,
        //    },
        //    resultRaw,
        //    {
        //        action1: action1,
        //        action2: action2,
        //        action3: action3,
        //        action4: action4,
        //        action5: action5,
        //        action6: action6,
        //    });
    }
};