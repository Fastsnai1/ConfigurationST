import { createApp, ref, onMounted } from 'vue';
const partialAppContainderId = 'conf_partial';
//
import { versionedImport } from './utils.js';
import { StartPartialPageApp } from './page-view-apps/page-app.start-partial-page.js';

//!? Настраиваем библиотеку toastr
toastr.options = {
    "closeButton": true,
    "debug": false,
    "progressBar": true,
    "positionClass": "toast-bottom-left",
    "preventDuplicates": false,
    "onclick": null,
    "showDuration": "300",
    "hideDuration": "1000",
    "timeOut": "15000",
    "extendedTimeOut": "3000",
    "showEasing": "swing",
    "hideEasing": "linear",
    "showMethod": "fadeIn",
    "hideMethod": "fadeOut"
};

const app_new_data_Conf = {
    data() {
        return {
            session: {
                loggedUserName: 'Anonymous',
                leftMenuContent: {
                    mainMenuGroups: [{
                        mainGroupName: 'Главное меню',
                        subGroups: [
                            {
                                subGroupCssClass: 'pe-7s-plugin',
                                subGroupName: 'Конфигуратор',
                                menuItems: [
                                    {
                                        menuItemName: 'Выбор трансформатора',
                                        pageCode: 'application-tables'
                                    },
                                ]
                            }
                        ]
                    }]
                },
                datePicker: {
                    settings: {
                        locale: {
                            format: 'DD.MM.YY',
                            separator: ' - ',
                            applyLabel: 'ОК',
                            cancelLabel: 'Отмена',
                            fromLabel: 'From',
                            toLabel: 'To',
                            customRangeLabel: 'Выбор диапазона',
                            weekLabel: 'H',
                            daysOfWeek: [
                                'Пн',
                                'Вт',
                                'Ср',
                                'Чт',
                                'Пт',
                                'Сб',
                                'Вс'
                            ],
                            monthNames: [
                                'Январь',
                                'Февраль',
                                'Март',
                                'Апрель',
                                'Май',
                                'Июнь',
                                'Июль',
                                'Август',
                                'Сентябрь',
                                'Октябрь',
                                'Ноябрь',
                                'Декабрь'
                            ],
                            firstDay: 1
                        },
                        ranges: {
                            'Сегодня': [moment().startOf('day'), moment()],
                            'Вчера': [moment().subtract(1, 'days').startOf('day'), moment().subtract(1, 'days').endOf('day')],
                            '7 дней': [moment().subtract(6, 'days').startOf('day'), moment()],
                            '30 дней': [moment().subtract(29, 'days').startOf('day'), moment()],
                            'Этот месяц': [moment().startOf('month'), moment().endOf('month')],
                            'Прошлый месяц': [moment().subtract(1, 'month').startOf('month'), moment().subtract(1, 'month').endOf('month')],
                        },

                        //timePicker: true,
                        //timePicker24Hour: true,
                        //timePickerIncrement: 1,
                    },
                    isInitialized: false
                },
                pageSelectionHandlingInProgress: false,
                selectedMenuItem: null,
                pages: new Map(),
                currentPageModel: new StartPartialPageApp(HTTP_CLIENT.PAGES),
            },
        }
    },
    methods: {
        // определяет что вызываемое представление выбрано в текущий момент
        async innitPartial() {
            try {
                const versionedApplicationTablesCompPageApp = versionedImport('./page-view-apps/page-app.conf.application-tables.js');
                const { ApplicationTablesCompPageApp } = await import(versionedApplicationTablesCompPageApp);
                this.session.pages.set('application-tables', new ApplicationTablesCompPageApp(HTTP_CLIENT.PAGES));

                const versionedOptionsConstructorCompPageApp = versionedImport('./page-view-apps/page-app.conf.option-constructor.js');
                const { OptionsConstructorCompPageApp } = await import(versionedOptionsConstructorCompPageApp);
                this.session.pages.set('options-constructor', new OptionsConstructorCompPageApp(HTTP_CLIENT.PAGES));
            } catch (error) {
                console.error('Ошибка при импорте модуля page-app.start-partial-page.js:', error);
                // Можно перебросить ошибку дальше или вернуть какое-то значение по умолчанию
                throw error; // Или return null;
            }
        },
        theSameMenuItemSelected(pageCode) {
            if (this.session.selectedMenuItem != null && this.session.selectedMenuItem.pageCode == pageCode) {
                return true;
            }
            else {
                return false;
            }
        },
        async session_onMenuItemSelected(menuItem) {
            if (this.session.pageSelectionHandlingInProgress) { return; }
            if (this.theSameMenuItemSelected(menuItem.pageCode)) { return; }

            this.session.pageSelectionProgress = true;

            //!? Шаг 1: устанавливаем выбранный пункт меню в соотв. поле сессии
            this.session.selectedMenuItem = menuItem;

            if (this.session.currentPageModel && this.session.currentPageModel.isMounted) {
                this.session.currentPageModel.unmountVueInstance();
            }

            this.session.currentPageModel = this.session.pages.get(menuItem.pageCode);

            if (this.session.currentPageModel == null) {
                this.session.pageSelectionProgress = false;
                throw new Error('Страница [' + menuItem.pageCode + '] не найдена!');
            }
            var htmlTemplate = this.session.currentPageModel.htmlTemplate;
            if (htmlTemplate == null) {
                htmlTemplate = await HTTP_CLIENT.PAGES.getPageHtml(menuItem.pageCode);
            }
            this.session.currentPageModel.htmlTemplate = htmlTemplate;
            document.getElementById(partialAppContainderId).innerHTML = htmlTemplate;
            this.session.currentPageModel.mountVueInstance('#' + partialAppContainderId);
            this.session.pageSelectionProgress = false;
        },
    },
    created() {
        //!? тут заполняем пул экземплярами страниц
        //this.session.pages.set('application-tables', new this.ApplicationTablesCompPageApp(HTTP_CLIENT.PAGES));
    },
    beforeMount() {
        //console.log('beforeMount', this.session.leftMenuContent.mainMenuGroups[0].subGroups[0].menuItems[0]);
        //var firstPageMenuItem = this.session.leftMenuContent.mainMenuGroups[0].subGroups[0].menuItems[0]
    },
    async mounted() {
        const initialPageCode = window.__CONF_INITIAL_PAGE__
            || document.getElementById(partialAppContainderId)?.dataset?.initialPage
            || 'application-tables';
        console.log('[appConf] initialPage =', initialPageCode,
            '| global =', window.__CONF_INITIAL_PAGE__,
            '| dataset =', document.getElementById(partialAppContainderId)?.dataset?.initialPage);
        await this.innitPartial();
        const initialMenuItems = {
            'application-tables': {
                pageCode: 'application-tables',
                menuItemName: 'Стартовая страница'
            },
            'options-constructor': {
                pageCode: 'options-constructor',
                menuItemName: 'Конструктор опций'
            },
        };
        await this.session_onMenuItemSelected(initialMenuItems[initialPageCode] || initialMenuItems['application-tables']);
    }
}
export const app_new_instance = createApp(app_new_data_Conf);
app_new_instance.component('button-test', {
    data() {
        return { count: 0 }
    },
    template: `
    <button @click="count++">
      Счётчик кликов — {{ count }}
    </button>`
});

app_new_instance.config.globalProperties.$appName = 'СВЭЛ ProTrans UI';

//TODO: переместить в методы основного приложения
COMP_CTX_EVENTS_SVC.listener.onPramComputaionErrorRaised(function (paramContext) {
    ToastrMsgService.trigger_Err('Ошибка вычисления параметра!',
        `В логике расчета параметра [${paramContext.handledParamId}] возникла ошибка! DBG_STR: ${paramContext.message}`);
    console.log(paramContext);
});