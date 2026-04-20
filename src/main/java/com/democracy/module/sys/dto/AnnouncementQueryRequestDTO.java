package com.democracy.module.sys.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.Data;

@Data
public class AnnouncementQueryRequestDTO {

    @Min(value = 1, message = "Page number must be at least 1")
    private long pageNo = 1;

    @Min(value = 1, message = "Page size must be at least 1")
    @Max(value = 100, message = "Page size must not exceed 100")
    private long pageSize = 10;

    private String keyword;

    @Min(value = 0, message = "Status is invalid")
    @Max(value = 2, message = "Status is invalid")
    private Integer status;
}
