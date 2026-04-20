package com.democracy.module.poll.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableName;
import com.democracy.common.entity.BaseEntity;
import lombok.Data;
import lombok.EqualsAndHashCode;

import java.time.LocalDateTime;

@Data
@EqualsAndHashCode(callSuper = true)
@TableName("eval_poll")
public class EvalPoll extends BaseEntity {

    @TableId(type = IdType.AUTO)
    private Long id;

    private String title;

    private String description;

    private Integer pollType;

    private Integer anonymous;

    private LocalDateTime startTime;

    private LocalDateTime endTime;

    private Long creatorId;

    @TableField("published_at")
    private LocalDateTime publishedAt;

    private Integer sortOrder;
}
