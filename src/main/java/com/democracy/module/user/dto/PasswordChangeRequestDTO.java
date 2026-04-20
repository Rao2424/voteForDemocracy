package com.democracy.module.user.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class PasswordChangeRequestDTO {

    @NotBlank(message = "Current password is required")
    @Size(max = 64, message = "Current password must not exceed 64 characters")
    private String oldPassword;

    @NotBlank(message = "New password is required")
    @Size(min = 6, max = 64, message = "New password must be between 6 and 64 characters")
    private String newPassword;

    @NotBlank(message = "Confirm password is required")
    @Size(min = 6, max = 64, message = "Confirm password must be between 6 and 64 characters")
    private String confirmPassword;
}
