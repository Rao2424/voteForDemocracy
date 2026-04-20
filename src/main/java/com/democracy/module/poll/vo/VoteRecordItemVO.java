package com.democracy.module.poll.vo;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class VoteRecordItemVO {

    private Long optionId;

    private String optionName;

    private String optionDesc;

    private Integer sortOrder;

    private Integer scoreValue;
}
