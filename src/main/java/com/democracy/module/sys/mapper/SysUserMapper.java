package com.democracy.module.sys.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.democracy.module.sys.entity.SysUser;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;
import org.apache.ibatis.annotations.Update;

import java.time.LocalDateTime;

@Mapper
public interface SysUserMapper extends BaseMapper<SysUser> {

    @Select("""
            SELECT id, username, password_hash, real_name, phone, email, avatar_url, status, last_login_at, created_at, updated_at, deleted
            FROM sys_user
            WHERE username = #{username} AND deleted = 0
            LIMIT 1
            """)
    SysUser selectByUsername(@Param("username") String username);

    @Update("""
            UPDATE sys_user
            SET last_login_at = #{lastLoginAt}, updated_at = CURRENT_TIMESTAMP
            WHERE id = #{userId} AND deleted = 0
            """)
    int updateLastLogin(@Param("userId") Long userId, @Param("lastLoginAt") LocalDateTime lastLoginAt);
}
