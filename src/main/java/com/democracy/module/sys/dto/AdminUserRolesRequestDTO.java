package com.democracy.module.sys.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.List;

@Data
public class AdminUserRolesRequestDTO {

    @NotNull(message = "Role ids are required")
    @Valid
    private List<Long> roleIds;
}
