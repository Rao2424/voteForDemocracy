package com.democracy.module.poll.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class VoteItemRequestDTO {

    @NotNull(message = "Option id is required")
    private Long optionId;

    @Min(value = 1, message = "Score value must be between 1 and 5")
    @Max(value = 5, message = "Score value must be between 1 and 5")
    private Integer scoreValue;
}
