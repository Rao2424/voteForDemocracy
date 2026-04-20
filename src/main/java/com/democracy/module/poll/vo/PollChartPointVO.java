package com.democracy.module.poll.vo;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class PollChartPointVO {

    private Long optionId;

    private String name;

    private Long value;

    private BigDecimal rate;

    private Long scoreCount;

    private BigDecimal averageScore;
}
