package com.scamdetector.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class KeywordRequest {

    @NotBlank(message = "Keyword is required")
    private String keyword;
}
