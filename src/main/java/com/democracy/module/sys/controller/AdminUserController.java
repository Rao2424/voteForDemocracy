package com.democracy.module.sys.controller;

import com.democracy.common.api.ApiResponse;
import com.democracy.common.api.PageResponse;
import com.democracy.module.sys.dto.AdminUserCreateRequestDTO;
import com.democracy.module.sys.dto.AdminUserQueryRequestDTO;
import com.democracy.module.sys.dto.AdminUserRolesRequestDTO;
import com.democracy.module.sys.dto.AdminUserStatusRequestDTO;
import com.democracy.module.sys.dto.AdminUserUpdateRequestDTO;
import com.democracy.module.sys.service.AdminUserService;
import com.democracy.module.sys.vo.AdminUserVO;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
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
@RequestMapping("/api/admin/users")
@RequiredArgsConstructor
@Validated
@PreAuthorize("hasAuthority('user:manage')")
public class AdminUserController {

    private final AdminUserService adminUserService;

    @GetMapping
    public ApiResponse<PageResponse<AdminUserVO>> page(@Valid AdminUserQueryRequestDTO request) {
        return ApiResponse.success(adminUserService.page(request));
    }

    @GetMapping("/{id}")
    public ApiResponse<AdminUserVO> detail(@PathVariable Long id) {
        return ApiResponse.success(adminUserService.detail(id));
    }

    @PostMapping
    public ApiResponse<AdminUserVO> create(@Valid @RequestBody AdminUserCreateRequestDTO request) {
        return ApiResponse.success(adminUserService.create(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<AdminUserVO> update(@PathVariable Long id,
                                           @Valid @RequestBody AdminUserUpdateRequestDTO request) {
        return ApiResponse.success(adminUserService.update(id, request));
    }

    @PutMapping("/{id}/status")
    public ApiResponse<AdminUserVO> updateStatus(@PathVariable Long id,
                                                 @Valid @RequestBody AdminUserStatusRequestDTO request) {
        return ApiResponse.success(adminUserService.updateStatus(id, request));
    }

    @PutMapping("/{id}/roles")
    public ApiResponse<AdminUserVO> updateRoles(@PathVariable Long id,
                                                @Valid @RequestBody AdminUserRolesRequestDTO request) {
        return ApiResponse.success(adminUserService.updateRoles(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> remove(@PathVariable Long id) {
        adminUserService.remove(id);
        return ApiResponse.success(null);
    }
}
