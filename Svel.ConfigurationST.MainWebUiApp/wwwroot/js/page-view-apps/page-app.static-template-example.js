class StaticHtmlTemplate_PartialPageApp extends PageViewModelInstanceAbstract {
    constructor() {
        super({
            pageCode: 'static-template-example-page',
            pageName: 'PartialPage: Static html template',
            pageDescription:
                'Represents an example of implementation partial page instance, has html template defined in declarative style ' +
                'hardcoded in js',
            htmlTemplate: '<h1 class="text-center">{{ testProp }}<h1>',
        }, {
            data() {
                return {
                    testProp: 'static-template-page: property content'
                }
            },
            mounted() { },
            unmounted() {
                //console.log('!!!!!test-page unmounted');
            }
        });
    }
}