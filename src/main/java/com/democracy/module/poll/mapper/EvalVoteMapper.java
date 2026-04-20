package com.democracy.module.poll.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.democracy.module.poll.entity.EvalVote;
import com.democracy.module.poll.vo.PollVoteCountVO;
import com.democracy.module.dashboard.vo.DashboardTrendVO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

import java.time.LocalDateTime;
import java.util.List;

@Mapper
public interface EvalVoteMapper extends BaseMapper<EvalVote> {

    @Select("""
            SELECT COUNT(*)
            FROM eval_vote
            WHERE poll_id = #{pollId} AND deleted = 0
            """)
    long countByPollId(@Param("pollId") Long pollId);

    @Select("""
            <script>
            SELECT poll_id AS pollId, COUNT(*) AS voteCount
            FROM eval_vote
            WHERE deleted = 0
              AND poll_id IN
              <foreach collection="pollIds" item="pollId" open="(" separator="," close=")">
                #{pollId}
              </foreach>
            GROUP BY poll_id
            </script>
            """)
    List<PollVoteCountVO> selectVoteCountsByPollIds(@Param("pollIds") List<Long> pollIds);

    @Select("""
            SELECT CAST(submit_time AS DATE) AS day, COUNT(*) AS voteCount
            FROM eval_vote
            WHERE deleted = 0 AND submit_time >= #{startTime}
            GROUP BY CAST(submit_time AS DATE)
            ORDER BY day ASC
            """)
    List<DashboardTrendVO> selectVoteTrend(@Param("startTime") LocalDateTime startTime);

    @Select("""
            SELECT COUNT(*)
            FROM eval_vote
            WHERE deleted = 0
            """)
    long countAllVotes();
}
