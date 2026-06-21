package com.scamdetector.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class EmailDetectionRequest {

    @NotBlank(message = "Subject is required")
    private String subject;

    @NotBlank(message = "Content is required")
    private String content;
}
