package com.democracy.module.sys.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class AdminPermissionSaveRequestDTO {

    @NotBlank(message = "Permission code is required")
    @Size(max = 128, message = "Permission code must not exceed 128 characters")
    private String permissionCode;

    @NotBlank(message = "Permission name is required")
    @Size(max = 128, message = "Permission name must not exceed 128 characters")
    private String permissionName;

    @NotNull(message = "Resource type is required")
    @Min(value = 1, message = "Resource type is invalid")
    @Max(value = 3, message = "Resource type is invalid")
    private Integer resourceType;

    @Size(max = 16, message = "Request method must not exceed 16 characters")
    private String requestMethod;

    @Size(max = 255, message = "Request path must not exceed 255 characters")
    private String requestPath;

    private Long parentId;

    private Integer sortOrder;

    @NotNull(message = "Status is required")
    @Min(value = 0, message = "Status is invalid")
    @Max(value = 1, message = "Status is invalid")
    private Integer status;
}
