package com.democracy.module.poll.service.impl;

import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.democracy.common.api.PageResponse;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.democracy.common.exception.BusinessException;
import com.democracy.common.exception.ErrorCode;
import com.democracy.common.security.SecurityUserPrincipal;
import com.democracy.module.poll.dto.VoteItemRequestDTO;
import com.democracy.module.poll.dto.VoteSubmitRequestDTO;
import com.democracy.module.poll.entity.EvalPoll;
import com.democracy.module.poll.entity.EvalPollOption;
import com.democracy.module.poll.entity.EvalVote;
import com.democracy.module.poll.entity.EvalVoteItem;
import com.democracy.module.poll.enums.PollLifecycleStatus;
import com.democracy.module.poll.enums.PollTypeEnum;
import com.democracy.module.poll.mapper.EvalPollMapper;
import com.democracy.module.poll.mapper.EvalPollOptionMapper;
import com.democracy.module.poll.mapper.EvalVoteItemMapper;
import com.democracy.module.poll.mapper.EvalVoteMapper;
import com.democracy.module.poll.service.VoteService;
import com.democracy.module.poll.vo.VoteRecordItemVO;
import com.democracy.module.poll.vo.VoteRecordVO;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class VoteServiceImpl implements VoteService {

    private static final String DUPLICATE_VOTE_MESSAGE = "You have already voted in this poll";

    private final EvalPollMapper pollMapper;
    private final EvalPollOptionMapper pollOptionMapper;
    private final EvalVoteMapper voteMapper;
    private final EvalVoteItemMapper voteItemMapper;

    @Override
    @Transactional
    public VoteRecordVO submit(Long pollId, VoteSubmitRequestDTO request, SecurityUserPrincipal principal) {
        EvalPoll poll = findPollOrThrow(pollId);
        ensureVoteable(poll);

        List<EvalPollOption> pollOptions = pollOptionMapper.selectByPollId(pollId);
        Map<Long, EvalPollOption> optionMap = activeOptionMap(pollOptions);
        validateVoteRequest(poll, request, optionMap);

        Long userId = principal.getUserId();
        if (hasVoted(pollId, userId)) {
            throw new BusinessException(ErrorCode.CONFLICT, DUPLICATE_VOTE_MESSAGE);
        }

        try {
            EvalVote vote = new EvalVote();
            vote.setPollId(pollId);
            vote.setUserId(userId);
            vote.setAnonymousSnapshot(isAnonymous(poll) ? 1 : 0);
            vote.setSubmitTime(LocalDateTime.now());
            voteMapper.insert(vote);

            for (VoteItemRequestDTO itemRequest : request.getItems()) {
                EvalVoteItem voteItem = new EvalVoteItem();
                voteItem.setVoteId(vote.getId());
                voteItem.setOptionId(itemRequest.getOptionId());
                voteItem.setScoreValue(itemRequest.getScoreValue());
                voteItemMapper.insert(voteItem);
            }
            return toVoteRecordVO(vote, poll, pollOptions);
        } catch (DuplicateKeyException ex) {
            throw new BusinessException(ErrorCode.CONFLICT, DUPLICATE_VOTE_MESSAGE);
        }
    }

    @Override
    public VoteRecordVO myVote(Long pollId, SecurityUserPrincipal principal) {
        EvalPoll poll = findPollOrThrow(pollId);
        EvalVote vote = voteMapper.selectOne(new LambdaQueryWrapper<EvalVote>()
                .eq(EvalVote::getDeleted, 0)
                .eq(EvalVote::getPollId, pollId)
                .eq(EvalVote::getUserId, principal.getUserId())
                .last("LIMIT 1"));
        if (vote == null) {
            throw new BusinessException(ErrorCode.NOT_FOUND, "Vote record not found");
        }
        List<EvalPollOption> pollOptions = pollOptionMapper.selectByPollId(pollId);
        return toVoteRecordVO(vote, poll, pollOptions);
    }

    @Override
    public PageResponse<VoteRecordVO> myVotes(SecurityUserPrincipal principal, long pageNo, long pageSize) {
        Page<EvalVote> page = new Page<>(pageNo, pageSize);
        Page<EvalVote> votePage = voteMapper.selectPage(page, new LambdaQueryWrapper<EvalVote>()
                .eq(EvalVote::getDeleted, 0)
                .eq(EvalVote::getUserId, principal.getUserId())
                .orderByDesc(EvalVote::getSubmitTime)
                .orderByDesc(EvalVote::getId));
        List<VoteRecordVO> records = votePage.getRecords().stream()
                .map(vote -> {
                    EvalPoll poll = findPollOrThrow(vote.getPollId());
                    List<EvalPollOption> pollOptions = pollOptionMapper.selectByPollId(vote.getPollId());
                    return toVoteRecordVO(vote, poll, pollOptions);
                })
                .toList();
        return PageResponse.<VoteRecordVO>builder()
                .total(votePage.getTotal())
                .records(records)
                .build();
    }

    private void ensureVoteable(EvalPoll poll) {
        PollLifecycleStatus status = PollLifecycleStatus.resolve(
                poll.getPublishedAt(),
                poll.getStartTime(),
                poll.getEndTime(),
                LocalDateTime.now());
        if (status != PollLifecycleStatus.ACTIVE) {
            throw new BusinessException(ErrorCode.FORBIDDEN, "The poll is not open for voting");
        }
    }

    private void validateVoteRequest(EvalPoll poll, VoteSubmitRequestDTO request, Map<Long, EvalPollOption> optionMap) {
        PollTypeEnum pollType = PollTypeEnum.fromCode(poll.getPollType());
        if (pollType == null) {
            throw new BusinessException(ErrorCode.VALIDATION_ERROR, "Invalid poll type");
        }
        List<VoteItemRequestDTO> items = request.getItems();
        if (items == null || items.isEmpty()) {
            throw new BusinessException(ErrorCode.VALIDATION_ERROR, "Vote items are required");
        }
        if (pollType == PollTypeEnum.SINGLE && items.size() != 1) {
            throw new BusinessException(ErrorCode.VALIDATION_ERROR, "Single-choice polls must contain exactly one item");
        }
        Set<Long> selectedOptionIds = new HashSet<>();
        for (VoteItemRequestDTO item : items) {
            Long optionId = item.getOptionId();
            if (optionId == null) {
                throw new BusinessException(ErrorCode.VALIDATION_ERROR, "Vote item option id is required");
            }
            if (!selectedOptionIds.add(optionId)) {
                throw new BusinessException(ErrorCode.VALIDATION_ERROR, "The same option cannot be submitted twice");
            }
            EvalPollOption option = optionMap.get(optionId);
            if (option == null) {
                throw new BusinessException(ErrorCode.VALIDATION_ERROR, "The selected option does not exist or is unavailable");
            }
            if (pollType == PollTypeEnum.SCORE) {
                Integer scoreValue = item.getScoreValue();
                if (scoreValue == null) {
                    throw new BusinessException(ErrorCode.VALIDATION_ERROR, "Score polls require a score value");
                }
                if (scoreValue < 1 || scoreValue > 5) {
                    throw new BusinessException(ErrorCode.VALIDATION_ERROR, "Score must be between 1 and 5");
                }
            } else if (item.getScoreValue() != null) {
                throw new BusinessException(ErrorCode.VALIDATION_ERROR, "Non-score polls do not accept score values");
            }
        }
    }

    private Map<Long, EvalPollOption> activeOptionMap(List<EvalPollOption> options) {
        Map<Long, EvalPollOption> optionMap = new HashMap<>();
        for (EvalPollOption option : options) {
            if (option.getStatus() != null && option.getStatus() == 1) {
                optionMap.put(option.getId(), option);
            }
        }
        return optionMap;
    }

    private boolean hasVoted(Long pollId, Long userId) {
        return voteMapper.selectCount(new LambdaQueryWrapper<EvalVote>()
                .eq(EvalVote::getDeleted, 0)
                .eq(EvalVote::getPollId, pollId)
                .eq(EvalVote::getUserId, userId)) > 0;
    }

    private VoteRecordVO toVoteRecordVO(EvalVote vote, EvalPoll poll, List<EvalPollOption> pollOptions) {
        Map<Long, EvalPollOption> optionMap = new HashMap<>();
        for (EvalPollOption option : pollOptions) {
            optionMap.put(option.getId(), option);
        }
        List<EvalVoteItem> voteItems = voteItemMapper.selectList(new LambdaQueryWrapper<EvalVoteItem>()
                .eq(EvalVoteItem::getDeleted, 0)
                .eq(EvalVoteItem::getVoteId, vote.getId())
                .orderByAsc(EvalVoteItem::getId));
        List<VoteRecordItemVO> itemVOs = voteItems.stream()
                .map(voteItem -> {
                    EvalPollOption option = optionMap.get(voteItem.getOptionId());
                    return VoteRecordItemVO.builder()
                            .optionId(voteItem.getOptionId())
                            .optionName(option == null ? null : option.getOptionName())
                            .optionDesc(option == null ? null : option.getOptionDesc())
                            .sortOrder(option == null ? null : option.getSortOrder())
                            .scoreValue(voteItem.getScoreValue())
                            .build();
                })
                .toList();
        PollTypeEnum pollType = PollTypeEnum.fromCode(poll.getPollType());
        return VoteRecordVO.builder()
                .voteId(vote.getId())
                .pollId(poll.getId())
                .pollTitle(poll.getTitle())
                .pollType(poll.getPollType())
                .pollTypeLabel(pollType == null ? "UNKNOWN" : pollType.getLabel())
                .anonymousSnapshot(vote.getAnonymousSnapshot() != null && vote.getAnonymousSnapshot() == 1)
                .submitTime(vote.getSubmitTime())
                .items(itemVOs)
                .build();
    }

    private EvalPoll findPollOrThrow(Long id) {
        EvalPoll poll = pollMapper.selectById(id);
        if (poll == null || (poll.getDeleted() != null && poll.getDeleted() == 1)) {
            throw new BusinessException(ErrorCode.NOT_FOUND, "Poll not found");
        }
        return poll;
    }

    private boolean isAnonymous(EvalPoll poll) {
        return poll.getAnonymous() != null && poll.getAnonymous() == 1;
    }
}
