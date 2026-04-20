package com.democracy.module.sys.vo;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class AdminPermissionVO {

    private Long id;

    private String permissionCode;

    private String permissionName;

    private Integer resourceType;

    private String resourceTypeLabel;

    private String requestMethod;

    private String requestPath;

    private Long parentId;

    private Integer sortOrder;

    private Integer status;

    private String statusLabel;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime createdAt;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime updatedAt;

    private List<AdminPermissionVO> children;
}
