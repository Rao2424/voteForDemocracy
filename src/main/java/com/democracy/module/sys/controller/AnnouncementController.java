package com.democracy.module.sys.controller;

import com.democracy.common.api.ApiResponse;
import com.democracy.common.api.PageResponse;
import com.democracy.module.sys.dto.AnnouncementQueryRequestDTO;
import com.democracy.module.sys.service.AnnouncementService;
import com.democracy.module.sys.vo.AnnouncementDetailVO;
import com.democracy.module.sys.vo.AnnouncementListItemVO;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/announcements")
@RequiredArgsConstructor
@Validated
@PreAuthorize("hasAuthority('announcement:view')")
public class AnnouncementController {

    private final AnnouncementService announcementService;

    @GetMapping
    public ApiResponse<PageResponse<AnnouncementListItemVO>> page(@Valid AnnouncementQueryRequestDTO request) {
        return ApiResponse.success(announcementService.page(request, true));
    }

    @GetMapping("/{id}")
    public ApiResponse<AnnouncementDetailVO> detail(@PathVariable Long id) {
        return ApiResponse.success(announcementService.detail(id, true));
    }
}
