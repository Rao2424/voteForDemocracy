package com.democracy.module.dashboard.controller;

import com.democracy.common.api.ApiResponse;
import com.democracy.module.dashboard.service.DashboardService;
import com.democracy.module.dashboard.vo.DashboardOverviewVO;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/dashboard")
@RequiredArgsConstructor
@Validated
@PreAuthorize("hasAuthority('system:dashboard:view')")
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/overview")
    public ApiResponse<DashboardOverviewVO> overview(@RequestParam(defaultValue = "7")
                                                     @Min(value = 1, message = "trendDays must be at least 1")
                                                     @Max(value = 30, message = "trendDays must not exceed 30") Integer trendDays,
                                                     @RequestParam(defaultValue = "5")
                                                     @Min(value = 1, message = "topN must be at least 1")
                                                     @Max(value = 20, message = "topN must not exceed 20") Integer topN) {
        return ApiResponse.success(dashboardService.overview(trendDays, topN));
    }
}
