package com.democracy.module.sys.enums;

import lombok.Getter;

import java.util.Arrays;

@Getter
public enum AnnouncementStatusEnum {

    DRAFT(0, "草稿"),
    PUBLISHED(1, "已发布"),
    ARCHIVED(2, "已归档");

    private final int code;
    private final String label;

    AnnouncementStatusEnum(int code, String label) {
        this.code = code;
        this.label = label;
    }

    public static AnnouncementStatusEnum fromCode(Integer code) {
        if (code == null) {
            return null;
        }
        return Arrays.stream(values())
                .filter(value -> value.code == code)
                .findFirst()
                .orElse(null);
    }
}
