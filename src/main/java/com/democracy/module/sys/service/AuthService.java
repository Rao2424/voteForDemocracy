package com.democracy.module.sys.service;

import com.democracy.common.security.SecurityUserPrincipal;
import com.democracy.module.sys.dto.LoginRequestDTO;
import com.democracy.module.sys.dto.RegisterRequestDTO;
import com.democracy.module.sys.vo.LoginVO;
import com.democracy.module.sys.vo.UserInfoVO;

public interface AuthService {

    LoginVO login(LoginRequestDTO request);

    LoginVO register(RegisterRequestDTO request);

    UserInfoVO currentUser(SecurityUserPrincipal principal);
}
