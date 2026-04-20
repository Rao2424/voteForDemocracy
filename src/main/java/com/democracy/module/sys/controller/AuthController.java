package com.democracy.module.sys.controller;

import com.democracy.common.api.ApiResponse;
import com.democracy.common.security.SecurityUserPrincipal;
import com.democracy.module.sys.dto.LoginRequestDTO;
import com.democracy.module.sys.dto.RegisterRequestDTO;
import com.democracy.module.sys.service.AuthService;
import com.democracy.module.sys.vo.LoginVO;
import com.democracy.module.sys.vo.UserInfoVO;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public ApiResponse<LoginVO> login(@Valid @RequestBody LoginRequestDTO request) {
        return ApiResponse.success(authService.login(request));
    }

    @PostMapping("/register")
    public ApiResponse<LoginVO> register(@Valid @RequestBody RegisterRequestDTO request) {
        return ApiResponse.success(authService.register(request));
    }

    @GetMapping("/me")
    public ApiResponse<UserInfoVO> me(@AuthenticationPrincipal SecurityUserPrincipal principal) {
        return ApiResponse.success(authService.currentUser(principal));
    }
}
