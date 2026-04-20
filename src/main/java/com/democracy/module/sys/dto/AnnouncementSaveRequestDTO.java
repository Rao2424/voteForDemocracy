package com.democracy.module.sys.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class AnnouncementSaveRequestDTO {

    @NotBlank(message = "Announcement title is required")
    @Size(max = 200, message = "Announcement title must not exceed 200 characters")
    private String title;

    @NotBlank(message = "Announcement content is required")
    @Size(max = 20000, message = "Announcement content must not exceed 20000 characters")
    private String content;

    @NotNull(message = "Announcement status is required")
    @Min(value = 0, message = "Status is invalid")
    @Max(value = 2, message = "Status is invalid")
    private Integer status;
}
