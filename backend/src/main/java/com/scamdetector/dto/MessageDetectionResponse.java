package com.scamdetector.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class MessageDetectionResponse {
    private String status;
    private int riskScore;
    private List<String> keywordsFound;
}
