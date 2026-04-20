package com.democracy.module.poll.controller;

import com.democracy.common.api.ApiResponse;
import com.democracy.common.api.PageResponse;
import com.democracy.common.security.SecurityUserPrincipal;
import com.democracy.module.poll.dto.PollQueryRequestDTO;
import com.democracy.module.poll.dto.PollSaveRequestDTO;
import com.democracy.module.poll.service.PollService;
import com.democracy.module.poll.vo.PollDetailVO;
import com.democracy.module.poll.vo.PollListItemVO;
import com.democracy.module.poll.vo.PollResultVO;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/polls")
@RequiredArgsConstructor
@Validated
@PreAuthorize("hasAuthority('poll:manage')")
public class PollController {

    private final PollService pollService;

    @GetMapping
    public ApiResponse<PageResponse<PollListItemVO>> page(@Valid PollQueryRequestDTO request) {
        return ApiResponse.success(pollService.page(request));
    }

    @GetMapping("/{id}")
    public ApiResponse<PollDetailVO> detail(@PathVariable Long id) {
        return ApiResponse.success(pollService.detail(id));
    }

    @PostMapping
    public ApiResponse<PollDetailVO> create(@Valid @RequestBody PollSaveRequestDTO request,
                                            @AuthenticationPrincipal SecurityUserPrincipal principal) {
        return ApiResponse.success(pollService.create(request, principal));
    }

    @PutMapping("/{id}")
    public ApiResponse<PollDetailVO> update(@PathVariable Long id,
                                            @Valid @RequestBody PollSaveRequestDTO request,
                                            @AuthenticationPrincipal SecurityUserPrincipal principal) {
        return ApiResponse.success(pollService.update(id, request, principal));
    }

    @PostMapping("/{id}/publish")
    public ApiResponse<PollDetailVO> publish(@PathVariable Long id,
                                             @Valid @RequestBody PollSaveRequestDTO request,
                                             @AuthenticationPrincipal SecurityUserPrincipal principal) {
        return ApiResponse.success(pollService.publish(id, request, principal));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        pollService.remove(id);
        return ApiResponse.success(null);
    }

    @GetMapping("/{id}/result")
    public ApiResponse<PollResultVO> result(@PathVariable Long id,
                                            @RequestParam(defaultValue = "10")
                                            @Min(value = 1, message = "topN must be at least 1")
                                            @Max(value = 100, message = "topN must not exceed 100") Integer topN) {
        return ApiResponse.success(pollService.result(id, topN));
    }

    @GetMapping("/{id}/analysis")
    public ApiResponse<PollResultVO> analysis(@PathVariable Long id,
                                              @RequestParam(defaultValue = "10")
                                              @Min(value = 1, message = "topN must be at least 1")
                                              @Max(value = 100, message = "topN must not exceed 100") Integer topN) {
        return ApiResponse.success(pollService.result(id, topN));
    }
}
