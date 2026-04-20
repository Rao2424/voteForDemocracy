package com.democracy.module.poll.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import com.democracy.common.entity.BaseEntity;
import lombok.Data;
import lombok.EqualsAndHashCode;

import java.time.LocalDateTime;

@Data
@EqualsAndHashCode(callSuper = true)
@TableName("eval_vote")
public class EvalVote extends BaseEntity {

    @TableId(type = IdType.AUTO)
    private Long id;

    private Long pollId;

    private Long userId;

    private Integer anonymousSnapshot;

    private LocalDateTime submitTime;
}
