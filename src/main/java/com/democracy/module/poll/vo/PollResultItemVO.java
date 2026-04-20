package com.democracy.module.poll.vo;

import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PollResultItemVO {

    private Long optionId;

    private String optionName;

    private String optionDesc;

    private Integer sortOrder;

    private Long selectionCount;

    private Long scoreCount;

    private BigDecimal averageScore;

    private BigDecimal selectionRate;
}
