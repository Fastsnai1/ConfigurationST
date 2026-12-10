import { reactive } from 'vue';
export class StartPartialPageApp extends PageViewModelInstanceAbstract {
    constructor(htmlClient) {
        super({
            pageCode: 'start-page',
            pageName: 'Стартовая страница',
            pageDescription: 'Начальная точка работы в системе ProTrans',
            htmlTemplate:
            `
            <h1 class="text-center">Добро пожаловать в Protrans!!! <i class="pe-7s-smile"> </i></h1>
            `
            //htmlTemplate: `
            //<div class="container-fluid p-0">
            //    <div class="row">
            //        <div class="col">
            //            <table class="mb-0 table table-sm table-hover crm-table" style="width:auto">
            //                <thead>
            //                    <tr class="text-center">
            //                        <th colspan="4">Текущий пользователь: атрибуты безопасности</th>
            //                    </tr>
            //                </thead>
            //                <thead>
            //                    <tr>
            //                        <th>Значение</th>
            //                        <th>Тип</th>
            //                        <th>Издатель</th>
            //                    </tr>
            //                </thead>
            //                <tbody>
            //                    <tr v-for="claim in userData?.assignedClaims">
            //                        <td style="padding:0.1rem 0.3rem">{{ claim.value }}</td>
            //                        <td style="padding:0.1rem 0.3rem">{{ claim.type }}</td>
            //                        <td style="padding:0.1rem 0.3rem">{{ claim.issuer }}</td>
            //                    </tr>
            //                </tbody>
            //            </table>
            //        </div>
            //    </div>
            //</div>
            //`,
        },
            {
                data() {
                    return {
                        //compCtx: reactive(ProTransCompCtx_v5),
                        pageHeader: 'начните работу с выбора страницы в главном меню ProTrans',
                        isCalcInnit: false,
                        userData: null
                    }
                },

                mounted() {
                    // this.userData = IdentityService.currentUser;
                    // console.log(this.userData);
                },
                unmounted() { }
            });
        if (this.htmlTemplate == null) {
            htmlClient.getPageHtml('start-page').then(html => {
                console.log(html);
                this.htmlTemplate = html;
            });
        }
    }
}