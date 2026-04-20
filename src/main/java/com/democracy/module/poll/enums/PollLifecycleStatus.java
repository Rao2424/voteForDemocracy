package com.democracy.module.poll.enums;

import lombok.Getter;

import java.time.LocalDateTime;

@Getter
public enum PollLifecycleStatus {

    DRAFT(0, "Draft"),
    UPCOMING(1, "Upcoming"),
    ACTIVE(2, "Active"),
    ENDED(3, "Ended");

    private final int code;
    private final String label;

    PollLifecycleStatus(int code, String label) {
        this.code = code;
        this.label = label;
    }

    public static PollLifecycleStatus resolve(LocalDateTime publishedAt,
                                              LocalDateTime startTime,
                                              LocalDateTime endTime,
                                              LocalDateTime now) {
        if (publishedAt == null || startTime == null || endTime == null) {
            return DRAFT;
        }
        if (now.isBefore(startTime)) {
            return UPCOMING;
        }
        if (now.isAfter(endTime)) {
            return ENDED;
        }
        return ACTIVE;
    }

    public static PollLifecycleStatus resolve(LocalDateTime startTime, LocalDateTime endTime, LocalDateTime now) {
        return resolve(null, startTime, endTime, now);
    }

    public static PollLifecycleStatus fromCode(Integer code) {
        if (code == null) {
            return null;
        }
        for (PollLifecycleStatus status : values()) {
            if (status.code == code) {
                return status;
            }
        }
        return null;
    }
}
