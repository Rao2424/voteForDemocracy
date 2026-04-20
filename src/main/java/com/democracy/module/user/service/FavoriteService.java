package com.democracy.module.user.service;

import com.democracy.common.api.PageResponse;
import com.democracy.common.security.SecurityUserPrincipal;
import com.democracy.module.user.dto.FavoriteQueryRequestDTO;
import com.democracy.module.user.vo.FavoriteListItemVO;

public interface FavoriteService {

    PageResponse<FavoriteListItemVO> page(FavoriteQueryRequestDTO request, SecurityUserPrincipal principal);

    void add(Long pollId, SecurityUserPrincipal principal);

    void remove(Long pollId, SecurityUserPrincipal principal);
}
