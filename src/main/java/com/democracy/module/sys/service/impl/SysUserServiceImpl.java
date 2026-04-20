package com.democracy.module.sys.service.impl;

import com.democracy.module.sys.entity.SysUser;
import com.democracy.module.sys.mapper.SysRolePermissionMapper;
import com.democracy.module.sys.mapper.SysUserMapper;
import com.democracy.module.sys.mapper.SysUserRoleMapper;
import com.democracy.module.sys.service.SysUserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SysUserServiceImpl implements SysUserService {

    private final SysUserMapper sysUserMapper;
    private final SysUserRoleMapper sysUserRoleMapper;
    private final SysRolePermissionMapper sysRolePermissionMapper;

    @Override
    public SysUser findByUsername(String username) {
        return sysUserMapper.selectByUsername(username);
    }

    @Override
    public List<String> listRoleCodesByUserId(Long userId) {
        return sysUserRoleMapper.selectRoleCodesByUserId(userId);
    }

    @Override
    public List<String> listPermissionCodesByUserId(Long userId) {
        return sysRolePermissionMapper.selectPermissionCodesByUserId(userId);
    }

    @Override
    @Transactional
    public void updateLastLogin(Long userId) {
        sysUserMapper.updateLastLogin(userId, LocalDateTime.now());
    }
}
