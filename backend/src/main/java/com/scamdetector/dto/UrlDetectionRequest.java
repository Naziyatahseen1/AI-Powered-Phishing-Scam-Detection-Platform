package com.scamdetector.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class UrlDetectionRequest {

    @NotBlank(message = "URL is required")
    private String url;
}
