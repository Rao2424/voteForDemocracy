package com.democracy.module.sys.controller;

import com.democracy.common.api.ApiResponse;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/demo")
public class AccessController {

    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<String> adminOnly() {
        return ApiResponse.success("ADMIN 权限访问成功");
    }

    @GetMapping("/user")
    @PreAuthorize("hasAnyRole('ADMIN', 'USER')")
    public ApiResponse<String> userOrAdmin() {
        return ApiResponse.success("USER 权限访问成功");
    }

    @GetMapping("/permission")
    @PreAuthorize("hasAuthority('poll:manage')")
    public ApiResponse<String> permissionDemo() {
        return ApiResponse.success("poll:manage 权限访问成功");
    }
}
