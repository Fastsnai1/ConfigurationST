"use strict"

const getFetchResponse = async (addr, settings, displayErrorModal = false) => {
    try {
        var response = await fetch(addr, settings);
        if (!response.ok) {
            console.log(await response.json());
            throw new Error(response.statusText);
        }
        return await response.json();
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

window.HTTP_CLIENT = {
    confirmDeletionModal: async (nameElement) => {
        var result = await Swal.fire({
            title: `ВЫ УВЕРЕНЫ?`,
            icon: "question",
            text: `Удалить ${nameElement}?`,
            showConfirmButton: false,
            showDenyButton: true,
            showCancelButton: true,
            cancelButtonText: "Отмена",
            denyButtonText: `Удалить`
        })
        return result.isDenied;
    },
    getFetchResponse: async (addr, settings, displayErrorModal = false) => {
        try {
            var response = await fetch(addr, settings);
            if (!response.ok) {
                var massageRespose = await response.json();
                console.log("massage: ", massageRespose);
                throw new Error(massageRespose);
            }
            var result = await response.json();
            return result;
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
    },
    //[Obsolete] - логика перенесена в типизированный клиент PartialPagesClient
    PAGES: {
        baseAddr: '/partial-page/',
        async getPageHtml(pageCode) {
            var response = await fetch(this.baseAddr + pageCode);
            var serverResponseHtml = await response.text();
            return serverResponseHtml;
        },
    },
    IDENTITY: {
        baseUsersAndRoles: window.apiResources.UsersAndRoles,
        //[Obsolete] это свойство находится в новом клиенте UserIdentityClient
        // baseNtlmAddr: apiResources.IdentityNtlm,
        //[Obsolete] этот метод находится в клиенте UserIdentityClient
        // domainSignInProTrans: async function () {
        //     var response2 = await fetch(this.baseNtlmAddr + '/user-sign-in', {
        //         credentials: 'include'
        //     });
        //     var user = await response2.json();
        //     //[Obsolete] Сейчас correntUser хранится в UserIdentityStore.CurrentUser
        //     window.correntUser = user;
        //     return user;
        // },
        //[Obsolete] этот метод находится в клиенте UsersClient
        // getSystemUsers: async function () {
        //     var response2 = await fetch(this.baseUsersAndRoles + '/system-users', {
        //         credentials: 'include'
        //     });
        //     var user = await response2.json();
        //     return user;
        // },
        //[Obsolete] этот метод находится в клиенте UsersClient
        // getSystemRoles: async function () {
        //     var response2 = await fetch(this.baseUsersAndRoles + '/system-roles', {
        //         credentials: 'include'
        //     });
        //     var user = await response2.json();
        //     return user;
        // },
        //[Obsolete] этот метод находится в клиенте UsersClient, имя метода getRoleUsers
        // getUsersInRole: async function (role) {
        //     var response2 = await fetch(this.baseUsersAndRoles + `/system-users-in-role?role=${role}`, {
        //         credentials: 'include'
        //     });
        //     var user = await response2.json();
        //     return user;
        // },
        //[Obsolete] этот метод находится в клиенте UsersClient, имя метода geUserRoles
        // getRulesInUser: async function (userId) {
        //     var response2 = await fetch(this.baseUsersAndRoles + `/system-role-in-user?userId=${userId}`, {
        //         credentials: 'include'
        //     });
        //     var user = await response2.json();
        //     return user;
        // },
        async asignUserToRole(userId, roleToAsign) {
            try {
                var response = await fetch(this.baseUsersAndRoles + `/asign-role?userId=${userId}&roleToAsign=${roleToAsign}`, {
                    headers: {
                        'Content-Type': 'application/json'
                    }, method: "POST",
                    credentials: 'include'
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
        async removeRoleToUser(userId, roleToAsign) {
            try {
                var response = await fetch(`${this.baseUsersAndRoles}/remove-role?userId=${userId}&roleToAsign=${roleToAsign}`, {
                    method: "DELETE",
                    credentials: 'include'
                });
                if (!response.ok) { throw new Error(response.statusText); }
                var serverResponse = await response.text();
                return serverResponse;
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
    },
    CRM_REQUESTS: {
        baseAddr: window.apiResources.CrmRequests,
        baseProcessAddr: window.apiResources.CrmRequestsProcess,
        baseTableTS_ZKAddr: "http://web63test:8080/RoutingService",
        //[Obsolete] Перенесено в CrmRequestsClient
        // async changeStatus(requestId, stateFk, objToSend, idEngineer) {
        //     //определяем адрес на основании устанавливаемого статуса
        //     var addr = this.baseProcessAddr + `/${requestId}/change-status?stateFk=${stateFk}&idEngineer=${idEngineer ?? ""}`;
        //     //формируем базовые настройки запроса
        //     var requestSettings = {
        //         method: "PUT",
        //         headers: {
        //             'Content-Type': 'application/json-patch+json'
        //         },
        //         credentials: 'include'
        //     };
        //     //добавляем в тело запроса объект, если вызывающий код его направил
        //     if (objToSend != null) { requestSettings.body = JSON.stringify(objToSend) }
        //     return await HTTP_CLIENT.getFetchResponse(addr, requestSettings, true);
        // },
        //[Obsolete] Перенесено в CrmRequestsClient.getByCreatedAtRange
        // async getByCreatedAtRange(createdAtFrom, createdAtTo) {
        //     return getFetchResponse(this.baseAddr + `/by-created-at-range?createdAtFrom=${createdAtFrom}&createdAtTo=${createdAtTo}`, {
        //         method: "GET",
        //         credentials: 'include'
        //     });
        // },
        async addCompResult(idCrm, idCompResult) {
            try {
                var response = await fetch(this.baseProcessAddr + `/addCompResult?idCrm=${idCrm}&idCompResult=${idCompResult}`, {
                    method: "PUT",
                    headers: {
                        'Content-Type': 'application/json-patch+json'
                    },
                    credentials: 'include'
                });
                if (!response.ok) {
                    const errorBody = await response.text();
                    console.log(errorBody || response.statusText);
                    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
                }
                const text = await response.text();
                if (!text || !text.trim()) {
                    return null;
                }
                var jsonObj = JSON.parse(text);
                return jsonObj;
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
        //[Obsolete] Перенесено в SvelBusToZakazchikClient.sendTechSpecificationToZK
        // async postTsToZK(techSpec) {
        //     try {
        //         var response = await fetch(this.baseTableTS_ZKAddr + "/put/techspecdto", {
        //             method: "POST",
        //             headers: {
        //                 'Content-Type': 'application/json'
        //             }, credentials: 'include',
        //             body: JSON.stringify(techSpec),
        //         });
        //         if (!response.ok) {
        //             console.log(await response.json());
        //             throw new Error(response.statusText);
        //         }
        //         var jsonObj = await response.json();
        //         return jsonObj;
        //     } catch (error) {
        //         console.error("Error:", error);
        //         throw error;
        //     }
        // },
        //[Obsolete] Эта история вобще отбой
        // - если нужно что-то сохранить в БД после получения ответа от интеграции Шина-Заказчик - делай это на сервере, в атомарной операции,
        //   а не на клиенте.
        //   Метод ниже в рамках клиентского UI и БЛ - гарантированное неконсистентное состояние интегрированных систем при ошибках в вызывающем коде
        // async postTsToZK_Back(techSpec) {
        //     try {
        //         var response = await fetch(this.baseAddr + `/tech-spec-zk`, {
        //             method: "POST",
        //             headers: {
        //                 'Content-Type': 'application/json'
        //             }, credentials: 'include',
        //             body: JSON.stringify(techSpec),
        //         });
        //         if (!response.ok) {
        //             console.log(await response.json());
        //             throw new Error(response.statusText);
        //         }
        //         var jsonObj = await response.json();
        //         return jsonObj;
        //     } catch (error) {
        //         console.error("Error:", error);
        //         throw error;
        //     }
        // },
    },
    PRO_TRANS_DIRS: {
        baseAddr: window.apiResources.Directories,
        async getAllDirectories() {
            return getFetchResponse(this.baseAddr, {
                method: "GET",
                credentials: 'include'
            });
        },
        async addImbase() {
            try {
                var response = await fetch(this.baseAddr, {
                    method: "POST",
                    headers: {
                        'Content-Type': 'application/json'
                    }, credentials: 'include'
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
        async addRowTablePlate(formTable, typeName) {
            try {
                var response = await fetch(`${this.baseAddr}/dir-entry?typeName=${typeName}`, {
                    method: "POST",
                    headers: {
                        'Content-Type': 'application/json'
                    }, credentials: 'include',
                    body: JSON.stringify(formTable),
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
        async deleteRowTable(id, typeName) {
            try {
                var response = await fetch(`${this.baseAddr}/dir-entry-${id}?typeName=${typeName}`, {
                    method: "DELETE",
                    credentials: 'include'
                });
                if (!response.ok) { throw new Error(response.statusText); }
                var serverResponse = await response.text();
                return serverResponse;
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
        async updateRowTable(formTable, typeName) {
            try {
                var response = await fetch(`${this.baseAddr}/dir-entry?typeName=${typeName}`, {
                    method: "PUT",
                    headers: {
                        'Content-Type': 'application/json-patch+json'
                    },
                    credentials: 'include',
                    body: JSON.stringify(formTable),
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
    COMP_RESULT: {
        //CompResult_client: new HttpClientAbs(apiResources.CompResult),
        baseAddr: window.apiResources.CompResult,
        //#region BASE METHODS
        async getById(id) {
            try {
                var response = await fetch(`${this.baseAddr}/${id}`, {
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
        async getAll() {
            try {
                var response = await fetch(this.baseAddr + '/all', {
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
        async add(compResult) {
            try {
                var response = await fetch(this.baseAddr, {
                    method: "POST",
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    credentials: 'include',
                    body: JSON.stringify(compResult),
                });
                if (!response.ok) {
                    var massageRespose = await response.json();
                    console.log("massage: ", massageRespose);
                    throw new Error(massageRespose);
                }
                var jsonObj = await response.json();
                return jsonObj;
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
        async update(compResult) {
            try {
                var response = await fetch(this.baseAddr, {
                    method: "PUT",
                    headers: {
                        'Content-Type': 'application/json-patch+json'
                    },
                    credentials: 'include',
                    body: JSON.stringify(compResult),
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
        async delete(id) {
            try {
                var response = await fetch(`${this.baseAddr}/${id}`, {
                    method: "DELETE",
                    credentials: 'include'
                });
                if (!response.ok) { throw new Error(response.statusText); }
                var serverResponse = await response.text();
                return serverResponse;
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
        async getDefault() {
            try {
                var response = await fetch(this.baseAddr + '/default', {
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
        //#endregion BASE METHODS

        //#region CACHING METHODS

        async saveInCache(compResult) {
            var response = await fetch(this.baseAddr + '/save-in-cache', {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                }, credentials: 'include',
                body: JSON.stringify(compResult),
            });
            var serverResponse = await response.text();
            return serverResponse;
        },

        //#endregion CACHING METHODS
    },
    SERIES: {
        baseAddr: window.apiResources.SeriesTransformer,

        async addSeries(seriesParams) {
            try {
                var response = await fetch(this.baseAddr + '/add-series', {
                    method: "POST",
                    headers: {
                        'Content-Type': 'application/json'
                    }, credentials: 'include',
                    body: JSON.stringify(seriesParams),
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
        async addTransformerToSeries(compResult) {
            try {
                var response = await fetch(this.baseAddr + '/transformer-to-series', {
                    method: "POST",
                    headers: {
                        'Content-Type': 'application/json'
                    }, credentials: 'include',
                    body: JSON.stringify(compResult),
                });
                if (!response.ok) {
                    var r = await response.json();
                    console.log(r);
                    if (r.ErrorMessage.includes("Sequence contains no elements")) {
                        ToastrMsgService.trigger_Err('Подходящаей серии не существует!', r.ErrorMessage);
                    }
                    else {
                        ToastrMsgService.trigger_Err('Трансформатор должен быть уникален в рамках серии!', r.ErrorMessage);
                    }

                    throw new Error(response.statusText);
                }
                var jsonObj = await response.json();
                return jsonObj;
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
        async getAllTransformers() {
            try {
                var response = await fetch(this.baseAddr + '/all-transformers', {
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
        async getOneSeriesTransformers(id) {
            try {
                var response = await fetch(`${this.baseAddr}/series-${id}`, {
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

        async getAllSeries() {
            try {
                var response = await fetch(this.baseAddr + '/all-series', {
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
        async deleteTransformer(id) {
            try {
                var response = await fetch(`${this.baseAddr}/${id}`, {
                    method: "DELETE",
                    credentials: 'include'
                });
                if (!response.ok) { throw new Error(response.statusText); }
                var serverResponse = await response.text();
                return serverResponse;
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
    },
    OUT_DOCS: {
        baseAddr: window.apiResources.OutputDocs,
        async getCompDataSheetPrintView(compResult) {
            var js = JSON.stringify(compResult);
            try {
                var response = await fetch("/print-view", {
                    headers: {
                        'Content-Type': 'application/json'
                    }, method: "POST",
                    body: js,
                });
                if (!response.ok) {
                    console.log(response);
                    console.log(await response.text());
                    throw new Error(response.statusText);
                }
                var printViewHtml = await response.text();
                return printViewHtml;
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
        async getCuttingMapPrintView(compResult) {
            var js = JSON.stringify(compResult);
            try {
                var response = await fetch("/print-view-cutting-map", {
                    headers: {
                        'Content-Type': 'application/json'
                    }, method: "POST",
                    body: js,
                });
                if (!response.ok) {
                    console.log(response);
                    console.log(await response.text());
                    throw new Error(response.statusText);
                }
                var printViewHtml = await response.text();
                return printViewHtml;
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
        async getCompDataSheetWord(compResult) {
            try {
                compResult.TMP_HVW.windingOverheating = Math.ceil(compResult.TMP_HVW.windingOverheating);
                compResult.TMP_MW.magnetTemperature = Math.ceil(compResult.TMP_MW.magnetTemperature);
                var response = await fetch(this.baseAddr + "/word", {
                    method: "POST",
                    headers: {
                        'Content-Type': 'application/json'
                    }, credentials: 'include',
                    body: JSON.stringify(compResult),
                });
                //TODO: доработать серверную часть по кодам возврата и моделям ответов, деталей писать не буду, поясню устно
                //TODO: убрать нативные алерты js - взамен сделать модальные окна на sweet alert(либа уже подключена, нужно методы вызвать)
                if (!response.ok) {
                    console.log(await response.text());
                    alert('Шаблон word для такого типа расчёта не найден! Отправьте его в отдел разработки.');
                    throw new Error(response.statusText);
                }
                var blob = await response.blob({
                    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                });
                var url = window.URL.createObjectURL(blob);
                var a = document.createElement('a');
                a.style.display = 'none';
                a.href = url;
                // the filename you want
                a.download = 'Расчётная_записка.docx';
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(url);
                // or you know, something with better UX...
                //alert('your file has downloaded!');
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
        async getDefaultExcel(typeCode) {
            try {
                var calcTypeCode = typeCode ?? window.ProTransCompCtx_v5?.COMP_TYPE?.typeCode ?? '';
                var response = await fetch(this.baseAddr + '/default-excel?typeCode=' + encodeURIComponent(calcTypeCode), {
                    method: "GET",
                    credentials: 'include'
                });
                if (!response.ok) {
                    console.log(await response.json());
                    alert(`Ошибка получения файла шаблонов!`);
                    throw new Error(response.statusText);
                }
                return await response.blob({
                    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                });
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
        async downloadApiDocument2(response, docName) {
            var blob = await response.blob({
                type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            });
            var url = window.URL.createObjectURL(blob);
            var a = document.createElement('a');
            a.style.display = 'none';
            a.href = url;
            // the filename you want
            a.download = `${docName}.docx`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
        },
        //[Obsolete] Перенесено в docs-output-client.js
        // async getNewCrmRequestWord(crmRequestId) {
        //     try {
        //         var response = await fetch(this.baseAddr + `/crm-request-word?crmRequestId=${crmRequestId}`, {
        //             method: "POST",
        //             headers: {
        //                 'Content-Type': 'application/json'
        //             }, credentials: 'include'
        //             //body: JSON.stringify(compResult),
        //         });
        //         if (!response.ok) {
        //             console.log(await response.text());
        //             throw new Error(response.statusText);
        //         }
        //         await HTTP_CLIENT.OUT_DOCS.downloadApiDocument2(response, "Новая_заявка");
        //     } catch (error) {
        //         console.error("Error:", error);
        //         throw error;
        //     }
        // },
        //[Obsolete] Перенесено в DocsOutputClient.getTechnicalSpecificationWord
        // async getTechnicalSpecificationWord(techSpec, crmRequestId) {
        //     try {
        //         techSpec
        //         var response = await fetch(this.baseAddr + `/technical-specification?crmRequestId=${crmRequestId}`, {
        //             method: "POST",
        //             credentials: 'include',
        //             headers: {
        //                 'Content-Type': 'application/json'
        //             }, body: JSON.stringify(techSpec),
        //         });
        //         if (!response.ok) {
        //             console.log(await response.text());
        //             throw new Error(response.statusText);
        //         }
        //         await HTTP_CLIENT.OUT_DOCS.downloadApiDocument2(response, "Тех-Спецификация");
        //     } catch (error) {
        //         console.error("Error:", error);
        //         throw error;
        //     }
        // },
        //[Obsolete] Перенесено в DocsOutputClient.getTechSpecApl1Response
        // async getTechSpecApli1Word(crmRequestId) {
        //     try {
        //         var response = await fetch(this.baseAddr + `/tech-spec-apli-1?crmRequestId=${crmRequestId}`, {
        //             method: "POST",
        //             headers: {
        //                 'Content-Type': 'application/json'
        //             }, credentials: 'include'
        //             //body: JSON.stringify(techSpec),
        //         });
        //         if (!response.ok) {
        //             console.log(await response.text());
        //             throw new Error(response.statusText);
        //         }
        //         await HTTP_CLIENT.OUT_DOCS.downloadApiDocument2(response, "Приложение_1");
        //     } catch (error) {
        //         console.error("Error:", error);
        //         throw error;
        //     }
        // },
        //[Obsolete] Перенесено в DocsOutputClient.getCompSheetCrmWordResponse
        // async getCompSheetCrmWord(crmRequestId) {
        //     try {
        //         var response = await fetch(this.baseAddr + `/word-crm-rs?crmRequestId=${crmRequestId}`, {
        //             method: "POST",
        //             headers: {
        //                 'Content-Type': 'application/json'
        //             }, credentials: 'include'
        //             //body: JSON.stringify(techSpec),
        //         });
        //         if (!response.ok) {
        //             console.log(await response.text());
        //             throw new Error(response.statusText);
        //         }
        //         await HTTP_CLIENT.OUT_DOCS.downloadApiDocument2(response, "Расчетная_записка");
        //     } catch (error) {
        //         console.error("Error:", error);
        //         throw error;
        //     }
        // },
        async getDeviationSheetCrmWord(crmRequestId, deviationSheet) {
            try {
                var response = await fetch(this.baseAddr + `/deviation-sheet?crmRequestId=${crmRequestId}`, {
                    method: "POST",
                    credentials: 'include',
                    headers: {
                        'Content-Type': 'application/json'
                    }, body: JSON.stringify(deviationSheet),
                });
                if (!response.ok) {
                    console.log(await response.text());
                    throw new Error(response.statusText);
                }
                await HTTP_CLIENT.OUT_DOCS.downloadApiDocument2(response, "Лист_Отклонений");
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
        downloadApiDocument(blob, docName) {
            var downloadDocUrl = window.URL.createObjectURL(blob);
            var docLink = document.createElement('a');
            docLink.style.display = 'none';
            docLink.href = downloadDocUrl;

            docLink.download
                = docName;
            document.body.appendChild(docLink);

            docLink.click
                ();
            window.URL.revokeObjectURL(downloadDocUrl);
        },
        async getSeriesReportWord(id) {
            try {
                var response = await fetch(`${this.baseAddr}/${id}`, {
                    method: "POST",
                    headers: {
                        'Content-Type': 'application/json'
                    }, credentials: 'include'
                });
                //TODO: доработать серверную часть по кодам возврата и моделям ответов, деталей писать не буду, поясню устно
                //TODO: убрать нативные алерты js - взамен сделать модальные окна на sweet alert(либа уже подключена, нужно методы вызвать)
                if (!response.ok) {
                    console.log(await response.text());
                    alert('Шаблон word для такого типа серии не найден! Отправьте его в отдел разработки.');
                    throw new Error(response.statusText);
                }
                var blob = await response.blob({
                    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                });
                var url = window.URL.createObjectURL(blob);
                var a = document.createElement('a');
                a.style.display = 'none';
                a.href = url;
                // the filename you want
                a.download = 'Отчёт_по_серии.docx';
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(url);
                // or you know, something with better UX...
                //alert('your file has downloaded!');
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
        async getSeriesTransformerReportWord(id) {
            try {
                var response = await fetch(`${this.baseAddr}/transformer-${id}`, {
                    method: "POST",
                    headers: {
                        'Content-Type': 'application/json'
                    }, credentials: 'include'
                });
                //TODO: доработать серверную часть по кодам возврата и моделям ответов, деталей писать не буду, поясню устно
                //TODO: убрать нативные алерты js - взамен сделать модальные окна на sweet alert(либа уже подключена, нужно методы вызвать)
                if (!response.ok) {
                    console.log(await response.text());
                    alert('Шаблон word для такого типа трансформатора не найден! Отправьте его в отдел разработки.');
                    throw new Error(response.statusText);
                }
                var blob = await response.blob({
                    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                });
                var url = window.URL.createObjectURL(blob);
                var a = document.createElement('a');
                a.style.display = 'none';
                a.href = url;
                // the filename you want
                a.download = 'РЗ серийного трансформатора.docx';
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(url);
                // or you know, something with better UX...
                //alert('your file has downloaded!');
            } catch (error) {
                console.error("Error:", error);
                throw error;
            }
        },
    }
};