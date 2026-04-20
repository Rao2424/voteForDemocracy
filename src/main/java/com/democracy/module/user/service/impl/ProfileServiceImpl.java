package com.democracy.module.user.service.impl;

import com.democracy.common.exception.BusinessException;
import com.democracy.common.exception.ErrorCode;
import com.democracy.common.security.SecurityUserPrincipal;
import com.democracy.module.sys.entity.SysUser;
import com.democracy.module.sys.mapper.SysUserMapper;
import com.democracy.module.sys.service.SysUserService;
import com.democracy.module.sys.vo.UserInfoVO;
import com.democracy.module.user.dto.PasswordChangeRequestDTO;
import com.democracy.module.user.dto.ProfileUpdateRequestDTO;
import com.democracy.module.user.service.ProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ProfileServiceImpl implements ProfileService {

    private final SysUserService sysUserService;
    private final SysUserMapper sysUserMapper;
    private final PasswordEncoder passwordEncoder;

    @Override
    public UserInfoVO current(SecurityUserPrincipal principal) {
        SysUser user = loadCurrentUser(principal);
        return UserInfoVO.from(user, principal.getRoleCodes(), principal.getPermissionCodes());
    }

    @Override
    @Transactional
    public UserInfoVO update(SecurityUserPrincipal principal, ProfileUpdateRequestDTO request) {
        SysUser user = loadCurrentUser(principal);
        boolean changed = false;

        String realName = trimToNull(request.getRealName());
        String phone = trimToNull(request.getPhone());
        String email = trimToNull(request.getEmail());
        String avatarUrl = trimToNull(request.getAvatarUrl());

        if (realName != null) {
            user.setRealName(realName);
            changed = true;
        }
        if (phone != null) {
            user.setPhone(phone);
            changed = true;
        }
        if (email != null) {
            user.setEmail(email);
            changed = true;
        }
        if (avatarUrl != null) {
            user.setAvatarUrl(avatarUrl);
            changed = true;
        }

        if (!changed) {
            throw new BusinessException(ErrorCode.VALIDATION_ERROR, "At least one profile field must be provided");
        }

        int updated = sysUserMapper.updateById(user);
        if (updated == 0) {
            throw new BusinessException(ErrorCode.NOT_FOUND, "User not found");
        }
        return current(principal);
    }

    @Override
    @Transactional
    public void changePassword(SecurityUserPrincipal principal, PasswordChangeRequestDTO request) {
        SysUser user = loadCurrentUser(principal);
        if (!passwordEncoder.matches(request.getOldPassword(), user.getPasswordHash())) {
            throw new BusinessException(ErrorCode.VALIDATION_ERROR, "Current password is incorrect");
        }
        if (!StringUtils.hasText(request.getNewPassword()) || !request.getNewPassword().equals(request.getConfirmPassword())) {
            throw new BusinessException(ErrorCode.VALIDATION_ERROR, "New password and confirm password do not match");
        }
        if (passwordEncoder.matches(request.getNewPassword(), user.getPasswordHash())) {
            throw new BusinessException(ErrorCode.VALIDATION_ERROR, "New password must be different from the current password");
        }
        user.setPasswordHash(passwordEncoder.encode(request.getNewPassword()));
        int updated = sysUserMapper.updateById(user);
        if (updated == 0) {
            throw new BusinessException(ErrorCode.NOT_FOUND, "User not found");
        }
    }

    private SysUser loadCurrentUser(SecurityUserPrincipal principal) {
        SysUser user = sysUserService.findByUsername(principal.getUsername());
        if (user == null || (user.getDeleted() != null && user.getDeleted() == 1)) {
            throw new BusinessException(ErrorCode.NOT_FOUND, "User not found");
        }
        if (user.getStatus() == null || user.getStatus() == 0) {
            throw new BusinessException(ErrorCode.USER_DISABLED);
        }
        return user;
    }

    private String trimToNull(String value) {
        if (!StringUtils.hasText(value)) {
            return null;
        }
        return value.trim();
    }
}
