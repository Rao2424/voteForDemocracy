package com.democracy.module.poll.controller;

import com.democracy.common.exception.BusinessException;
import com.democracy.common.exception.ErrorCode;
import com.democracy.module.poll.service.PollService;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Max;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/results")
@RequiredArgsConstructor
@Validated
@PreAuthorize("hasAuthority('result:export')")
public class ResultExportController {

    private final PollService pollService;

    @GetMapping("/export")
    public void export(@RequestParam(value = "pollId", required = false) Long pollId,
                       @RequestParam(value = "id", required = false) Long id,
                       @RequestParam(defaultValue = "10")
                       @Min(value = 1, message = "topN must be at least 1")
                       @Max(value = 100, message = "topN must not exceed 100") Integer topN,
                       HttpServletResponse response) {
        Long targetPollId = pollId != null ? pollId : id;
        if (targetPollId == null) {
            throw new BusinessException(ErrorCode.VALIDATION_ERROR, "pollId is required");
        }
        pollService.exportResult(targetPollId, topN, response);
    }
}
