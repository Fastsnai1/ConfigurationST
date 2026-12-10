export const init_hlp = {
    print: {
        st: (step) => {
            var base = 'CMP_CTX_INIT:' + step.code + ': ';
            console.warn(base + step.message);
            if (step.outputObject) {
                console.warn(base + 'InputObj');
                console.log(step.outputObject);
            }
        },
        fin: (stepCode, msg) => {
            console.warn('CMP_CTX_INIT:' + stepCode + ': ' + msg);
        }
    }
};
