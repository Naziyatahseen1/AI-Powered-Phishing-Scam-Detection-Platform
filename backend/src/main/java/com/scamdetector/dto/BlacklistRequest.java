package com.scamdetector.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class BlacklistRequest {

    @NotBlank(message = "Domain name is required")
    private String domain;
}
