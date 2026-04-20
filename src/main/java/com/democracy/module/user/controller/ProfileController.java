package com.democracy.module.user.controller;

import com.democracy.common.api.ApiResponse;
import com.democracy.common.security.SecurityUserPrincipal;
import com.democracy.module.sys.vo.UserInfoVO;
import com.democracy.module.user.dto.PasswordChangeRequestDTO;
import com.democracy.module.user.dto.ProfileUpdateRequestDTO;
import com.democracy.module.user.service.ProfileService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/user/profile")
@RequiredArgsConstructor
@Validated
@PreAuthorize("hasAnyRole('ADMIN', 'USER')")
public class ProfileController {

    private final ProfileService profileService;

    @GetMapping
    public ApiResponse<UserInfoVO> current(@AuthenticationPrincipal SecurityUserPrincipal principal) {
        return ApiResponse.success(profileService.current(principal));
    }

    @PutMapping
    public ApiResponse<UserInfoVO> update(@Valid @RequestBody ProfileUpdateRequestDTO request,
                                          @AuthenticationPrincipal SecurityUserPrincipal principal) {
        return ApiResponse.success(profileService.update(principal, request));
    }

    @PutMapping("/password")
    public ApiResponse<Void> changePassword(@Valid @RequestBody PasswordChangeRequestDTO request,
                                            @AuthenticationPrincipal SecurityUserPrincipal principal) {
        profileService.changePassword(principal, request);
        return ApiResponse.success(null);
    }
}
