package com.democracy.module.sys.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.democracy.module.sys.entity.SysAnnouncement;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Update;

@Mapper
public interface SysAnnouncementMapper extends BaseMapper<SysAnnouncement> {

    @Update("""
            UPDATE sys_announcement
            SET deleted = 1, updated_at = CURRENT_TIMESTAMP
            WHERE id = #{id} AND deleted = 0
            """)
    int softDeleteById(@Param("id") Long id);
}
