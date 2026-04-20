package com.democracy.module.dashboard.vo;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;

@Data
@Builder
public class DashboardTrendVO {

    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate day;

    private Long voteCount;
}
