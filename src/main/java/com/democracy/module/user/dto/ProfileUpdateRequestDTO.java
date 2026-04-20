package com.democracy.module.user.dto;

import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class ProfileUpdateRequestDTO {

    @Size(max = 64, message = "Real name must not exceed 64 characters")
    private String realName;

    @Size(max = 20, message = "Phone must not exceed 20 characters")
    private String phone;

    @Size(max = 128, message = "Email must not exceed 128 characters")
    private String email;

    @Size(max = 255, message = "Avatar URL must not exceed 255 characters")
    private String avatarUrl;
}
