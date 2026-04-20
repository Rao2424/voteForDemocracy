package com.democracy.module.poll.vo;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class UserHomeVO {

    private long totalPolls;

    private long activePolls;

    private long endedPolls;

    private long totalVotes;

    private List<PollListItemVO> latestPolls;

    private List<PollListItemVO> hotPolls;

    private List<PollListItemVO> endingSoonPolls;
}
