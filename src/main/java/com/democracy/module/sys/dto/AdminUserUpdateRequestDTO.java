package com.democracy.module.sys.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.util.List;

@Data
public class AdminUserUpdateRequestDTO {

    @Size(max = 64, message = "Real name must not exceed 64 characters")
    private String realName;

    @Size(max = 20, message = "Phone must not exceed 20 characters")
    private String phone;

    @Size(max = 128, message = "Email must not exceed 128 characters")
    private String email;

    @Size(max = 255, message = "Avatar url must not exceed 255 characters")
    private String avatarUrl;

    @Min(value = 0, message = "Status is invalid")
    @Max(value = 1, message = "Status is invalid")
    private Integer status;

    @Size(min = 6, max = 64, message = "Password must be between 6 and 64 characters")
    private String password;

    @Valid
    private List<Long> roleIds;
}
