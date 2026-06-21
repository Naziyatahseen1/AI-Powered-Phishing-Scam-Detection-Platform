package com.scamdetector.ai;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AIResponseDTO {
    private String status;
    private int riskScore;
    private List<String> reasons;
    private List<String> keywordsFound;
}
