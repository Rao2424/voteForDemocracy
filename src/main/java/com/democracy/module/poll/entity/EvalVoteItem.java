package com.democracy.module.poll.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import com.democracy.common.entity.BaseEntity;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = true)
@TableName("eval_vote_item")
public class EvalVoteItem extends BaseEntity {

    @TableId(type = IdType.AUTO)
    private Long id;

    private Long voteId;

    private Long optionId;

    private Integer scoreValue;
}
