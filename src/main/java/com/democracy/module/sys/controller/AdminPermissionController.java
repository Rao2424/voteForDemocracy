package com.democracy.module.sys.controller;

import com.democracy.common.api.ApiResponse;
import com.democracy.common.api.PageResponse;
import com.democracy.module.sys.dto.AdminPermissionQueryRequestDTO;
import com.democracy.module.sys.dto.AdminPermissionSaveRequestDTO;
import com.democracy.module.sys.service.AdminPermissionService;
import com.democracy.module.sys.vo.AdminPermissionVO;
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

import java.util.List;

@RestController
@RequestMapping("/api/admin/permissions")
@RequiredArgsConstructor
@Validated
@PreAuthorize("hasAuthority('permission:manage')")
public class AdminPermissionController {

    private final AdminPermissionService permissionService;

    @GetMapping
    public ApiResponse<PageResponse<AdminPermissionVO>> page(@Valid AdminPermissionQueryRequestDTO request) {
        return ApiResponse.success(permissionService.page(request));
    }

    @GetMapping("/tree")
    public ApiResponse<List<AdminPermissionVO>> tree() {
        return ApiResponse.success(permissionService.tree());
    }

    @GetMapping("/{id}")
    public ApiResponse<AdminPermissionVO> detail(@PathVariable Long id) {
        return ApiResponse.success(permissionService.detail(id));
    }

    @PostMapping
    public ApiResponse<AdminPermissionVO> create(@Valid @RequestBody AdminPermissionSaveRequestDTO request) {
        return ApiResponse.success(permissionService.create(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<AdminPermissionVO> update(@PathVariable Long id,
                                                 @Valid @RequestBody AdminPermissionSaveRequestDTO request) {
        return ApiResponse.success(permissionService.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> remove(@PathVariable Long id) {
        permissionService.remove(id);
        return ApiResponse.success(null);
    }
}
