package com.democracy.module.user.controller;

import com.democracy.common.api.ApiResponse;
import com.democracy.common.api.PageResponse;
import com.democracy.common.security.SecurityUserPrincipal;
import com.democracy.module.user.dto.FavoriteQueryRequestDTO;
import com.democracy.module.user.service.FavoriteService;
import com.democracy.module.user.vo.FavoriteListItemVO;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/user/favorites")
@RequiredArgsConstructor
@Validated
@PreAuthorize("hasAnyRole('ADMIN', 'USER')")
public class FavoriteController {

    private final FavoriteService favoriteService;

    @GetMapping
    public ApiResponse<PageResponse<FavoriteListItemVO>> page(@Valid FavoriteQueryRequestDTO request,
                                                              @AuthenticationPrincipal SecurityUserPrincipal principal) {
        return ApiResponse.success(favoriteService.page(request, principal));
    }

    @PostMapping("/{pollId}")
    public ApiResponse<Void> add(@PathVariable Long pollId,
                                 @AuthenticationPrincipal SecurityUserPrincipal principal) {
        favoriteService.add(pollId, principal);
        return ApiResponse.success(null);
    }

    @DeleteMapping("/{pollId}")
    public ApiResponse<Void> remove(@PathVariable Long pollId,
                                    @AuthenticationPrincipal SecurityUserPrincipal principal) {
        favoriteService.remove(pollId, principal);
        return ApiResponse.success(null);
    }
}
