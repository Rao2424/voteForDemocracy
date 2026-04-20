package com.democracy.module.dashboard.vo;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class DashboardMetricVO {

    private Integer code;

    private String label;

    private Long count;

    private BigDecimal percentage;
}
