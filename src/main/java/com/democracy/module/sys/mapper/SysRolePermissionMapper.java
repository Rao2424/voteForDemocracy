package com.democracy.module.sys.mapper;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Delete;
import org.apache.ibatis.annotations.Insert;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface SysRolePermissionMapper {

    @Select("""
            SELECT DISTINCT p.permission_code
            FROM sys_user_role ur
            INNER JOIN sys_role_permission rp ON ur.role_id = rp.role_id
            INNER JOIN sys_permission p ON rp.permission_id = p.id
            WHERE ur.user_id = #{userId} AND p.deleted = 0
            """)
    List<String> selectPermissionCodesByUserId(@Param("userId") Long userId);

    @Select("""
            SELECT permission_id
            FROM sys_role_permission
            WHERE role_id = #{roleId}
            """)
    List<Long> selectPermissionIdsByRoleId(@Param("roleId") Long roleId);

    @Delete("""
            DELETE FROM sys_role_permission
            WHERE role_id = #{roleId}
            """)
    int deleteByRoleId(@Param("roleId") Long roleId);

    @Delete("""
            DELETE FROM sys_role_permission
            WHERE permission_id = #{permissionId}
            """)
    int deleteByPermissionId(@Param("permissionId") Long permissionId);

    @Insert("""
            INSERT INTO sys_role_permission (role_id, permission_id, created_at)
            VALUES (#{roleId}, #{permissionId}, CURRENT_TIMESTAMP)
            """)
    int insertRolePermission(@Param("roleId") Long roleId, @Param("permissionId") Long permissionId);
}
