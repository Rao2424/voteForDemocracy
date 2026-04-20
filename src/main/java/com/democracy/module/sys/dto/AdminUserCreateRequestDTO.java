package com.democracy.module.sys.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.util.List;

@Data
public class AdminUserCreateRequestDTO {

    @NotBlank(message = "Username is required")
    @Size(max = 64, message = "Username must not exceed 64 characters")
    private String username;

    @NotBlank(message = "Password is required")
    @Size(min = 6, max = 64, message = "Password must be between 6 and 64 characters")
    private String password;

    @Size(max = 64, message = "Real name must not exceed 64 characters")
    private String realName;

    @Size(max = 20, message = "Phone must not exceed 20 characters")
    private String phone;

    @Size(max = 128, message = "Email must not exceed 128 characters")
    private String email;

    @Size(max = 255, message = "Avatar url must not exceed 255 characters")
    private String avatarUrl;

    @NotNull(message = "Status is required")
    private Integer status;

    @Valid
    private List<Long> roleIds;
}
