package com.democracy.module.poll.vo;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class PollOptionVO {

    private Long id;

    private Long pollId;

    private String optionName;

    private String optionDesc;

    private Integer sortOrder;

    private Integer status;
}
