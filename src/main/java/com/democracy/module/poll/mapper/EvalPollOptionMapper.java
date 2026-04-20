package com.democracy.module.poll.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.democracy.module.poll.entity.EvalPollOption;
import com.democracy.module.poll.vo.PollResultItemVO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;
import org.apache.ibatis.annotations.Update;

import java.util.List;

@Mapper
public interface EvalPollOptionMapper extends BaseMapper<EvalPollOption> {

    @Select("""
            SELECT id, poll_id, option_name, option_desc, sort_order, status, created_at, updated_at, deleted
            FROM eval_poll_option
            WHERE poll_id = #{pollId} AND deleted = 0
            ORDER BY sort_order ASC, id ASC
            """)
    List<EvalPollOption> selectByPollId(@Param("pollId") Long pollId);

    @Update("""
            UPDATE eval_poll_option
            SET deleted = 1, updated_at = CURRENT_TIMESTAMP
            WHERE poll_id = #{pollId} AND deleted = 0
            """)
    int softDeleteByPollId(@Param("pollId") Long pollId);

    @Select("""
            SELECT
                o.id AS optionId,
                o.option_name AS optionName,
                o.option_desc AS optionDesc,
                o.sort_order AS sortOrder,
                COUNT(v.id) AS selectionCount,
                COUNT(CASE WHEN v.id IS NOT NULL THEN vi.score_value END) AS scoreCount,
                COALESCE(ROUND(AVG(CASE WHEN v.id IS NOT NULL THEN vi.score_value END), 2), 0) AS averageScore
            FROM eval_poll_option o
            LEFT JOIN eval_vote_item vi ON vi.option_id = o.id AND vi.deleted = 0
            LEFT JOIN eval_vote v ON v.id = vi.vote_id AND v.deleted = 0
            WHERE o.poll_id = #{pollId} AND o.deleted = 0
            GROUP BY o.id, o.option_name, o.option_desc, o.sort_order
            ORDER BY selectionCount DESC, averageScore DESC, o.sort_order ASC, o.id ASC
            LIMIT #{limit}
            """)
    List<PollResultItemVO> selectResultItems(@Param("pollId") Long pollId, @Param("limit") int limit);
}
