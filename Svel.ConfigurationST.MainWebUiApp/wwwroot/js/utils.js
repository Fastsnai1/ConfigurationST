export function versionedImport(url) {
    const version = import.meta.url.match(/\?v=([a-zA-Z0-9]+)/)?.[1]
        || `${generateRandomString(30)}`;
    return `${url}?v=${version}`;
}
export function generateRandomString(length) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    const charactersLength = characters.length;
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
}

/**
* Скачивает файл Word(docx) из HTTP-ответа автоматически, в загрузки браузера
* @param {Response} response - HTTP ответ от fetch
* @param {string} documentName - Имя файла без расширения
* @param {string} [extension='docx'] - Расширение файла
*/
export async function downloadDocx(response, documentName) {
    try {
        var blob = await response.blob({
            type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        });

        // создаём URL из blob
        const url = window.URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.style.display = 'none';
        link.href = url;
        link.download = `${documentName || 'document'}.docx`;

        document.body.appendChild(link);
        link.click();

        // Очистка
        window.URL.revokeObjectURL(url);
        link.remove();
    } catch (error) {
        console.error('Ошибка при скачивании документа:', error);
        throw error;
    }
}