package com.democracy.module.poll.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
public class PollSaveRequestDTO {

    @NotBlank(message = "Poll title is required")
    @Size(max = 200, message = "Poll title must not exceed 200 characters")
    private String title;

    @Size(max = 2000, message = "Poll description must not exceed 2000 characters")
    private String description;

    @NotNull(message = "Poll type is required")
    private Integer pollType;

    @NotNull(message = "Anonymous flag is required")
    private Boolean anonymous;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime startTime;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime endTime;

    private Integer sortOrder;

    @NotNull(message = "Options are required")
    @Size(min = 2, message = "At least 2 options are required")
    @Valid
    private List<PollOptionRequestDTO> options;
}
