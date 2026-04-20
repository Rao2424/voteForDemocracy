package com.democracy.module.sys.controller;

import com.democracy.common.api.ApiResponse;
import com.democracy.common.api.PageResponse;
import com.democracy.common.security.SecurityUserPrincipal;
import com.democracy.module.sys.dto.AnnouncementQueryRequestDTO;
import com.democracy.module.sys.dto.AnnouncementSaveRequestDTO;
import com.democracy.module.sys.service.AnnouncementService;
import com.democracy.module.sys.vo.AnnouncementDetailVO;
import com.democracy.module.sys.vo.AnnouncementListItemVO;
import jakarta.validation.Valid;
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
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/announcements")
@RequiredArgsConstructor
@Validated
@PreAuthorize("hasAuthority('announcement:manage')")
public class AdminAnnouncementController {

    private final AnnouncementService announcementService;

    @GetMapping
    public ApiResponse<PageResponse<AnnouncementListItemVO>> page(@Valid AnnouncementQueryRequestDTO request) {
        return ApiResponse.success(announcementService.page(request, false));
    }

    @GetMapping("/{id}")
    public ApiResponse<AnnouncementDetailVO> detail(@PathVariable Long id) {
        return ApiResponse.success(announcementService.detail(id, false));
    }

    @PostMapping
    public ApiResponse<AnnouncementDetailVO> create(@Valid @RequestBody AnnouncementSaveRequestDTO request,
                                                     @AuthenticationPrincipal SecurityUserPrincipal principal) {
        return ApiResponse.success(announcementService.create(request, principal));
    }

    @PutMapping("/{id}")
    public ApiResponse<AnnouncementDetailVO> update(@PathVariable Long id,
                                                    @Valid @RequestBody AnnouncementSaveRequestDTO request,
                                                    @AuthenticationPrincipal SecurityUserPrincipal principal) {
        return ApiResponse.success(announcementService.update(id, request, principal));
    }

    @PostMapping("/{id}/publish")
    public ApiResponse<AnnouncementDetailVO> publish(@PathVariable Long id,
                                                     @AuthenticationPrincipal SecurityUserPrincipal principal) {
        return ApiResponse.success(announcementService.publish(id, principal));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> remove(@PathVariable Long id) {
        announcementService.remove(id);
        return ApiResponse.success(null);
    }
}
