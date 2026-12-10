const { createApp } = window.Vue; // или Vue, если глобальная переменная называется иначе

class PageViewModelInstanceAbstract {
    constructor(pageProps, vueApp) {
        // console.log(`[PageVM] Конструктор вызван для страницы:`, pageProps?.pageCode);
        // console.log(`[PageVM] pageProps:`, pageProps);
        // console.log(`[PageVM] vueApp:`, vueApp);

        this._pageCode = pageProps.pageCode;
        this._pageName = pageProps.pageName;
        this._pageDescription = pageProps.pageDescription;
        this._htmlTemplate = pageProps.htmlTemplate;

        this._vueApp = vueApp;
        this._vueModelInstance = null;
        this._isMounted = false;
    }

    _pageCode;
    get pageCode() { return this._pageCode; }

    _pageName;
    get pageName() { return this._pageName; }

    _pageDescription;
    get pageDescription() { return this._pageDescription; }

    _htmlTemplate;
    get htmlTemplate() { return this._htmlTemplate; }
    set htmlTemplate(value) { this._htmlTemplate = value; }

    _isMounted;
    get isMounted() { return this._isMounted; }

    _vueModelInstance;
    get vueModelInstance() { return this._vueModelInstance; }

    _vueApp;
    get vueApp() { return this._vueApp; }

    mountVueInstance(containerId) {
        // console.log(`[PageVM] mountVueInstance вызван для страницы: ${this._pageCode}`);
        // console.log(`[PageVM] Контейнер: ${containerId}`);
        // console.log(`[PageVM] _vueApp:`, this._vueApp);
        // console.log(`[PageVM] _htmlTemplate:`, this._htmlTemplate);
        // console.log(`[PageVM] _isMounted:`, this._isMounted);

        if (this._isMounted) {
            console.warn(`[PageVM] Страница "${this._pageCode}" уже смонтирована. Пропускаю.`);
            return;
        }

        // Проверяем контейнер
        const container = document.querySelector(containerId);
        // console.log(`[PageVM] Контейнер в DOM:`, container);

        if (!container) {
            console.error(`[PageVM] Ошибка: контейнер ${containerId} не найден в DOM`);
            return;
        }

        // Проверяем _vueApp
        if (!this._vueApp) {
            console.error(`[PageVM] Ошибка: _vueApp не передан в конструктор страницы ${this._pageCode}`);
            return;
        }

        if (!this._htmlTemplate) {
            console.error(`[PageVM] Ошибка: _htmlTemplate не загружен для страницы ${this._pageCode}`);
            return;
        }

        // Добавляем template в объект vueApp перед созданием приложения
        this._vueApp.template = this._htmlTemplate;

        try {
            // console.log(`[PageVM] Создаю Vue-приложение с template...`);
            this._vueModelInstance = createApp(this._vueApp);
            // console.log(`[PageVM] Vue-приложение создано, монтирую в ${containerId}...`);
            this._vueModelInstance.mount(containerId);
            this._isMounted = true;
            // console.log(`[PageVM] ✅ Страница ${this._pageCode} смонтирована`);
        } catch (error) {
            console.error(`[PageVM] Ошибка монтирования страницы "${this._pageCode}":`, error);
        }
    }

    unmountVueInstance() {
        if (!this._isMounted || !this._vueModelInstance) {
            return;
        }

        try {
            this._vueModelInstance.unmount();
        } catch (error) {
            console.warn(`[PageVM] Ошибка размонтирования страницы "${this._pageCode}":`, error);
        } finally {
            this._vueModelInstance = null;
            this._isMounted = false;
        }
    }
}