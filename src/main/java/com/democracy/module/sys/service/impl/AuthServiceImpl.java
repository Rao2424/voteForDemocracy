package com.democracy.module.sys.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.democracy.common.exception.BusinessException;
import com.democracy.common.exception.ErrorCode;
import com.democracy.common.security.JwtTokenProvider;
import com.democracy.common.security.SecurityUserPrincipal;
import com.democracy.module.sys.dto.LoginRequestDTO;
import com.democracy.module.sys.dto.RegisterRequestDTO;
import com.democracy.module.sys.entity.SysRole;
import com.democracy.module.sys.entity.SysUser;
import com.democracy.module.sys.mapper.SysRoleMapper;
import com.democracy.module.sys.mapper.SysUserMapper;
import com.democracy.module.sys.mapper.SysUserRoleMapper;
import com.democracy.module.sys.service.AuthService;
import com.democracy.module.sys.service.SysUserService;
import com.democracy.module.sys.vo.LoginVO;
import com.democracy.module.sys.vo.UserInfoVO;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider jwtTokenProvider;
    private final SysUserService sysUserService;
    private final SysUserMapper sysUserMapper;
    private final SysUserRoleMapper sysUserRoleMapper;
    private final SysRoleMapper sysRoleMapper;
    private final PasswordEncoder passwordEncoder;

    @Override
    public LoginVO login(LoginRequestDTO request) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword())
            );
            SecurityUserPrincipal principal = (SecurityUserPrincipal) authentication.getPrincipal();
            sysUserService.updateLastLogin(principal.getUserId());

            return LoginVO.of(
                    jwtTokenProvider.generateToken(principal),
                    "Bearer",
                    LocalDateTime.now().plusSeconds(jwtTokenProvider.getTokenValiditySeconds()),
                    UserInfoVO.from(principal)
            );
        } catch (BusinessException ex) {
            throw ex;
        } catch (Exception ex) {
            throw new BusinessException(ErrorCode.LOGIN_FAILED);
        }
    }

    @Override
    @Transactional
    public LoginVO register(RegisterRequestDTO request) {
        if (!request.getPassword().equals(request.getConfirmPassword())) {
            throw new BusinessException(ErrorCode.VALIDATION_ERROR, "两次密码输入不一致");
        }

        String username = request.getUsername().trim();
        long count = sysUserMapper.selectCount(new LambdaQueryWrapper<SysUser>()
                .eq(SysUser::getDeleted, 0)
                .eq(SysUser::getUsername, username));
        if (count > 0) {
            throw new BusinessException(ErrorCode.CONFLICT, "用户名已被占用");
        }

        SysUser user = new SysUser();
        user.setUsername(username);
        user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
        user.setRealName(StringUtils.hasText(request.getRealName()) ? request.getRealName().trim() : null);
        user.setStatus(1);
        sysUserMapper.insert(user);

        SysRole userRole = sysRoleMapper.selectOne(new LambdaQueryWrapper<SysRole>()
                .eq(SysRole::getRoleCode, "USER")
                .eq(SysRole::getDeleted, 0)
                .last("LIMIT 1"));
        if (userRole != null) {
            sysUserRoleMapper.insertUserRole(user.getId(), userRole.getId());
        }

        List<String> roles = sysUserService.listRoleCodesByUserId(user.getId());
        List<String> permissions = sysUserService.listPermissionCodesByUserId(user.getId());
        SecurityUserPrincipal principal = new SecurityUserPrincipal(user, roles, permissions);

        return LoginVO.of(
                jwtTokenProvider.generateToken(principal),
                "Bearer",
                LocalDateTime.now().plusSeconds(jwtTokenProvider.getTokenValiditySeconds()),
                UserInfoVO.from(user, roles, permissions)
        );
    }

    @Override
    public UserInfoVO currentUser(SecurityUserPrincipal principal) {
        if (principal == null) {
            throw new BusinessException(ErrorCode.UNAUTHORIZED);
        }
        return UserInfoVO.from(principal);
    }
}
