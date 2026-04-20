package com.democracy.module.poll.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class PollOptionRequestDTO {

    @NotBlank(message = "Option name is required")
    @Size(max = 200, message = "Option name must not exceed 200 characters")
    private String optionName;

    @Size(max = 500, message = "Option description must not exceed 500 characters")
    private String optionDesc;

    private Integer sortOrder;

    private Integer status;
}
