package com.democracy.common.exception;

public enum ErrorCode {

    SUCCESS(200, "\u6210\u529f"),
    VALIDATION_ERROR(400, "\u53c2\u6570\u6821\u9a8c\u5931\u8d25"),
    UNAUTHORIZED(401, "\u672a\u8ba4\u8bc1"),
    FORBIDDEN(403, "\u65e0\u6743\u9650"),
    CONFLICT(409, "\u8bf7\u6c42\u51b2\u7a81"),
    NOT_FOUND(404, "\u8d44\u6e90\u4e0d\u5b58\u5728"),
    LOGIN_FAILED(1001, "\u8d26\u53f7\u6216\u5bc6\u7801\u9519\u8bef"),
    USER_DISABLED(1002, "\u7528\u6237\u5df2\u7981\u7528"),
    SYSTEM_ERROR(500, "\u7cfb\u7edf\u5f02\u5e38");

    private final int code;
    private final String message;

    ErrorCode(int code, String message) {
        this.code = code;
        this.message = message;
    }

    public int getCode() {
        return code;
    }

    public String getMessage() {
        return message;
    }
}
