package com.democracy.module.poll.controller;

import com.democracy.common.api.ApiResponse;
import com.democracy.common.security.SecurityUserPrincipal;
import com.democracy.module.poll.dto.VoteSubmitRequestDTO;
import com.democracy.module.poll.service.VoteService;
import com.democracy.module.poll.vo.VoteRecordVO;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/votes")
@RequiredArgsConstructor
@Validated
@PreAuthorize("hasAuthority('vote:submit')")
public class VoteController {

    private final VoteService voteService;

    @PostMapping("/{pollId}")
    public ApiResponse<VoteRecordVO> submit(@PathVariable Long pollId,
                                            @Valid @RequestBody VoteSubmitRequestDTO request,
                                            @AuthenticationPrincipal SecurityUserPrincipal principal) {
        return ApiResponse.success(voteService.submit(pollId, request, principal));
    }

    @GetMapping("/{pollId}/me")
    public ApiResponse<VoteRecordVO> myVote(@PathVariable Long pollId,
                                            @AuthenticationPrincipal SecurityUserPrincipal principal) {
        return ApiResponse.success(voteService.myVote(pollId, principal));
    }
}
