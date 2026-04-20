package com.democracy.module.user.service.impl;

import com.democracy.common.api.PageResponse;
import com.democracy.common.exception.BusinessException;
import com.democracy.common.exception.ErrorCode;
import com.democracy.common.security.SecurityUserPrincipal;
import com.democracy.module.poll.entity.EvalFavorite;
import com.democracy.module.poll.entity.EvalPoll;
import com.democracy.module.poll.enums.PollLifecycleStatus;
import com.democracy.module.poll.enums.PollTypeEnum;
import com.democracy.module.poll.mapper.EvalFavoriteMapper;
import com.democracy.module.poll.mapper.EvalPollMapper;
import com.democracy.module.poll.mapper.EvalVoteMapper;
import com.democracy.module.poll.vo.PollVoteCountVO;
import com.democracy.module.user.dto.FavoriteQueryRequestDTO;
import com.democracy.module.user.service.FavoriteService;
import com.democracy.module.user.vo.FavoriteListItemVO;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class FavoriteServiceImpl implements FavoriteService {

    private final EvalFavoriteMapper favoriteMapper;
    private final EvalPollMapper pollMapper;
    private final EvalVoteMapper voteMapper;

    @Override
    public PageResponse<FavoriteListItemVO> page(FavoriteQueryRequestDTO request, SecurityUserPrincipal principal) {
        long userId = principal.getUserId();
        long total = favoriteMapper.countVisibleByUserId(userId);
        if (total <= 0) {
            return PageResponse.<FavoriteListItemVO>builder()
                    .total(0)
                    .records(List.of())
                    .build();
        }
        long offset = Math.max(0, (request.getPageNo() - 1) * request.getPageSize());
        List<FavoriteListItemVO> records = favoriteMapper.selectFavoritePage(userId, request.getPageSize(), offset);
        if (records == null || records.isEmpty()) {
            return PageResponse.<FavoriteListItemVO>builder()
                    .total(total)
                    .records(List.of())
                    .build();
        }
        enrichRecords(records);
        return PageResponse.<FavoriteListItemVO>builder()
                .total(total)
                .records(records)
                .build();
    }

    @Override
    @Transactional
    public void add(Long pollId, SecurityUserPrincipal principal) {
        EvalPoll poll = findPollOrThrow(pollId);
        EvalFavorite favorite = new EvalFavorite();
        favorite.setUserId(principal.getUserId());
        favorite.setPollId(poll.getId());
        try {
            favoriteMapper.insert(favorite);
        } catch (DuplicateKeyException ignored) {
            // 收藏保持幂等
        }
    }

    @Override
    @Transactional
    public void remove(Long pollId, SecurityUserPrincipal principal) {
        favoriteMapper.delete(new com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper<EvalFavorite>()
                .eq(EvalFavorite::getUserId, principal.getUserId())
                .eq(EvalFavorite::getPollId, pollId));
    }

    private void enrichRecords(List<FavoriteListItemVO> records) {
        LocalDateTime now = LocalDateTime.now();
        Map<Long, Long> voteCountMap = loadVoteCounts(records);
        for (FavoriteListItemVO record : records) {
            PollLifecycleStatus status = PollLifecycleStatus.resolve(
                    record.getPublishedAt(),
                    record.getStartTime(),
                    record.getEndTime(),
                    now);
            record.setStatus(status.getCode());
            record.setStatusLabel(status.getLabel());
            record.setPollTypeLabel(resolvePollTypeLabel(record.getPollType()));
            record.setVoteCount(voteCountMap.getOrDefault(record.getPollId(), record.getVoteCount() == null ? 0L : record.getVoteCount()));
        }
    }

    private Map<Long, Long> loadVoteCounts(List<FavoriteListItemVO> records) {
        List<Long> pollIds = records.stream()
                .map(FavoriteListItemVO::getPollId)
                .filter(java.util.Objects::nonNull)
                .toList();
        Map<Long, Long> voteCountMap = new HashMap<>();
        if (pollIds.isEmpty()) {
            return voteCountMap;
        }
        List<PollVoteCountVO> voteCounts = voteMapper.selectVoteCountsByPollIds(pollIds);
        if (voteCounts == null) {
            return voteCountMap;
        }
        for (PollVoteCountVO voteCount : voteCounts) {
            voteCountMap.put(voteCount.getPollId(), voteCount.getVoteCount());
        }
        return voteCountMap;
    }

    private EvalPoll findPollOrThrow(Long pollId) {
        EvalPoll poll = pollMapper.selectById(pollId);
        if (poll == null || (poll.getDeleted() != null && poll.getDeleted() == 1)) {
            throw new BusinessException(ErrorCode.NOT_FOUND, "Poll not found");
        }
        return poll;
    }

    private String resolvePollTypeLabel(Integer pollType) {
        PollTypeEnum typeEnum = PollTypeEnum.fromCode(pollType);
        return typeEnum == null ? "UNKNOWN" : typeEnum.getLabel();
    }
}
