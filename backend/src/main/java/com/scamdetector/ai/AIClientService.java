package com.scamdetector.ai;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import java.time.Duration;
import java.util.Optional;

@Service
@Slf4j
public class AIClientService {

    @Autowired
    private WebClient aiWebClient;

    /**
     * Call Python FastAPI URL checks.
     * Fallback to local evaluation if unreachable or times out.
     */
    public Optional<AIResponseDTO> checkUrl(String url) {
        try {
            AIRequestDTO request = AIRequestDTO.builder().url(url).build();
            AIResponseDTO response = aiWebClient.post()
                    .uri("/ai/url-check")
                    .bodyValue(request)
                    .retrieve()
                    .bodyToMono(AIResponseDTO.class)
                    .timeout(Duration.ofSeconds(3)) // 3 seconds timeout
                    .block();
            return Optional.ofNullable(response);
        } catch (Exception e) {
            log.error("AI service /ai/url-check is unavailable. Reason: {}. Triggering local fallback check.",
                    e.getMessage());
            return Optional.empty();
        }
    }

    /**
     * Call Python FastAPI message checks.
     * Fallback to local evaluation if unreachable or times out.
     */
    public Optional<AIResponseDTO> checkMessage(String message) {
        try {
            AIRequestDTO request = AIRequestDTO.builder().message(message).build();
            AIResponseDTO response = aiWebClient.post()
                    .uri("/ai/message-check")
                    .bodyValue(request)
                    .retrieve()
                    .bodyToMono(AIResponseDTO.class)
                    .timeout(Duration.ofSeconds(3))
                    .block();
            return Optional.ofNullable(response);
        } catch (Exception e) {
            log.error("AI service /ai/message-check is unavailable. Reason: {}. Triggering local fallback check.",
                    e.getMessage());
            return Optional.empty();
        }
    }

    /**
     * Call Python FastAPI email checks.
     * Fallback to local evaluation if unreachable or times out.
     */
    public Optional<AIResponseDTO> checkEmail(String subject, String content) {
        try {
            AIRequestDTO request = AIRequestDTO.builder()
                    .subject(subject)
                    .content(content)
                    .build();
            AIResponseDTO response = aiWebClient.post()
                    .uri("/ai/email-check")
                    .bodyValue(request)
                    .retrieve()
                    .bodyToMono(AIResponseDTO.class)
                    .timeout(Duration.ofSeconds(3))
                    .block();
            return Optional.ofNullable(response);
        } catch (Exception e) {
            log.error("AI service /ai/email-check is unavailable. Reason: {}. Triggering local fallback check.",
                    e.getMessage());
            return Optional.empty();
        }
    }
}
