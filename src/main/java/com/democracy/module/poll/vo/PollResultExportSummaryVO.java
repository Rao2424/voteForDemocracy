package com.democracy.module.poll.vo;

import com.alibaba.excel.annotation.ExcelProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PollResultExportSummaryVO {

    @ExcelProperty("测评ID")
    private Long pollId;

    @ExcelProperty("测评标题")
    private String title;

    @ExcelProperty("测评类型")
    private String pollTypeLabel;

    @ExcelProperty("匿名模式")
    private String anonymous;

    @ExcelProperty("状态")
    private String statusLabel;

    @ExcelProperty("开始时间")
    private String startTime;

    @ExcelProperty("结束时间")
    private String endTime;

    @ExcelProperty("总投票数")
    private Long totalVotes;

    @ExcelProperty("导出时间")
    private String exportTime;

    public static PollResultExportSummaryVO from(PollResultVO result, String exportTime) {
        return PollResultExportSummaryVO.builder()
                .pollId(result.getPollId())
                .title(result.getTitle())
                .pollTypeLabel(result.getPollTypeLabel())
                .anonymous(Boolean.TRUE.equals(result.getAnonymous()) ? "是" : "否")
                .statusLabel(result.getStatusLabel())
                .startTime(result.getStartTime() == null ? null : result.getStartTime().toString().replace('T', ' '))
                .endTime(result.getEndTime() == null ? null : result.getEndTime().toString().replace('T', ' '))
                .totalVotes(result.getTotalVotes())
                .exportTime(exportTime)
                .build();
    }
}
