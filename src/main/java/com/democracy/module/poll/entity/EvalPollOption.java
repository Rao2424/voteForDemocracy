package com.democracy.module.poll.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import com.democracy.common.entity.BaseEntity;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = true)
@TableName("eval_poll_option")
public class EvalPollOption extends BaseEntity {

    @TableId(type = IdType.AUTO)
    private Long id;

    private Long pollId;

    private String optionName;

    private String optionDesc;

    private Integer sortOrder;

    private Integer status;
}
