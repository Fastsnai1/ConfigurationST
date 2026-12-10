class ServerHtmlTemplate_PartialPageApp extends PageViewModelInstanceAbstract {
    constructor(htmlClient) {
        super({
            pageCode: 'server-template-example-page',
            pageName: 'PartialPage: Server recieived html template',
            pageDescription:
                'Represents an example of implementation partial page instance, has html is received from server ' +
                'as simpe text in web api get manner',
            htmlTemplate: null,
        }, {
            data() {
                return {
                    testProp: 'server-template-example-page: property content'
                }
            },
            mounted() { },
            unmounted() {
                //console.log('!!!!!test-page unmounted');
            }
        });

        if (this.htmlTemplate == null) {
            htmlClient.getPageHtml(this.pageCode).then(html => {
                this.htmlTemplate = html;
            });
        }
    }
}