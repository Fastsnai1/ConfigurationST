class ToastrMsgService {
    static trigger_Err(title, message) {
        toastr['error'](message, title);
    }

    static trigger_warn(title, message) {
        toastr['warning'](message, title);
    }


    static trigger_Success(title, message) {
        toastr['success'](message, title);
    }

}