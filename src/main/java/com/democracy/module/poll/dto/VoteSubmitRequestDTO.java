package com.democracy.module.poll.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import lombok.Data;

import java.util.List;

@Data
public class VoteSubmitRequestDTO {

    @NotEmpty(message = "Vote items are required")
    @Valid
    private List<VoteItemRequestDTO> items;
}
