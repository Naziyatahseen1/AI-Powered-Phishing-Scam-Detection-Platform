package com.scamdetector.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class MessageDetectionRequest {

    @NotBlank(message = "Message is required")
    private String message;
}
