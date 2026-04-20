package com.democracy.common.security;

import com.democracy.common.exception.BusinessException;
import com.democracy.common.exception.ErrorCode;
import com.democracy.module.sys.entity.SysUser;
import com.democracy.module.sys.service.SysUserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final SysUserService sysUserService;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        SysUser user = sysUserService.findByUsername(username);
        if (user == null) {
            throw new BusinessException(ErrorCode.LOGIN_FAILED, "账号或密码错误");
        }
        if (user.getStatus() == null || user.getStatus() == 0) {
            throw new BusinessException(ErrorCode.USER_DISABLED);
        }
        return SecurityUserPrincipal.of(
                user,
                sysUserService.listRoleCodesByUserId(user.getId()),
                sysUserService.listPermissionCodesByUserId(user.getId())
        );
    }
}
