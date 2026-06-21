package com.scamdetector.service;

import com.scamdetector.ai.AIClientService;
import com.scamdetector.ai.AIResponseDTO;
import com.scamdetector.dto.*;
import com.scamdetector.entity.PhishingKeyword;
import com.scamdetector.entity.ScanHistory;
import com.scamdetector.entity.User;
import com.scamdetector.exception.BadRequestException;
import com.scamdetector.exception.ResourceNotFoundException;
import com.scamdetector.repository.PhishingKeywordRepository;
import com.scamdetector.repository.ScanHistoryRepository;
import com.scamdetector.repository.UserRepository;
import com.scamdetector.util.SecurityUtils;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.net.URI;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
@Slf4j
public class DetectionService {

    @Autowired
    private AIClientService aiClientService;

    @Autowired
    private ScanHistoryRepository scanHistoryRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BlacklistService blacklistService;

    @Autowired
    private PhishingKeywordRepository phishingKeywordRepository;

    private static final Pattern IPV4_PATTERN = Pattern.compile("^\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}$");
    private static final List<String> SUSPICIOUS_URL_KEYWORDS = Arrays.asList(
            "login", "verify", "secure", "update", "bank", "free", "signin",
            "account", "paypal", "support", "billing", "recover", "claim"
    );

    @Transactional
    public UrlDetectionResponse detectUrl(String url) {
        User user = getCurrentAuthenticatedUser();
        UrlDetectionResponse response;

        // Try AI check first
        Optional<AIResponseDTO> aiResponse = aiClientService.checkUrl(url);

        if (aiResponse.isPresent()) {
            AIResponseDTO r = aiResponse.get();
            response = UrlDetectionResponse.builder()
                    .status(r.getStatus())
                    .riskScore(r.getRiskScore())
                    .reasons(r.getReasons() != null ? r.getReasons() : new ArrayList<>())
                    .build();
            log.info("URL detection completed using AI microservice for URL: {}", url);
        } else {
            // Fallback rule-based
            response = evaluateUrlLocally(url);
            log.info("URL detection completed using local fallback rules for URL: {}", url);
        }

        // Save scan in database
        ScanHistory history = ScanHistory.builder()
                .user(user)
                .scanType("URL")
                .inputData(url)
                .detectionResult(response.getStatus())
                .riskScore(response.getRiskScore())
                .build();
        scanHistoryRepository.save(history);

        return response;
    }

    @Transactional
    public MessageDetectionResponse detectMessage(String message) {
        User user = getCurrentAuthenticatedUser();
        MessageDetectionResponse response;

        // Try AI check first
        Optional<AIResponseDTO> aiResponse = aiClientService.checkMessage(message);

        if (aiResponse.isPresent()) {
            AIResponseDTO r = aiResponse.get();
            response = MessageDetectionResponse.builder()
                    .status(r.getStatus())
                    .riskScore(r.getRiskScore())
                    .keywordsFound(r.getKeywordsFound() != null ? r.getKeywordsFound() : new ArrayList<>())
                    .build();
            log.info("Message detection completed using AI microservice.");
        } else {
            // Fallback rule-based
            response = evaluateMessageLocally(message);
            log.info("Message detection completed using local fallback rules.");
        }

        // Save scan in database
        ScanHistory history = ScanHistory.builder()
                .user(user)
                .scanType("MESSAGE")
                .inputData(message)
                .detectionResult(response.getStatus())
                .riskScore(response.getRiskScore())
                .build();
        scanHistoryRepository.save(history);

        return response;
    }

    @Transactional
    public EmailDetectionResponse detectEmail(String subject, String content) {
        User user = getCurrentAuthenticatedUser();
        EmailDetectionResponse response;

        // Try AI check first
        Optional<AIResponseDTO> aiResponse = aiClientService.checkEmail(subject, content);

        if (aiResponse.isPresent()) {
            AIResponseDTO r = aiResponse.get();
            response = EmailDetectionResponse.builder()
                    .status(r.getStatus())
                    .riskScore(r.getRiskScore())
                    .reasons(r.getReasons() != null ? r.getReasons() : new ArrayList<>())
                    .build();
            log.info("Email detection completed using AI microservice.");
        } else {
            // Fallback rule-based
            response = evaluateEmailLocally(subject, content);
            log.info("Email detection completed using local fallback rules.");
        }

        // Save scan in database
        String combinedInput = "Subject: " + subject + "\nContent: " + content;
        ScanHistory history = ScanHistory.builder()
                .user(user)
                .scanType("EMAIL")
                .inputData(combinedInput)
                .detectionResult(response.getStatus())
                .riskScore(response.getRiskScore())
                .build();
        scanHistoryRepository.save(history);

        return response;
    }

    @Transactional(readOnly = true)
    public List<ScanHistory> getUserScanHistory() {
        User user = getCurrentAuthenticatedUser();
        return scanHistoryRepository.findByUserIdOrderByScanDateDesc(user.getId());
    }

    @Transactional(readOnly = true)
    public List<ScanHistory> getAllScanHistory() {
        return scanHistoryRepository.findAll();
    }

    @Transactional(readOnly = true)
    public ScanHistory getScanHistoryById(Long id) {
        User user = getCurrentAuthenticatedUser();
        ScanHistory scan = scanHistoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Scan history not found with id: " + id));

        // Authorization check: users can only see their own scan history unless they are an ADMIN
        if (!scan.getUser().getId().equals(user.getId()) && !user.getRole().name().equals("ADMIN")) {
            throw new BadRequestException("You are not authorized to view this scan history");
        }

        return scan;
    }

    @Transactional
    public void deleteScanHistoryById(Long id) {
        User user = getCurrentAuthenticatedUser();
        ScanHistory scan = scanHistoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Scan history not found with id: " + id));

        // Authorization check: users can only delete their own scan history unless they are an ADMIN
        if (!scan.getUser().getId().equals(user.getId()) && !user.getRole().name().equals("ADMIN")) {
            throw new BadRequestException("You are not authorized to delete this scan history");
        }

        scanHistoryRepository.delete(scan);
    }

    private User getCurrentAuthenticatedUser() {
        String email = SecurityUtils.getCurrentUserEmail()
                .orElseThrow(() -> new BadRequestException("User must be authenticated to perform this operation"));
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Authenticated user details not found in registry"));
    }

    /**
     * Fallback URL Detection Logic
     */
    private UrlDetectionResponse evaluateUrlLocally(String urlStr) {
        int riskScore = 0;
        List<String> reasons = new ArrayList<>();

        String host = extractHost(urlStr);

        // Rule 1: Local database blacklist check (High Alert)
        if (blacklistService.isDomainBlacklisted(host)) {
            return UrlDetectionResponse.builder()
                    .status("PHISHING")
                    .riskScore(100)
                    .reasons(Arrays.asList("Domain is blacklisted in local database"))
                    .build();
        }

        // Rule 2: Protocol check
        if (urlStr.toLowerCase().startsWith("http://")) {
            riskScore += 25;
            reasons.add("Insecure protocol (HTTP instead of HTTPS)");
        } else if (!urlStr.toLowerCase().startsWith("https://")) {
            riskScore += 15;
            reasons.add("Missing secure protocol schema");
        }

        // Rule 3: Raw IP address usage
        if (host != null && IPV4_PATTERN.matcher(host).matches()) {
            riskScore += 35;
            reasons.add("URL uses raw IP address instead of domain hostname");
        }

        // Rule 4: URL length
        if (urlStr.length() > 75) {
            riskScore += 15;
            reasons.add("Suspiciously long URL path (exceeds 75 characters)");
        }

        // Rule 5: Subdomains count
        if (host != null) {
            String[] parts = host.split("\\.");
            if (parts.length > 4) {
                riskScore += 20;
                reasons.add("Too many subdomains parsed (" + parts.length + ")");
            }
        }

        // Rule 6: Special character checks
        if (urlStr.contains("@")) {
            riskScore += 20;
            reasons.add("URL contains '@' user-info redirect token");
        }
        long hyphenCount = urlStr.chars().filter(ch -> ch == '-').count();
        if (hyphenCount > 3) {
            riskScore += 10;
            reasons.add("Excessive hyphens in URL string");
        }

        // Rule 7: Suspicious URL keywords
        for (String kw : SUSPICIOUS_URL_KEYWORDS) {
            if (urlStr.toLowerCase().contains(kw)) {
                riskScore += 15;
                reasons.add("URL contains sensitive keyword: " + kw);
                break; // add reason once
            }
        }

        riskScore = Math.min(riskScore, 100);
        String status = (riskScore >= 50) ? "PHISHING" : "SAFE";

        return UrlDetectionResponse.builder()
                .status(status)
                .riskScore(riskScore)
                .reasons(reasons)
                .build();
    }

    /**
     * Fallback Scam Message Detection Logic
     */
    private MessageDetectionResponse evaluateMessageLocally(String message) {
        int riskScore = 0;
        List<String> keywordsFound = new ArrayList<>();
        String lowerMessage = message.toLowerCase();

        // Retrieve keywords from local database
        List<String> dbKeywords = phishingKeywordRepository.findAll().stream()
                .map(PhishingKeyword::getKeyword)
                .collect(Collectors.toList());

        for (String keyword : dbKeywords) {
            if (lowerMessage.contains(keyword.toLowerCase())) {
                riskScore += 25;
                keywordsFound.add(keyword);
            }
        }

        riskScore = Math.min(riskScore, 100);
        String status = (riskScore >= 50) ? "SCAM" : "SAFE";

        return MessageDetectionResponse.builder()
                .status(status)
                .riskScore(riskScore)
                .keywordsFound(keywordsFound)
                .build();
    }

    /**
     * Fallback Email Phishing Detection Logic
     */
    private EmailDetectionResponse evaluateEmailLocally(String subject, String content) {
        int riskScore = 0;
        List<String> reasons = new ArrayList<>();

        String searchArea = (subject + " " + content).toLowerCase();

        // Rule 1: Urgency Language
        List<String> urgencyKeywords = Arrays.asList(
                "immediately", "urgent", "action required", "suspicious activity",
                "locked", "suspended", "expire", "unauthorized", "attention needed"
        );
        boolean urgencyDetected = false;
        for (String urgency : urgencyKeywords) {
            if (searchArea.contains(urgency)) {
                urgencyDetected = true;
                break;
            }
        }
        if (urgencyDetected) {
            riskScore += 40;
            reasons.add("Urgency language detected");
        }

        // Rule 2: Sensitive Information requests
        List<String> sensitiveKeywords = Arrays.asList(
                "verify your account", "update your banking", "password", "social security",
                "credit card", "pin", "credentials", "security code", "passcode"
        );
        boolean sensitiveRequestDetected = false;
        for (String sensitive : sensitiveKeywords) {
            if (searchArea.contains(sensitive)) {
                sensitiveRequestDetected = true;
                break;
            }
        }
        if (sensitiveRequestDetected) {
            riskScore += 50;
            reasons.add("Sensitive information request");
        }

        // Rule 3: General spam click triggers
        List<String> spamKeywords = Arrays.asList(
                "won", "lottery", "prize", "cash", "click here", "claim now", "free gift"
        );
        for (String spam : spamKeywords) {
            if (searchArea.contains(spam)) {
                riskScore += 15;
                reasons.add("Spam call-to-action detected: '" + spam + "'");
                break;
            }
        }

        riskScore = Math.min(riskScore, 100);
        String status = (riskScore >= 50) ? "PHISHING" : "SAFE";

        return EmailDetectionResponse.builder()
                .status(status)
                .riskScore(riskScore)
                .reasons(reasons)
                .build();
    }

    private String extractHost(String urlStr) {
        try {
            if (!urlStr.startsWith("http://") && !urlStr.startsWith("https://")) {
                urlStr = "https://" + urlStr;
            }
            URI uri = new URI(urlStr);
            String host = uri.getHost();
            return (host != null) ? host : "";
        } catch (Exception e) {
            return "";
        }
    }
}
