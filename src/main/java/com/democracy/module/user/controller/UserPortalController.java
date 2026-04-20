package com.democracy.module.user.controller;

import com.democracy.common.api.ApiResponse;
import com.democracy.common.api.PageResponse;
import com.democracy.common.security.SecurityUserPrincipal;
import com.democracy.module.poll.service.PollService;
import com.democracy.module.poll.service.VoteService;
import com.democracy.module.poll.vo.PollDetailVO;
import com.democracy.module.poll.vo.PollResultVO;
import com.democracy.module.poll.vo.UserHomeVO;
import com.democracy.module.poll.vo.VoteRecordVO;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
@Validated
@PreAuthorize("hasAnyRole('ADMIN', 'USER')")
public class UserPortalController {

    private final PollService pollService;
    private final VoteService voteService;

    @GetMapping("/home")
    public ApiResponse<UserHomeVO> home() {
        return ApiResponse.success(pollService.home());
    }

    @GetMapping("/evaluation/{id}")
    public ApiResponse<PollDetailVO> evaluation(@PathVariable Long id) {
        return ApiResponse.success(pollService.publicDetail(id));
    }

    @GetMapping("/result/{id}")
    public ApiResponse<PollResultVO> result(@PathVariable Long id,
                                            @RequestParam(defaultValue = "10")
                                            @Min(value = 1, message = "topN must be at least 1")
                                            @Max(value = 100, message = "topN must not exceed 100") Integer topN) {
        return ApiResponse.success(pollService.publicResult(id, topN));
    }

    @GetMapping("/my-votes")
    public ApiResponse<PageResponse<VoteRecordVO>> myVotes(@AuthenticationPrincipal SecurityUserPrincipal principal,
                                                           @RequestParam(defaultValue = "1")
                                                           @Min(value = 1, message = "Page number must be at least 1") long pageNo,
                                                           @RequestParam(defaultValue = "10")
                                                           @Min(value = 1, message = "Page size must be at least 1")
                                                           @Max(value = 100, message = "Page size must not exceed 100") long pageSize) {
        return ApiResponse.success(voteService.myVotes(principal, pageNo, pageSize));
    }
}
