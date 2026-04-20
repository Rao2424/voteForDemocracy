package com.democracy.module.poll.controller;

import com.democracy.common.api.ApiResponse;
import com.democracy.common.api.PageResponse;
import com.democracy.module.poll.dto.PollQueryRequestDTO;
import com.democracy.module.poll.service.PollService;
import com.democracy.module.poll.vo.PollDetailVO;
import com.democracy.module.poll.vo.PollListItemVO;
import com.democracy.module.poll.vo.PollResultVO;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/polls")
@RequiredArgsConstructor
@Validated
@PreAuthorize("hasAuthority('poll:view')")
public class PollPortalController {

    private final PollService pollService;

    @GetMapping
    public ApiResponse<PageResponse<PollListItemVO>> page(@Valid PollQueryRequestDTO request) {
        return ApiResponse.success(pollService.publicPage(request));
    }

    @GetMapping("/{id}")
    public ApiResponse<PollDetailVO> detail(@PathVariable Long id) {
        return ApiResponse.success(pollService.publicDetail(id));
    }

    @GetMapping("/{id}/result")
    public ApiResponse<PollResultVO> result(@PathVariable Long id,
                                            @RequestParam(defaultValue = "10")
                                            @Min(value = 1, message = "topN must be at least 1")
                                            @Max(value = 100, message = "topN must not exceed 100") Integer topN) {
        return ApiResponse.success(pollService.publicResult(id, topN));
    }
}
