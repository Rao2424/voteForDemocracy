package com.democracy.module.sys.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.democracy.common.api.PageResponse;
import com.democracy.common.exception.BusinessException;
import com.democracy.common.exception.ErrorCode;
import com.democracy.module.sys.dto.AdminUserCreateRequestDTO;
import com.democracy.module.sys.dto.AdminUserQueryRequestDTO;
import com.democracy.module.sys.dto.AdminUserRolesRequestDTO;
import com.democracy.module.sys.dto.AdminUserStatusRequestDTO;
import com.democracy.module.sys.dto.AdminUserUpdateRequestDTO;
import com.democracy.module.sys.entity.SysRole;
import com.democracy.module.sys.entity.SysUser;
import com.democracy.module.sys.mapper.SysRoleMapper;
import com.democracy.module.sys.mapper.SysUserMapper;
import com.democracy.module.sys.mapper.SysUserRoleMapper;
import com.democracy.module.sys.service.AdminUserService;
import com.democracy.module.sys.vo.AdminUserVO;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.HashSet;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AdminUserServiceImpl implements AdminUserService {

    private final SysUserMapper sysUserMapper;
    private final SysUserRoleMapper sysUserRoleMapper;
    private final SysRoleMapper sysRoleMapper;
    private final PasswordEncoder passwordEncoder;

    @Override
    public PageResponse<AdminUserVO> page(AdminUserQueryRequestDTO request) {
        Page<SysUser> page = new Page<>(request.getPageNo(), request.getPageSize());
        LambdaQueryWrapper<SysUser> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(SysUser::getDeleted, 0);
        if (StringUtils.hasText(request.getKeyword())) {
            String keyword = request.getKeyword().trim();
            wrapper.and(w -> w.like(SysUser::getUsername, keyword)
                    .or().like(SysUser::getRealName, keyword)
                    .or().like(SysUser::getPhone, keyword)
                    .or().like(SysUser::getEmail, keyword));
        }
        if (request.getStatus() != null) {
            wrapper.eq(SysUser::getStatus, request.getStatus());
        }
        wrapper.orderByDesc(SysUser::getCreatedAt).orderByDesc(SysUser::getId);
        Page<SysUser> userPage = sysUserMapper.selectPage(page, wrapper);
        List<AdminUserVO> records = userPage.getRecords().stream()
                .map(this::buildUserVO)
                .toList();
        return PageResponse.<AdminUserVO>builder()
                .total(userPage.getTotal())
                .records(records)
                .build();
    }

    @Override
    public AdminUserVO detail(Long id) {
        return buildUserVO(findUserOrThrow(id));
    }

    @Override
    @Transactional
    public AdminUserVO create(AdminUserCreateRequestDTO request) {
        ensureUsernameAvailable(request.getUsername(), null);
        SysUser user = new SysUser();
        fillUserForCreate(user, request.getRealName(), request.getPhone(), request.getEmail(), request.getAvatarUrl(), request.getStatus());
        user.setUsername(trimToNull(request.getUsername()));
        user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
        sysUserMapper.insert(user);
        replaceUserRoles(user.getId(), request.getRoleIds());
        return detail(user.getId());
    }

    @Override
    @Transactional
    public AdminUserVO update(Long id, AdminUserUpdateRequestDTO request) {
        SysUser user = findUserOrThrow(id);
        if (request.getRealName() != null) {
            user.setRealName(trimToNull(request.getRealName()));
        }
        if (request.getPhone() != null) {
            user.setPhone(trimToNull(request.getPhone()));
        }
        if (request.getEmail() != null) {
            user.setEmail(trimToNull(request.getEmail()));
        }
        if (request.getAvatarUrl() != null) {
            user.setAvatarUrl(trimToNull(request.getAvatarUrl()));
        }
        if (request.getStatus() != null) {
            user.setStatus(request.getStatus());
        }
        if (StringUtils.hasText(request.getPassword())) {
            user.setPasswordHash(passwordEncoder.encode(request.getPassword().trim()));
        }
        sysUserMapper.updateById(user);
        if (request.getRoleIds() != null) {
            replaceUserRoles(id, request.getRoleIds());
        }
        return detail(id);
    }

    @Override
    @Transactional
    public AdminUserVO updateStatus(Long id, AdminUserStatusRequestDTO request) {
        SysUser user = findUserOrThrow(id);
        user.setStatus(request.getStatus());
        sysUserMapper.updateById(user);
        return detail(id);
    }

    @Override
    @Transactional
    public AdminUserVO updateRoles(Long id, AdminUserRolesRequestDTO request) {
        findUserOrThrow(id);
        replaceUserRoles(id, request.getRoleIds());
        return detail(id);
    }

    @Override
    @Transactional
    public void remove(Long id) {
        findUserOrThrow(id);
        SysUser user = new SysUser();
        user.setId(id);
        user.setDeleted(1);
        sysUserMapper.updateById(user);
        sysUserRoleMapper.deleteByUserId(id);
    }

    private void replaceUserRoles(Long userId, List<Long> roleIds) {
        sysUserRoleMapper.deleteByUserId(userId);
        if (roleIds == null || roleIds.isEmpty()) {
            return;
        }
        List<Long> normalizedRoleIds = roleIds.stream()
                .filter(roleId -> roleId != null)
                .distinct()
                .toList();
        ensureRolesExist(normalizedRoleIds);
        for (Long roleId : normalizedRoleIds) {
            sysUserRoleMapper.insertUserRole(userId, roleId);
        }
    }

    private void ensureRolesExist(List<Long> roleIds) {
        if (roleIds == null || roleIds.isEmpty()) {
            return;
        }
        long count = sysRoleMapper.selectCount(new LambdaQueryWrapper<SysRole>()
                .eq(SysRole::getDeleted, 0)
                .in(SysRole::getId, roleIds));
        if (count != new HashSet<>(roleIds).size()) {
            throw new BusinessException(ErrorCode.NOT_FOUND, "One or more roles do not exist");
        }
    }

    private void ensureUsernameAvailable(String username, Long currentUserId) {
        if (!StringUtils.hasText(username)) {
            throw new BusinessException(ErrorCode.VALIDATION_ERROR, "Username is required");
        }
        long count = sysUserMapper.selectCount(new LambdaQueryWrapper<SysUser>()
                .eq(SysUser::getDeleted, 0)
                .eq(SysUser::getUsername, username.trim())
                .ne(currentUserId != null, SysUser::getId, currentUserId));
        if (count > 0) {
            throw new BusinessException(ErrorCode.CONFLICT, "Username already exists");
        }
    }

    private SysUser findUserOrThrow(Long id) {
        SysUser user = sysUserMapper.selectById(id);
        if (user == null || (user.getDeleted() != null && user.getDeleted() == 1)) {
            throw new BusinessException(ErrorCode.NOT_FOUND, "User not found");
        }
        return user;
    }

    private AdminUserVO buildUserVO(SysUser user) {
        List<Long> roleIds = sysUserRoleMapper.selectRoleIdsByUserId(user.getId());
        List<String> roleCodes = sysUserRoleMapper.selectRoleCodesByUserId(user.getId());
        return AdminUserVO.builder()
                .id(user.getId())
                .username(user.getUsername())
                .realName(user.getRealName())
                .phone(user.getPhone())
                .email(user.getEmail())
                .avatarUrl(user.getAvatarUrl())
                .status(user.getStatus())
                .statusLabel(statusLabel(user.getStatus()))
                .lastLoginAt(user.getLastLoginAt())
                .createdAt(user.getCreatedAt())
                .updatedAt(user.getUpdatedAt())
                .roleIds(roleIds)
                .roles(roleCodes)
                .build();
    }

    private void fillUserForCreate(SysUser user, String realName, String phone, String email, String avatarUrl, Integer status) {
        user.setRealName(trimToNull(realName));
        user.setPhone(trimToNull(phone));
        user.setEmail(trimToNull(email));
        user.setAvatarUrl(trimToNull(avatarUrl));
        user.setStatus(status == null ? 1 : status);
    }

    private String statusLabel(Integer status) {
        if (status == null) {
            return "Unknown";
        }
        return status == 1 ? "Enabled" : "Disabled";
    }

    private String trimToNull(String value) {
        if (!StringUtils.hasText(value)) {
            return null;
        }
        return value.trim();
    }
}
