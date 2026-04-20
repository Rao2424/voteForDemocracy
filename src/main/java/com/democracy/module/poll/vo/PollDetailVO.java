package com.democracy.module.poll.vo;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class PollDetailVO {

    private Long id;

    private String title;

    private String description;

    private Integer pollType;

    private String pollTypeLabel;

    private Integer status;

    private String statusLabel;

    private Boolean anonymous;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime startTime;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime endTime;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime publishedAt;

    private Long creatorId;

    private Integer sortOrder;

    private List<PollOptionVO> options;
}
