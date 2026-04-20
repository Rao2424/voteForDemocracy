package com.democracy.module.poll.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.democracy.module.poll.entity.EvalFavorite;
import com.democracy.module.user.vo.FavoriteListItemVO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface EvalFavoriteMapper extends BaseMapper<EvalFavorite> {

    @Select("""
            SELECT COUNT(*)
            FROM eval_favorite f
            JOIN eval_poll p ON p.id = f.poll_id AND p.deleted = 0
            WHERE f.user_id = #{userId}
            """)
    long countVisibleByUserId(@Param("userId") Long userId);

    @Select("""
            SELECT
                f.id AS favoriteId,
                f.poll_id AS pollId,
                f.created_at AS favoriteAt,
                p.title AS title,
                p.description AS description,
                p.poll_type AS pollType,
                p.anonymous AS anonymous,
                p.start_time AS startTime,
                p.end_time AS endTime,
                p.published_at AS publishedAt,
                p.creator_id AS creatorId,
                p.sort_order AS sortOrder,
                COUNT(v.id) AS voteCount
            FROM eval_favorite f
            JOIN eval_poll p ON p.id = f.poll_id AND p.deleted = 0
            LEFT JOIN eval_vote v ON v.poll_id = p.id AND v.deleted = 0
            WHERE f.user_id = #{userId}
            GROUP BY
                f.id, f.poll_id, f.created_at,
                p.id, p.title, p.description, p.poll_type, p.anonymous,
                p.start_time, p.end_time, p.published_at, p.creator_id, p.sort_order
            ORDER BY f.created_at DESC, f.id DESC
            LIMIT #{limit} OFFSET #{offset}
            """)
    java.util.List<FavoriteListItemVO> selectFavoritePage(@Param("userId") Long userId,
                                                          @Param("limit") long limit,
                                                          @Param("offset") long offset);
}
