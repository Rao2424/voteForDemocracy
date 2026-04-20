package com.democracy.module.poll.service;

import com.democracy.common.api.PageResponse;
import com.democracy.common.security.SecurityUserPrincipal;
import com.democracy.module.poll.dto.PollQueryRequestDTO;
import com.democracy.module.poll.dto.PollSaveRequestDTO;
import com.democracy.module.poll.vo.PollDetailVO;
import com.democracy.module.poll.vo.PollListItemVO;
import com.democracy.module.poll.vo.PollResultVO;
import com.democracy.module.poll.vo.UserHomeVO;
import jakarta.servlet.http.HttpServletResponse;

public interface PollService {

    PageResponse<PollListItemVO> page(PollQueryRequestDTO request);

    PageResponse<PollListItemVO> publicPage(PollQueryRequestDTO request);

    PollDetailVO detail(Long id);

    PollDetailVO publicDetail(Long id);

    PollDetailVO create(PollSaveRequestDTO request, SecurityUserPrincipal principal);

    PollDetailVO update(Long id, PollSaveRequestDTO request, SecurityUserPrincipal principal);

    PollDetailVO publish(Long id, PollSaveRequestDTO request, SecurityUserPrincipal principal);

    void remove(Long id);

    PollResultVO result(Long id, Integer topN);

    PollResultVO publicResult(Long id, Integer topN);

    UserHomeVO home();

    void exportResult(Long id, Integer topN, HttpServletResponse response);
}
