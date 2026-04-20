package com.democracy.module.dashboard.vo;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class DashboardOverviewVO {

    private Long totalUsers;

    private Long totalPolls;

    private Long totalVotes;

    private Long draftPolls;

    private Long upcomingPolls;

    private Long activePolls;

    private Long endedPolls;

    private List<DashboardMetricVO> pollStatusStats;

    private List<DashboardMetricVO> pollTypeStats;

    private List<DashboardTrendVO> voteTrend;

    private List<DashboardTopPollVO> topPolls;
}
