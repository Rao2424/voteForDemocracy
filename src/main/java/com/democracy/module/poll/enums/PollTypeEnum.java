package com.democracy.module.poll.enums;

import lombok.Getter;

@Getter
public enum PollTypeEnum {

    SINGLE(1, "Single"),
    MULTI(2, "Multi"),
    SCORE(3, "Score");

    private final int code;
    private final String label;

    PollTypeEnum(int code, String label) {
        this.code = code;
        this.label = label;
    }

    public static PollTypeEnum fromCode(Integer code) {
        if (code == null) {
            return null;
        }
        for (PollTypeEnum type : values()) {
            if (type.code == code) {
                return type;
            }
        }
        return null;
    }
}
