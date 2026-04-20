package com.democracy.module.dashboard.service;

import com.democracy.module.dashboard.vo.DashboardOverviewVO;

public interface DashboardService {

    DashboardOverviewVO overview(int trendDays, int topN);
}
