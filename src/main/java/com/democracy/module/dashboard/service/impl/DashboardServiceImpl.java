package com.democracy.module.dashboard.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.democracy.common.security.SecurityUserPrincipal;
import com.democracy.module.dashboard.service.DashboardService;
import com.democracy.module.dashboard.vo.DashboardCountVO;
import com.democracy.module.dashboard.vo.DashboardMetricVO;
import com.democracy.module.dashboard.vo.DashboardOverviewVO;
import com.democracy.module.dashboard.vo.DashboardTopPollVO;
import com.democracy.module.dashboard.vo.DashboardTrendVO;
import com.democracy.module.poll.entity.EvalPoll;
import com.democracy.module.poll.enums.PollLifecycleStatus;
import com.democracy.module.poll.enums.PollTypeEnum;
import com.democracy.module.poll.mapper.EvalPollMapper;
import com.democracy.module.poll.mapper.EvalVoteMapper;
import com.democracy.module.sys.entity.SysUser;
import com.democracy.module.sys.mapper.SysUserMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DashboardServiceImpl implements DashboardService {

    private final EvalPollMapper pollMapper;
    private final EvalVoteMapper voteMapper;
    private final SysUserMapper userMapper;

    @Override
    public DashboardOverviewVO overview(int trendDays, int topN) {
        int safeTrendDays = Math.max(1, Math.min(trendDays, 30));
        int safeTopN = Math.max(1, Math.min(topN, 20));
        LocalDateTime now = LocalDateTime.now();

        long totalUsers = userMapper.selectCount(new LambdaQueryWrapper<SysUser>()
                .eq(SysUser::getDeleted, 0));
        long totalPolls = pollMapper.selectCount(new LambdaQueryWrapper<EvalPoll>()
                .eq(EvalPoll::getDeleted, 0));
        long totalVotes = voteMapper.countAllVotes();

        List<DashboardCountVO> statusCounts = pollMapper.selectLifecycleCounts(now);
        Map<Integer, Long> statusCountMap = toCountMap(statusCounts);
        List<DashboardMetricVO> pollStatusStats = buildStatusStats(statusCountMap, totalPolls);

        List<DashboardCountVO> typeCounts = pollMapper.selectPollTypeCounts();
        Map<Integer, Long> typeCountMap = toCountMap(typeCounts);
        List<DashboardMetricVO> pollTypeStats = buildTypeStats(typeCountMap, totalPolls);

        LocalDate startDate = LocalDate.now().minusDays(safeTrendDays - 1L);
        List<DashboardTrendVO> voteTrend = buildTrend(startDate, safeTrendDays, voteMapper.selectVoteTrend(startDate.atStartOfDay()));

        List<DashboardTopPollVO> topPolls = enrichTopPolls(pollMapper.selectTopPollsByVoteCount(safeTopN), now);

        return DashboardOverviewVO.builder()
                .totalUsers(totalUsers)
                .totalPolls(totalPolls)
                .totalVotes(totalVotes)
                .draftPolls(statusCountMap.getOrDefault(PollLifecycleStatus.DRAFT.getCode(), 0L))
                .upcomingPolls(statusCountMap.getOrDefault(PollLifecycleStatus.UPCOMING.getCode(), 0L))
                .activePolls(statusCountMap.getOrDefault(PollLifecycleStatus.ACTIVE.getCode(), 0L))
                .endedPolls(statusCountMap.getOrDefault(PollLifecycleStatus.ENDED.getCode(), 0L))
                .pollStatusStats(pollStatusStats)
                .pollTypeStats(pollTypeStats)
                .voteTrend(voteTrend)
                .topPolls(topPolls)
                .build();
    }

    private List<DashboardMetricVO> buildStatusStats(Map<Integer, Long> countMap, long totalPolls) {
        List<DashboardMetricVO> stats = new ArrayList<>();
        for (PollLifecycleStatus status : PollLifecycleStatus.values()) {
            long count = countMap.getOrDefault(status.getCode(), 0L);
            stats.add(DashboardMetricVO.builder()
                    .code(status.getCode())
                    .label(status.getLabel())
                    .count(count)
                    .percentage(calculatePercentage(count, totalPolls))
                    .build());
        }
        return stats;
    }

    private List<DashboardMetricVO> buildTypeStats(Map<Integer, Long> countMap, long totalPolls) {
        List<DashboardMetricVO> stats = new ArrayList<>();
        for (PollTypeEnum typeEnum : PollTypeEnum.values()) {
            long count = countMap.getOrDefault(typeEnum.getCode(), 0L);
            stats.add(DashboardMetricVO.builder()
                    .code(typeEnum.getCode())
                    .label(typeEnum.getLabel())
                    .count(count)
                    .percentage(calculatePercentage(count, totalPolls))
                    .build());
        }
        return stats;
    }

    private List<DashboardTrendVO> buildTrend(LocalDate startDate, int trendDays, List<DashboardTrendVO> queryTrend) {
        Map<LocalDate, Long> trendMap = new LinkedHashMap<>();
        for (int i = 0; i < trendDays; i++) {
            trendMap.put(startDate.plusDays(i), 0L);
        }
        if (queryTrend != null) {
            for (DashboardTrendVO trend : queryTrend) {
                if (trend.getDay() != null) {
                    trendMap.put(trend.getDay(), trend.getVoteCount() == null ? 0L : trend.getVoteCount());
                }
            }
        }
        List<DashboardTrendVO> result = new ArrayList<>(trendMap.size());
        for (Map.Entry<LocalDate, Long> entry : trendMap.entrySet()) {
            result.add(DashboardTrendVO.builder()
                    .day(entry.getKey())
                    .voteCount(entry.getValue())
                    .build());
        }
        return result;
    }

    private List<DashboardTopPollVO> enrichTopPolls(List<DashboardTopPollVO> topPolls, LocalDateTime now) {
        if (topPolls == null || topPolls.isEmpty()) {
            return List.of();
        }
        for (DashboardTopPollVO poll : topPolls) {
            PollLifecycleStatus status = PollLifecycleStatus.resolve(
                    poll.getPublishedAt(),
                    poll.getStartTime(),
                    poll.getEndTime(),
                    now);
            poll.setStatus(status.getCode());
            poll.setStatusLabel(status.getLabel());
            poll.setPollTypeLabel(resolvePollTypeLabel(poll.getPollType()));
        }
        return topPolls;
    }

    private Map<Integer, Long> toCountMap(List<DashboardCountVO> counts) {
        Map<Integer, Long> result = new HashMap<>();
        if (counts == null) {
            return result;
        }
        for (DashboardCountVO count : counts) {
            if (count.getCode() != null) {
                result.put(count.getCode(), count.getCount() == null ? 0L : count.getCount());
            }
        }
        return result;
    }

    private BigDecimal calculatePercentage(long count, long total) {
        if (total <= 0) {
            return BigDecimal.ZERO;
        }
        return BigDecimal.valueOf(count)
                .multiply(BigDecimal.valueOf(100))
                .divide(BigDecimal.valueOf(total), 2, RoundingMode.HALF_UP);
    }

    private String resolvePollTypeLabel(Integer pollType) {
        PollTypeEnum typeEnum = PollTypeEnum.fromCode(pollType);
        return typeEnum == null ? "UNKNOWN" : typeEnum.getLabel();
    }
}
