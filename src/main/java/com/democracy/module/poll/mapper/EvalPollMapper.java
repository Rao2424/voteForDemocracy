package com.democracy.module.poll.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.democracy.module.poll.entity.EvalPoll;
import com.democracy.module.dashboard.vo.DashboardCountVO;
import com.democracy.module.dashboard.vo.DashboardTopPollVO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Update;
import org.apache.ibatis.annotations.Select;

import java.time.LocalDateTime;
import java.util.List;

@Mapper
public interface EvalPollMapper extends BaseMapper<EvalPoll> {

    @Update("""
            UPDATE eval_poll
            SET deleted = 1, updated_at = CURRENT_TIMESTAMP
            WHERE id = #{id} AND deleted = 0
            """)
    int softDeleteById(@Param("id") Long id);

    @Select("""
            SELECT lifecycle_status AS code, COUNT(*) AS count
            FROM (
                SELECT CASE
                    WHEN published_at IS NULL OR start_time IS NULL OR end_time IS NULL THEN 0
                    WHEN #{now} < start_time THEN 1
                    WHEN #{now} > end_time THEN 3
                    ELSE 2
                END AS lifecycle_status
                FROM eval_poll
                WHERE deleted = 0
            ) t
            GROUP BY lifecycle_status
            """)
    List<DashboardCountVO> selectLifecycleCounts(@Param("now") LocalDateTime now);

    @Select("""
            SELECT poll_type AS code, COUNT(*) AS count
            FROM eval_poll
            WHERE deleted = 0
            GROUP BY poll_type
            """)
    List<DashboardCountVO> selectPollTypeCounts();

    @Select("""
            SELECT
                p.id AS pollId,
                p.title AS title,
                p.poll_type AS pollType,
                p.anonymous AS anonymous,
                p.start_time AS startTime,
                p.end_time AS endTime,
                p.published_at AS publishedAt,
                COUNT(v.id) AS voteCount
            FROM eval_poll p
            LEFT JOIN eval_vote v ON v.poll_id = p.id AND v.deleted = 0
            WHERE p.deleted = 0
            GROUP BY p.id, p.title, p.poll_type, p.anonymous, p.start_time, p.end_time, p.published_at, p.sort_order
            ORDER BY voteCount DESC, p.sort_order ASC, p.id DESC
            LIMIT #{limit}
            """)
    List<DashboardTopPollVO> selectTopPollsByVoteCount(@Param("limit") int limit);
}
