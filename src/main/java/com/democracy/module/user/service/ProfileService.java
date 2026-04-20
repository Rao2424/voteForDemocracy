package com.democracy.module.user.service;

import com.democracy.common.security.SecurityUserPrincipal;
import com.democracy.module.sys.vo.UserInfoVO;
import com.democracy.module.user.dto.PasswordChangeRequestDTO;
import com.democracy.module.user.dto.ProfileUpdateRequestDTO;

public interface ProfileService {

    UserInfoVO current(SecurityUserPrincipal principal);

    UserInfoVO update(SecurityUserPrincipal principal, ProfileUpdateRequestDTO request);

    void changePassword(SecurityUserPrincipal principal, PasswordChangeRequestDTO request);
}
