package com.democracy.module.sys.service;

import com.democracy.module.sys.entity.SysUser;

import java.util.List;

public interface SysUserService {

    SysUser findByUsername(String username);

    List<String> listRoleCodesByUserId(Long userId);

    List<String> listPermissionCodesByUserId(Long userId);

    void updateLastLogin(Long userId);
}
