const EVENTS_ROUTES = {
    input_params_changed: 'pro-trans.comp-ctx.input-params-changed',
    comp_params_changed: 'pro-trans.comp-ctx.comp-params-changed',
    comp_param_error: 'pro-trans.comp-ctx.parameter-computation-error',
}

const COMP_CTX_EVENTS_SVC = {
    routes: {
        mw_packetWidthRecommendedChanged: 'pro-trans.comp-ctx.mw.packet-width-rec-changed',
        mw_packetThiknessChanged: 'pro-trans.comp-ctx.mw.packet-thikness-changed',
    },
    events: {
        magnetWirePacketWidthRecommendedChanged: (packetNumber, widthValue) => new CustomEvent(COMP_CTX_EVENTS_SVC.routes.mw_packetWidthRecommendedChanged, {
            detail: {
                packetNumber: packetNumber,
                widthValue: widthValue
            }
        }),
        magnetWirePacketThiknessChanged: (packetNumber, thiknessValue) => new CustomEvent(COMP_CTX_EVENTS_SVC.routes.mw_packetThiknessChanged, {
            detail: {
                packetNumber: packetNumber,
                thiknessValue: thiknessValue
            }
        }),
        magnetWireInputParamsChanged: (paramsChangedData) => new CustomEvent(COMP_CTX_EVENTS_SVC.eventNameBase + '.mw.input-params-changed', {
            detail: {
                paramsChangedData: paramsChangedData
            }
        }),
    },
    emitter: {
        //!? должно триггерится после изменения UIP параметра(большинство параметров из первого блока попадают под это событие, есть исключения)
        //!? сообщает контексту что внешний клиентский код изменил параметр
        //!? направляет слушателю в контексте измененное значение параметра, чтобы он был применен, и далее выполнен пересчет пула требуемых значений
        inputParamsChanged: (paramsChanged, blocksToCompute) => {
            window.dispatchEvent(new CustomEvent('pro-trans.comp-ctx.input-params-changed', {
                detail: {
                    paramsChangedData: paramsChanged,
                    blocksToCompute: blocksToCompute
                }
            }));
        },
        packetWidthRecommendedChanged: (packetNumber, packetWidth) => {
            window.dispatchEvent(COMP_CTX_EVENTS_SVC.events.magnetWirePacketWidthRecommendedChanged(packetNumber, packetWidth));
        },
        packetThiknessChanged: (packetNumber, thiknessValue) => {
            window.dispatchEvent(COMP_CTX_EVENTS_SVC.events.magnetWirePacketThiknessChanged(packetNumber, thiknessValue));
        },
        computedParamsChanged: (paramsChangedData) => {
            window.dispatchEvent(new CustomEvent('pro-trans.comp-ctx.comp-params-changed', {
                detail: {
                    paramsChangedData: paramsChangedData
                }
            }));
        },
        //TODO: подумать как разделить сервисный слой и ошибки от событий БЛ контекста расчета
        pramComputaionErrorRaised: (paramContext) => {
            window.dispatchEvent(new CustomEvent(EVENTS_ROUTES.comp_param_error, {
                detail: {
                    paramContext: paramContext
                }
            }));
        },
    },
    listener: {
        onInputParamsChanged: (eventHandler) => {
            window.addEventListener(EVENTS_ROUTES.input_params_changed, (event) => {
                eventHandler(event.detail.paramsChangedData, event.detail.blocksToCompute);
            });
        },
        onPramComputaionErrorRaised: (paramErrorHandler) => {
            window.addEventListener(EVENTS_ROUTES.comp_param_error, (event) => {
                paramErrorHandler(event.detail.paramContext);
            });
        },
        onpacketWidthRecommendedChanged: () => {
            window.addEventListener(COMP_CTX_EVENTS_SVC.routes.mw_packetWidthRecommendedChanged, (event) => {
                //? переместить логику в контекст
                ProTransCompCtx.MW_SteelPacketsSet[event.detail.packetNumber - 1].packetWidth_rec = event.detail.widthValue;
                ProTransCompCtx.compute_dataFrame_special_MW_recompute_2();
            });
        },
        onMagnetWirePacketThiknessChanged: () => {
            window.addEventListener(COMP_CTX_EVENTS_SVC.routes.mw_packetThiknessChanged, (event) => {
                //? переместить логику в контекст
                ProTransCompCtx.MW_SteelPacketsSet[event.detail.packetNumber - 1].packetThicknessUserInput = event.detail.thiknessValue;
                ProTransCompCtx.compute_dataFrame_special_MW_PacketThiknessUserChanged();
            });
        },
    }
};