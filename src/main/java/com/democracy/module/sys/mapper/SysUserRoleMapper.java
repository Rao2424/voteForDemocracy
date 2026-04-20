package com.democracy.module.sys.mapper;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Delete;
import org.apache.ibatis.annotations.Insert;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface SysUserRoleMapper {

    @Select("""
            SELECT DISTINCT r.role_code
            FROM sys_user_role ur
            INNER JOIN sys_role r ON ur.role_id = r.id
            WHERE ur.user_id = #{userId} AND r.deleted = 0
            """)
    List<String> selectRoleCodesByUserId(@Param("userId") Long userId);

    @Select("""
            SELECT role_id
            FROM sys_user_role
            WHERE user_id = #{userId}
            """)
    List<Long> selectRoleIdsByUserId(@Param("userId") Long userId);

    @Delete("""
            DELETE FROM sys_user_role
            WHERE user_id = #{userId}
            """)
    int deleteByUserId(@Param("userId") Long userId);

    @Insert("""
            INSERT INTO sys_user_role (user_id, role_id, created_at)
            VALUES (#{userId}, #{roleId}, CURRENT_TIMESTAMP)
            """)
    int insertUserRole(@Param("userId") Long userId, @Param("roleId") Long roleId);
}
