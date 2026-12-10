import { HttpClient } from "../http/HttpClient.js"
export const getBaseResponse = async (addr, settings, displayErrorModal = false) => {
    try {
        if (settings.headers != undefined) {
            settings.headers = { 'Content-Type': 'application/json' };
        }
        var response = await fetch(addr, settings);
        if (!response.ok) {
            var message = await response.json();
            console.log(response.statusText);
            throw new Error(message);
        }
        var jsonObj = await response.json();
        return jsonObj;
    } catch (error) {
        console.error("Error:", error);
        if (displayErrorModal) {
            Swal.fire({
                icon: "error",
                title: "Ошибка выполнения!",
                html: `<p><b>ERROR:</b> ${error.message}</p>`,
            });
        }
        throw error;
    }
}

export const HttpClientConf = {
    integrationZK_client: new HttpClient(apiResourcesConf.IntegrationZK),
    applicationTables_client: new HttpClient(apiResourcesConf.ApplicationTables),
    integrationZKAddr: apiResourcesConf.IntegrationZK,
    applicationTablesAddr: apiResourcesConf.ApplicationTables,
    async gatFiltredList(tableToBody) {
        try {
            return await this.integrationZK_client.post("/filtred", tableToBody);
        } catch (error) {
            console.error("Error:", error);
            throw error;
        }
    },
    async addTypeParam(typeValueName, name, isInputParam) {
        try {
            return await this.applicationTables_client
                .post(`/type-param?typeValueName=${typeValueName}&name=${name}&isInputParam=${isInputParam}`, {});

            //var response = await fetch(`${this.applicationTablesAddr}/type-param?typeValueName=${typeValueName}&name=${name}&isInputParam=${isInputParam}`, {
            //    method: "POST",
            //    credentials: 'include'
            //});
            //if (!response.ok) {
            //    console.log(await response.json());
            //    throw new Error(response.statusText);
            //}
            //var jsonObj = await response.json();
            //return jsonObj;
        } catch (error) {
            console.error("Error:", error);
            throw error;
        }
    },
    async addParam(typeParamId, value) {
        try {
            return await this.applicationTables_client
                .post(`/param?typeParamId=${typeParamId}&value=${value}`, {});
            //var response = await fetch(`${this.applicationTablesAddr}/param?typeParamId=${typeParamId}&value=${value}`, {
            //    method: "POST",
            //    credentials: 'include'
            //});
            //if (!response.ok) {
            //    console.log(await response.json());
            //    throw new Error(response.statusText);
            //}
            //var jsonObj = await response.json();
            //return jsonObj;
        } catch (error) {
            console.error("Error:", error);
            throw error;
        }
    },
    async addRuleAndConditonToParam(selectParamId, parentParamId) {
        try {
            return await this.applicationTables_client
                .post(`/rule-to-param?selectParamId=${selectParamId}&parentParamId=${parentParamId}`, {});
            //var response = await fetch(`${this.applicationTablesAddr}/rule-to-param?selectParamId=${selectParamId}&parentParamId=${parentParamId}`, {
            //    method: "POST",
            //    credentials: 'include'
            //});
            //if (!response.ok) {
            //    console.log(await response.json());
            //    throw new Error(response.statusText);
            //}
            //var jsonObj = await response.json();
            //return jsonObj;
        } catch (error) {
            console.error("Error:", error);
            throw error;
        }
    },
    async addParamsAndRule(typeParamId, parentParamId, value) {
        try {
            return await this.applicationTables_client
                .post(`/param-rule?typeParamId=${typeParamId}&parentParamId=${parentParamId}`, value);
            //var response = await fetch(`${this.applicationTablesAddr}/param-rule?typeParamId=${typeParamId}&parentParamId=${parentParamId}`, {
            //    method: "POST",
            //    credentials: 'include',
            //    body: JSON.stringify(value),
            //});
            //if (!response.ok) {
            //    console.log(await response.json());
            //    throw new Error(response.statusText);
            //}
            //var jsonObj = await response.json();
            //return jsonObj;
        } catch (error) {
            console.error("Error:", error);
            throw error;
        }
    },
    async getAnyOV(numberOV) {
        try {
            var response = await fetch(`${this.integrationZKAddr}/any?numberOV=${numberOV}`, {
                method: "GET",
                credentials: 'include'
            });
            if (!response.ok) {
                console.log(await response.json())
                throw new Error(response.statusText);
            }
            var jsonObj = await response.json();
            return jsonObj;
        } catch (error) {
            console.error("Error:", error);
            throw error;
        }
    },
    OptionsConstructor: {
        optionsConstructor_client: new HttpClient(apiResourcesConf.OptionsConstructor),
        baseAddr: apiResourcesConf.OptionsConstructor,
        async addOptionName(name, optionTypeId) {
            return await this.optionsConstructor_client.post(`/option-name?name=${name}&optionTypeId=${optionTypeId}`);
        },
        async addOptionType(name) {
            return await this.optionsConstructor_client.post(`/option-type?name=${name}`);
        },
        async addOptionZip(zip, optionNameId) {
            return await this.optionsConstructor_client.post(`/option-zip?optionNameId=${optionNameId}`, zip);
        },
        async addMaterial(material) {
            return await this.optionsConstructor_client.post(`/material`, material);

        },
        async addMaterialToColection(colection, materialId, zipId) {
            return await this.optionsConstructor_client.post(`/material-colection?materialId=${materialId}&zipId=${zipId}`, colection);
        },
        async updateOptionZip(data, id) {
            try {
                var response = await fetch(`${this.baseAddr}/option-zip?id=${id}`, {
                    method: "PUT",
                    credentials: 'include',
                    body: JSON.stringify(data),
                });
                if (!response.ok) {
                    console.log(await response.json());
                    throw new Error(response.statusText);
                }
                var jsonObj = await response.json();
                return jsonObj;
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
        async deleteOptionZip(id) {
            try {
                var response = await fetch(`${this.baseAddr}/option-zip?id=${id}`, {
                    method: "DELETE",
                    credentials: 'include'
                });
                if (!response.ok) { throw new Error(response.statusText); }
                var serverResponse = await response.json();
                return serverResponse;
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
        async addConfigurationShort(confBaseParam, optionZipId, addOrEx) {
            return await this.optionsConstructor_client.post(`/configuration-short?optionZipId=${optionZipId}&addOrEx=${addOrEx}`, confBaseParam);
        },
        async deleteConfiguration(id) {
            try {
                var response = await fetch(`${this.baseAddr}/possible-conf?id=${id}`, {
                    method: "DELETE",
                    credentials: 'include'
                });
                if (!response.ok) { throw new Error(response.statusText); }
                var serverResponse = await response.json();
                return serverResponse;
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
        async getConfByCategory(confBaseParam) {
            try {
                return await this.optionsConstructor_client.post("/conf-category", confBaseParam);
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
        async getConfByProductName(numberOV) {
            try {
                var response = await fetch(`${this.baseAddr}/conf-crm?numberOV=${numberOV}`, {
                    method: "GET",
                    credentials: 'include'
                });
                if (!response.ok) {
                    console.log(await response.json())
                    throw new Error(response.statusText);
                }
                var jsonObj = await response.json();
                return jsonObj;
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
    },
    IntegrationResponse: {
        test1: "http://57-reports-1:1310/spp-api/v1/module/dry-trans-price-list/get-price-by-designation?designation=1%D0%AD%D0%A2.674.144.231-15.5&package=100000000",
        test2: "http://57-reports-1:1310/spp-api/v1/module/dry-trans-price-list/get-price-by-designation",
        baseAddrCalc: apiResourcesConf.IntegrationCalc,
        baseUnifiedPriceBaseApiUrl: 'https://protrans.svelnet.com/old-price',
        async checkZip(numberZip) {
            try {
                var response = await fetch(`https://spp-intgr-api.svelnet.com/xml-storage/items-info/items-by-designation-mask?designationPart=${numberZip}`, {
                    method: "GET",
                    credentials: 'include'
                });
                if (!response.ok) {
                    var message = await response.json();
                    console.log(response.statusText);
                    throw new Error(message);
                }
                var jsonObj = await response.json();
                return jsonObj;
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
        async getPriceAny(numberZip) {
            try {
                var response = await fetch(this.baseAddrCalc + `/manufactured-prices?designation=${numberZip}`, {
                    method: "GET",
                    credentials: 'include'
                });
                if (!response.ok) {
                    switch (response.status) {
                        case 404:
                            console.warn(`В прайсе нет цены по обозначению ${numberZip}`);
                            break;
                        default:
                            console.error(response.statusText);
                            console.error(response);
                            break;
                    }
                    return 0;
                    //throw new Error(message);
                }
                var jsonObj = await response.json();
                return jsonObj == null ? 0 : jsonObj.ofkPrice;
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
        async addNewZipPriceAny(data) {
            try {
                var response = await fetch(this.baseAddrCalc + `/tasks/create-pro-trans`, {
                    method: "POST",
                    credentials: 'include',
                    mode: 'cors',
                    body: JSON.stringify(data),
                });
                if (!response.ok) {
                    var message = await response.json();
                    console.log(response.statusText);
                    throw new Error(message);
                }
                var jsonObj = await response.json();
                return jsonObj;
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
        async getPriceByDesignation(designation, packageType) {
            return getBaseResponse(`${this.baseUnifiedPriceBaseApiUrl}/spp-api/v1/module/dry-trans-price-list/get-price-by-designation?designation=${designation}&package=${packageType}`, {
                method: "GET",
                credentials: 'include'
                //body: JSON.stringify(material),
            });
        },
        async getPriceBySpecification(queryData) {
            return getBaseResponse(`${this.baseUnifiedPriceBaseApiUrl}/spp-api/v1/module/dry-trans-price-list/get-price-by-params?${queryData.slice(0, -1)}`, {
                method: "GET",
                credentials: 'include'
                //body: JSON.stringify(material),
            });
        },
    },
    AddDirs: {
        applicationTablesAddr: apiResourcesConf.ApplicationTables,
        async addParamsAndRule(rules) {
            try {
                var response = await fetch(`${this.applicationTablesAddr}/dir-rule`, {
                    method: "POST",
                    credentials: 'include',
                    body: JSON.stringify(rules),
                });
                if (!response.ok) {
                    console.log(await response.json());
                    throw new Error(response.statusText);
                }
                var jsonObj = await response.json();
                return jsonObj;
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
    },
}