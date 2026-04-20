package com.democracy.module.poll.vo;

import com.alibaba.excel.annotation.ExcelProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PollResultExportRowVO {

    @ExcelProperty("排名")
    private Integer rank;

    @ExcelProperty("选项ID")
    private Long optionId;

    @ExcelProperty("选项名称")
    private String optionName;

    @ExcelProperty("选项描述")
    private String optionDesc;

    @ExcelProperty("排序")
    private Integer sortOrder;

    @ExcelProperty("选择数")
    private Long selectionCount;

    @ExcelProperty("选择占比(%)")
    private BigDecimal selectionRate;

    @ExcelProperty("得分总数")
    private Long scoreCount;

    @ExcelProperty("平均分")
    private BigDecimal averageScore;

    public static PollResultExportRowVO from(PollResultItemVO item, int rank) {
        return PollResultExportRowVO.builder()
                .rank(rank)
                .optionId(item.getOptionId())
                .optionName(item.getOptionName())
                .optionDesc(item.getOptionDesc())
                .sortOrder(item.getSortOrder())
                .selectionCount(item.getSelectionCount())
                .selectionRate(item.getSelectionRate())
                .scoreCount(item.getScoreCount())
                .averageScore(item.getAverageScore())
                .build();
    }
}
