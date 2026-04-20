package com.democracy.module.sys.service;

import com.democracy.common.api.PageResponse;
import com.democracy.common.security.SecurityUserPrincipal;
import com.democracy.module.sys.dto.AnnouncementQueryRequestDTO;
import com.democracy.module.sys.dto.AnnouncementSaveRequestDTO;
import com.democracy.module.sys.vo.AnnouncementDetailVO;
import com.democracy.module.sys.vo.AnnouncementListItemVO;

public interface AnnouncementService {

    PageResponse<AnnouncementListItemVO> page(AnnouncementQueryRequestDTO request, boolean publishedOnly);

    AnnouncementDetailVO detail(Long id, boolean publishedOnly);

    AnnouncementDetailVO create(AnnouncementSaveRequestDTO request, SecurityUserPrincipal principal);

    AnnouncementDetailVO update(Long id, AnnouncementSaveRequestDTO request, SecurityUserPrincipal principal);

    AnnouncementDetailVO publish(Long id, SecurityUserPrincipal principal);

    void remove(Long id);
}
