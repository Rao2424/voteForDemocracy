package com.democracy.module.poll.service;

import com.democracy.common.api.PageResponse;
import com.democracy.common.security.SecurityUserPrincipal;
import com.democracy.module.poll.dto.VoteSubmitRequestDTO;
import com.democracy.module.poll.vo.VoteRecordVO;

public interface VoteService {

    VoteRecordVO submit(Long pollId, VoteSubmitRequestDTO request, SecurityUserPrincipal principal);

    VoteRecordVO myVote(Long pollId, SecurityUserPrincipal principal);

    PageResponse<VoteRecordVO> myVotes(SecurityUserPrincipal principal, long pageNo, long pageSize);
}
