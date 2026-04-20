package com.democracy.module.poll.service.impl;

import com.alibaba.excel.EasyExcel;
import com.alibaba.excel.ExcelWriter;
import com.alibaba.excel.write.metadata.WriteSheet;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.democracy.common.api.PageResponse;
import com.democracy.common.exception.BusinessException;
import com.democracy.common.exception.ErrorCode;
import com.democracy.common.security.SecurityUserPrincipal;
import com.democracy.module.poll.dto.PollOptionRequestDTO;
import com.democracy.module.poll.dto.PollQueryRequestDTO;
import com.democracy.module.poll.dto.PollSaveRequestDTO;
import com.democracy.module.poll.entity.EvalPoll;
import com.democracy.module.poll.entity.EvalPollOption;
import com.democracy.module.poll.enums.PollLifecycleStatus;
import com.democracy.module.poll.enums.PollTypeEnum;
import com.democracy.module.poll.mapper.EvalPollMapper;
import com.democracy.module.poll.mapper.EvalPollOptionMapper;
import com.democracy.module.poll.mapper.EvalVoteMapper;
import com.democracy.module.poll.service.PollService;
import com.democracy.module.poll.vo.PollDetailVO;
import com.democracy.module.poll.vo.PollListItemVO;
import com.democracy.module.poll.vo.PollOptionVO;
import com.democracy.module.poll.vo.PollChartPointVO;
import com.democracy.module.poll.vo.PollResultExportRowVO;
import com.democracy.module.poll.vo.PollResultExportSummaryVO;
import com.democracy.module.poll.vo.PollResultItemVO;
import com.democracy.module.poll.vo.PollResultVO;
import com.democracy.module.poll.vo.PollVoteCountVO;
import com.democracy.module.poll.vo.UserHomeVO;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.io.IOException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.net.URLEncoder;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class PollServiceImpl implements PollService {

    private static final DateTimeFormatter EXPORT_FILE_TIME_FORMATTER = DateTimeFormatter.ofPattern("yyyyMMddHHmmss");
    private static final DateTimeFormatter EXPORT_TIME_FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

    private final EvalPollMapper pollMapper;
    private final EvalPollOptionMapper pollOptionMapper;
    private final EvalVoteMapper voteMapper;

    @Override
    public PageResponse<PollListItemVO> page(PollQueryRequestDTO request) {
        return pageInternal(request, false);
    }

    @Override
    public PageResponse<PollListItemVO> publicPage(PollQueryRequestDTO request) {
        return pageInternal(request, true);
    }

    @Override
    public PollDetailVO detail(Long id) {
        EvalPoll poll = findPollOrThrow(id);
        List<EvalPollOption> options = pollOptionMapper.selectByPollId(id);
        return toDetailVO(poll, options, LocalDateTime.now());
    }

    @Override
    public PollDetailVO publicDetail(Long id) {
        EvalPoll poll = findVisiblePollOrThrow(id);
        List<EvalPollOption> options = pollOptionMapper.selectByPollId(id);
        return toDetailVO(poll, options, LocalDateTime.now());
    }

    @Override
    @Transactional
    public PollDetailVO create(PollSaveRequestDTO request, SecurityUserPrincipal principal) {
        validateRequest(request, false);
        EvalPoll poll = new EvalPoll();
        fillPoll(poll, request);
        poll.setCreatorId(principal.getUserId());
        pollMapper.insert(poll);
        replaceOptions(poll.getId(), request.getOptions());
        return detail(poll.getId());
    }

    @Override
    @Transactional
    public PollDetailVO update(Long id, PollSaveRequestDTO request, SecurityUserPrincipal principal) {
        return saveOrPublish(id, request, false);
    }

    @Override
    @Transactional
    public PollDetailVO publish(Long id, PollSaveRequestDTO request, SecurityUserPrincipal principal) {
        return saveOrPublish(id, request, true);
    }

    @Override
    @Transactional
    public void remove(Long id) {
        EvalPoll poll = findPollOrThrow(id);
        PollLifecycleStatus status = resolveStatus(poll);
        if (status == PollLifecycleStatus.ACTIVE || status == PollLifecycleStatus.ENDED) {
            throw new BusinessException(ErrorCode.FORBIDDEN, "Polls that are active or ended cannot be deleted");
        }
        long voteCount = voteMapper.countByPollId(id);
        if (voteCount > 0) {
            throw new BusinessException(ErrorCode.FORBIDDEN, "Polls with votes cannot be deleted");
        }
        pollMapper.softDeleteById(id);
        pollOptionMapper.softDeleteByPollId(id);
    }

    @Override
    public PollResultVO result(Long id, Integer topN) {
        return buildResult(id, topN, false);
    }

    @Override
    public PollResultVO publicResult(Long id, Integer topN) {
        return buildResult(id, topN, true);
    }

    @Override
    public UserHomeVO home() {
        LocalDateTime now = LocalDateTime.now();
        List<EvalPoll> latestPolls = selectVisiblePolls(8, wrapper -> wrapper.orderByDesc(EvalPoll::getCreatedAt)
                .orderByDesc(EvalPoll::getId));
        List<EvalPoll> endingSoonPolls = selectVisiblePolls(8, wrapper -> wrapper
                .isNotNull(EvalPoll::getStartTime)
                .isNotNull(EvalPoll::getEndTime)
                .le(EvalPoll::getStartTime, now)
                .ge(EvalPoll::getEndTime, now)
                .orderByAsc(EvalPoll::getEndTime)
                .orderByDesc(EvalPoll::getId));
        List<EvalPoll> hotCandidates = selectVisiblePolls(50, wrapper -> wrapper.orderByDesc(EvalPoll::getCreatedAt)
                .orderByDesc(EvalPoll::getId));
        Map<Long, Long> voteCountLookup = loadVoteCountMap(hotCandidates.stream().map(EvalPoll::getId).toList());
        List<PollListItemVO> hotPolls = hotCandidates.stream()
                .sorted(Comparator.comparing((EvalPoll poll) -> voteCountLookup.getOrDefault(poll.getId(), 0L)).reversed()
                        .thenComparing(EvalPoll::getCreatedAt, Comparator.nullsLast(Comparator.reverseOrder()))
                        .thenComparing(EvalPoll::getId, Comparator.reverseOrder()))
                .limit(8)
                .map(poll -> toListItemVO(poll, now, voteCountLookup.getOrDefault(poll.getId(), 0L)))
                .toList();
        return UserHomeVO.builder()
                .totalPolls(countVisiblePolls())
                .activePolls(countVisiblePollsByStatus(PollLifecycleStatus.ACTIVE))
                .endedPolls(countVisiblePollsByStatus(PollLifecycleStatus.ENDED))
                .totalVotes(voteMapper.countAllVotes())
                .latestPolls(toListItems(latestPolls, now))
                .hotPolls(hotPolls)
                .endingSoonPolls(toListItems(endingSoonPolls, now))
                .build();
    }

    private PollResultVO buildResult(Long id, Integer topN, boolean visibleOnly) {
        EvalPoll poll = visibleOnly ? findVisiblePollOrThrow(id) : findPollOrThrow(id);
        int limit = topN == null || topN <= 0 ? 10 : Math.min(topN, 100);
        PollLifecycleStatus status = resolveStatus(poll);
        long totalVotes = voteMapper.countByPollId(id);
        List<PollResultItemVO> rankings = pollOptionMapper.selectResultItems(id, limit);
        if (rankings == null) {
            rankings = List.of();
        }
        List<PollResultItemVO> enrichedRankings = new ArrayList<>(rankings.size());
        for (PollResultItemVO item : rankings) {
            long selectionCount = item.getSelectionCount() == null ? 0L : item.getSelectionCount();
            BigDecimal selectionRate = totalVotes <= 0
                    ? BigDecimal.ZERO
                    : BigDecimal.valueOf(selectionCount)
                    .multiply(BigDecimal.valueOf(100))
                    .divide(BigDecimal.valueOf(totalVotes), 2, RoundingMode.HALF_UP);
            enrichedRankings.add(PollResultItemVO.builder()
                    .optionId(item.getOptionId())
                    .optionName(item.getOptionName())
                    .optionDesc(item.getOptionDesc())
                    .sortOrder(item.getSortOrder())
                    .selectionCount(selectionCount)
                    .scoreCount(item.getScoreCount() == null ? 0L : item.getScoreCount())
                    .averageScore(item.getAverageScore() == null ? BigDecimal.ZERO : item.getAverageScore())
                    .selectionRate(selectionRate)
                    .build());
        }
        return PollResultVO.builder()
                .pollId(poll.getId())
                .title(poll.getTitle())
                .pollType(poll.getPollType())
                .pollTypeLabel(resolvePollTypeLabel(poll.getPollType()))
                .status(status.getCode())
                .statusLabel(status.getLabel())
                .anonymous(isAnonymous(poll))
                .startTime(poll.getStartTime())
                .endTime(poll.getEndTime())
                .publishedAt(poll.getPublishedAt())
                .totalVotes(totalVotes)
                .rankings(enrichedRankings)
                .chartPoints(toChartPoints(enrichedRankings))
                .build();
    }

    @Override
    public void exportResult(Long id, Integer topN, HttpServletResponse response) {
        PollResultVO result = result(id, topN);
        List<PollResultExportRowVO> rows = buildExportRows(result);
        PollResultExportSummaryVO summary = PollResultExportSummaryVO.from(
                result,
                LocalDateTime.now().format(EXPORT_TIME_FORMATTER));

        prepareExcelResponse(response, buildExportFileName(result.getTitle()));

        try (ExcelWriter writer = EasyExcel.write(response.getOutputStream()).autoCloseStream(false).build()) {
            WriteSheet summarySheet = EasyExcel.writerSheet("结果概览")
                    .head(PollResultExportSummaryVO.class)
                    .build();
            WriteSheet detailSheet = EasyExcel.writerSheet("结果明细")
                    .head(PollResultExportRowVO.class)
                    .build();
            writer.write(List.of(summary), summarySheet);
            writer.write(rows, detailSheet);
        } catch (IOException ex) {
            throw new BusinessException(ErrorCode.SYSTEM_ERROR, "导出测评结果失败");
        }
    }

    private PollDetailVO saveOrPublish(Long id, PollSaveRequestDTO request, boolean requireSchedule) {
        validateRequest(request, requireSchedule);
        EvalPoll poll = findPollOrThrow(id);
        ensureEditable(poll);
        fillPoll(poll, request);
        if (requireSchedule && poll.getPublishedAt() == null) {
            poll.setPublishedAt(LocalDateTime.now());
        }
        pollMapper.updateById(poll);
        replaceOptions(id, request.getOptions());
        return detail(id);
    }

    private void fillPoll(EvalPoll poll, PollSaveRequestDTO request) {
        poll.setTitle(trimToNull(request.getTitle()));
        poll.setDescription(trimToNull(request.getDescription()));
        poll.setPollType(request.getPollType());
        poll.setAnonymous(Boolean.TRUE.equals(request.getAnonymous()) ? 1 : 0);
        poll.setStartTime(request.getStartTime());
        poll.setEndTime(request.getEndTime());
        poll.setSortOrder(request.getSortOrder() == null ? 0 : request.getSortOrder());
    }

    private void replaceOptions(Long pollId, List<PollOptionRequestDTO> optionRequests) {
        pollOptionMapper.softDeleteByPollId(pollId);
        for (PollOptionRequestDTO optionRequest : optionRequests) {
            EvalPollOption option = new EvalPollOption();
            option.setPollId(pollId);
            option.setOptionName(trimToNull(optionRequest.getOptionName()));
            option.setOptionDesc(trimToNull(optionRequest.getOptionDesc()));
            option.setSortOrder(optionRequest.getSortOrder() == null ? 0 : optionRequest.getSortOrder());
            option.setStatus(optionRequest.getStatus() == null ? 1 : optionRequest.getStatus());
            pollOptionMapper.insert(option);
        }
    }

    private void validateRequest(PollSaveRequestDTO request, boolean requireSchedule) {
        PollTypeEnum pollType = PollTypeEnum.fromCode(request.getPollType());
        if (pollType == null) {
            throw new BusinessException(ErrorCode.VALIDATION_ERROR, "Poll type is invalid");
        }
        boolean hasStartTime = request.getStartTime() != null;
        boolean hasEndTime = request.getEndTime() != null;
        if (hasStartTime ^ hasEndTime) {
            throw new BusinessException(ErrorCode.VALIDATION_ERROR, "Start time and end time must be provided together or omitted together");
        }
        if (requireSchedule && (!hasStartTime || !hasEndTime)) {
            throw new BusinessException(ErrorCode.VALIDATION_ERROR, "Publishing a poll requires both start and end time");
        }
        if (hasStartTime && request.getStartTime().isAfter(request.getEndTime())) {
            throw new BusinessException(ErrorCode.VALIDATION_ERROR, "Start time must not be after end time");
        }
        validateOptions(request.getOptions());
    }

    private void validateOptions(List<PollOptionRequestDTO> options) {
        Set<String> optionNames = new HashSet<>();
        for (PollOptionRequestDTO option : options) {
            String name = trimToNull(option.getOptionName());
            if (name == null) {
                throw new BusinessException(ErrorCode.VALIDATION_ERROR, "Option name is required");
            }
            String dedupKey = name.toLowerCase();
            if (!optionNames.add(dedupKey)) {
                throw new BusinessException(ErrorCode.VALIDATION_ERROR, "Option names must be unique");
            }
        }
    }

    private void ensureEditable(EvalPoll poll) {
        PollLifecycleStatus status = resolveStatus(poll);
        if (status == PollLifecycleStatus.ACTIVE || status == PollLifecycleStatus.ENDED) {
            throw new BusinessException(ErrorCode.FORBIDDEN, "Active or ended polls cannot be modified");
        }
    }

    private EvalPoll findPollOrThrow(Long id) {
        EvalPoll poll = pollMapper.selectById(id);
        if (poll == null || (poll.getDeleted() != null && poll.getDeleted() == 1)) {
            throw new BusinessException(ErrorCode.NOT_FOUND, "Poll not found");
        }
        return poll;
    }

    private EvalPoll findVisiblePollOrThrow(Long id) {
        EvalPoll poll = findPollOrThrow(id);
        if (poll.getPublishedAt() == null) {
            throw new BusinessException(ErrorCode.NOT_FOUND, "Poll not found");
        }
        return poll;
    }

    private void applyStatusFilter(LambdaQueryWrapper<EvalPoll> wrapper, Integer status, LocalDateTime now) {
        PollLifecycleStatus lifecycleStatus = PollLifecycleStatus.fromCode(status);
        if (lifecycleStatus == null) {
            throw new BusinessException(ErrorCode.VALIDATION_ERROR, "Status is invalid");
        }
        switch (lifecycleStatus) {
            case DRAFT -> wrapper.and(w -> w.isNull(EvalPoll::getPublishedAt)
                    .or().isNull(EvalPoll::getStartTime)
                    .or().isNull(EvalPoll::getEndTime));
            case UPCOMING -> wrapper.isNotNull(EvalPoll::getPublishedAt)
                    .isNotNull(EvalPoll::getStartTime)
                    .isNotNull(EvalPoll::getEndTime)
                    .gt(EvalPoll::getStartTime, now);
            case ACTIVE -> wrapper.isNotNull(EvalPoll::getPublishedAt)
                    .isNotNull(EvalPoll::getStartTime)
                    .isNotNull(EvalPoll::getEndTime)
                    .le(EvalPoll::getStartTime, now)
                    .ge(EvalPoll::getEndTime, now);
            case ENDED -> wrapper.isNotNull(EvalPoll::getPublishedAt)
                    .isNotNull(EvalPoll::getEndTime)
                    .lt(EvalPoll::getEndTime, now);
            default -> throw new BusinessException(ErrorCode.VALIDATION_ERROR, "Status is invalid");
        }
    }

    private PollDetailVO toDetailVO(EvalPoll poll, List<EvalPollOption> options, LocalDateTime now) {
        PollLifecycleStatus status = resolveStatus(poll, now);
        List<PollOptionVO> optionVOs = options.stream()
                .map(this::toOptionVO)
                .sorted(Comparator.comparing(PollOptionVO::getSortOrder, Comparator.nullsLast(Integer::compareTo))
                        .thenComparing(PollOptionVO::getId, Comparator.nullsLast(Long::compareTo)))
                .toList();
        return PollDetailVO.builder()
                .id(poll.getId())
                .title(poll.getTitle())
                .description(poll.getDescription())
                .pollType(poll.getPollType())
                .pollTypeLabel(resolvePollTypeLabel(poll.getPollType()))
                .status(status.getCode())
                .statusLabel(status.getLabel())
                .anonymous(isAnonymous(poll))
                .startTime(poll.getStartTime())
                .endTime(poll.getEndTime())
                .publishedAt(poll.getPublishedAt())
                .creatorId(poll.getCreatorId())
                .sortOrder(poll.getSortOrder())
                .options(optionVOs)
                .build();
    }

    private PollOptionVO toOptionVO(EvalPollOption option) {
        return PollOptionVO.builder()
                .id(option.getId())
                .pollId(option.getPollId())
                .optionName(option.getOptionName())
                .optionDesc(option.getOptionDesc())
                .sortOrder(option.getSortOrder())
                .status(option.getStatus())
                .build();
    }

    private PollListItemVO toListItemVO(EvalPoll poll, LocalDateTime now, long voteCount) {
        PollLifecycleStatus status = resolveStatus(poll, now);
        return PollListItemVO.builder()
                .id(poll.getId())
                .title(poll.getTitle())
                .description(poll.getDescription())
                .pollType(poll.getPollType())
                .pollTypeLabel(resolvePollTypeLabel(poll.getPollType()))
                .status(status.getCode())
                .statusLabel(status.getLabel())
                .anonymous(isAnonymous(poll))
                .startTime(poll.getStartTime())
                .endTime(poll.getEndTime())
                .publishedAt(poll.getPublishedAt())
                .creatorId(poll.getCreatorId())
                .sortOrder(poll.getSortOrder())
                .voteCount(voteCount)
                .build();
    }

    private PageResponse<PollListItemVO> pageInternal(PollQueryRequestDTO request, boolean visibleOnly) {
        LocalDateTime now = LocalDateTime.now();
        Page<EvalPoll> page = new Page<>(request.getPageNo(), request.getPageSize());
        LambdaQueryWrapper<EvalPoll> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(EvalPoll::getDeleted, 0);
        if (visibleOnly) {
            wrapper.isNotNull(EvalPoll::getPublishedAt);
        }
        if (StringUtils.hasText(request.getKeyword())) {
            String keyword = request.getKeyword().trim();
            wrapper.and(w -> w.like(EvalPoll::getTitle, keyword).or().like(EvalPoll::getDescription, keyword));
        }
        if (request.getStatus() != null) {
            applyStatusFilter(wrapper, request.getStatus(), now);
        }
        wrapper.orderByDesc(EvalPoll::getCreatedAt).orderByDesc(EvalPoll::getId);
        return buildPollPage(page, wrapper, now);
    }

    private PageResponse<PollListItemVO> buildPollPage(Page<EvalPoll> page, LambdaQueryWrapper<EvalPoll> wrapper, LocalDateTime now) {
        Page<EvalPoll> pollPage = pollMapper.selectPage(page, wrapper);
        List<EvalPoll> polls = pollPage.getRecords();
        if (polls.isEmpty()) {
            return PageResponse.<PollListItemVO>builder()
                    .total(pollPage.getTotal())
                    .records(List.of())
                    .build();
        }
        Map<Long, Long> voteCountLookup = loadVoteCountMap(polls.stream().map(EvalPoll::getId).toList());
        List<PollListItemVO> records = polls.stream()
                .map(poll -> toListItemVO(poll, now, voteCountLookup.getOrDefault(poll.getId(), 0L)))
                .toList();
        return PageResponse.<PollListItemVO>builder()
                .total(pollPage.getTotal())
                .records(records)
                .build();
    }

    private List<PollListItemVO> toListItems(List<EvalPoll> polls, LocalDateTime now) {
        if (polls == null || polls.isEmpty()) {
            return List.of();
        }
        Map<Long, Long> voteCountLookup = loadVoteCountMap(polls.stream().map(EvalPoll::getId).toList());
        return polls.stream()
                .map(poll -> toListItemVO(poll, now, voteCountLookup.getOrDefault(poll.getId(), 0L)))
                .toList();
    }

    private Map<Long, Long> loadVoteCountMap(List<Long> pollIds) {
        Map<Long, Long> voteCountMap = new HashMap<>();
        if (pollIds == null || pollIds.isEmpty()) {
            return voteCountMap;
        }
        List<PollVoteCountVO> voteCounts = voteMapper.selectVoteCountsByPollIds(pollIds);
        if (voteCounts != null) {
            for (PollVoteCountVO voteCount : voteCounts) {
                voteCountMap.put(voteCount.getPollId(), voteCount.getVoteCount());
            }
        }
        return voteCountMap;
    }

    private List<EvalPoll> selectVisiblePolls(int limit, java.util.function.Consumer<LambdaQueryWrapper<EvalPoll>> sorter) {
        Page<EvalPoll> page = new Page<>(1, limit);
        LambdaQueryWrapper<EvalPoll> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(EvalPoll::getDeleted, 0).isNotNull(EvalPoll::getPublishedAt);
        sorter.accept(wrapper);
        return pollMapper.selectPage(page, wrapper).getRecords();
    }

    private long countVisiblePolls() {
        return pollMapper.selectCount(new LambdaQueryWrapper<EvalPoll>()
                .eq(EvalPoll::getDeleted, 0)
                .isNotNull(EvalPoll::getPublishedAt));
    }

    private long countVisiblePollsByStatus(PollLifecycleStatus status) {
        LambdaQueryWrapper<EvalPoll> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(EvalPoll::getDeleted, 0)
                .isNotNull(EvalPoll::getPublishedAt);
        applyStatusFilter(wrapper, status.getCode(), LocalDateTime.now());
        return pollMapper.selectCount(wrapper);
    }

    private PollLifecycleStatus resolveStatus(EvalPoll poll) {
        return resolveStatus(poll, LocalDateTime.now());
    }

    private PollLifecycleStatus resolveStatus(EvalPoll poll, LocalDateTime now) {
        return PollLifecycleStatus.resolve(poll.getPublishedAt(), poll.getStartTime(), poll.getEndTime(), now);
    }

    private String resolvePollTypeLabel(Integer pollType) {
        PollTypeEnum typeEnum = PollTypeEnum.fromCode(pollType);
        return typeEnum == null ? "UNKNOWN" : typeEnum.getLabel();
    }

    private List<PollResultExportRowVO> buildExportRows(PollResultVO result) {
        List<PollResultItemVO> rankings = result.getRankings();
        if (rankings == null || rankings.isEmpty()) {
            return List.of();
        }
        List<PollResultExportRowVO> rows = new ArrayList<>(rankings.size());
        for (int i = 0; i < rankings.size(); i++) {
            rows.add(PollResultExportRowVO.from(rankings.get(i), i + 1));
        }
        return rows;
    }

    private void prepareExcelResponse(HttpServletResponse response, String fileName) {
        response.reset();
        response.setCharacterEncoding(java.nio.charset.StandardCharsets.UTF_8.name());
        response.setContentType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        String encodedFileName = URLEncoder.encode(fileName, java.nio.charset.StandardCharsets.UTF_8)
                .replace("+", "%20");
        response.setHeader("Content-Disposition",
                "attachment; filename=\"" + encodedFileName + "\"; filename*=UTF-8''" + encodedFileName);
        response.setHeader("Access-Control-Expose-Headers", "Content-Disposition");
    }

    private String buildExportFileName(String title) {
        String safeTitle = sanitizeFileName(title);
        if (!StringUtils.hasText(safeTitle)) {
            safeTitle = "测评结果";
        }
        return safeTitle + "-" + LocalDateTime.now().format(EXPORT_FILE_TIME_FORMATTER) + ".xlsx";
    }

    private String sanitizeFileName(String value) {
        if (!StringUtils.hasText(value)) {
            return null;
        }
        return value.trim().replaceAll("[\\\\/:*?\"<>|]", "_");
    }

    private Boolean isAnonymous(EvalPoll poll) {
        return poll.getAnonymous() != null && poll.getAnonymous() == 1;
    }

    private String trimToNull(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

    private List<PollChartPointVO> toChartPoints(List<PollResultItemVO> rankings) {
        if (rankings == null || rankings.isEmpty()) {
            return List.of();
        }
        List<PollChartPointVO> chartPoints = new ArrayList<>(rankings.size());
        for (PollResultItemVO item : rankings) {
            chartPoints.add(PollChartPointVO.builder()
                    .optionId(item.getOptionId())
                    .name(item.getOptionName())
                    .value(item.getSelectionCount())
                    .rate(item.getSelectionRate())
                    .scoreCount(item.getScoreCount())
                    .averageScore(item.getAverageScore())
                    .build());
        }
        return chartPoints;
    }
}
