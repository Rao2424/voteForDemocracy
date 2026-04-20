package com.democracy.module.poll.vo;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class VoteRecordVO {

    private Long voteId;

    private Long pollId;

    private String pollTitle;

    private Integer pollType;

    private String pollTypeLabel;

    private Boolean anonymousSnapshot;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime submitTime;

    private List<VoteRecordItemVO> items;
}
