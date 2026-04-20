package com.democracy.module.user.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.Data;

@Data
public class FavoriteQueryRequestDTO {

    @Min(value = 1, message = "Page number must be at least 1")
    private long pageNo = 1;

    @Min(value = 1, message = "Page size must be at least 1")
    @Max(value = 100, message = "Page size must not exceed 100")
    private long pageSize = 10;
}
