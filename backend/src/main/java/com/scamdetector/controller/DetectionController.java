package com.scamdetector.controller;

import com.scamdetector.dto.*;
import com.scamdetector.service.DetectionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/detect")
@Tag(name = "Phishing & Scam Detection Controller", description = "Endpoints for scanning URLs, messages, and emails")
@SecurityRequirement(name = "Bearer Authentication")
public class DetectionController {

    @Autowired
    private DetectionService detectionService;

    @PostMapping("/url")
    @Operation(summary = "Analyze a URL for phishing indicator indicators")
    public ResponseEntity<UrlDetectionResponse> scanUrl(@Valid @RequestBody UrlDetectionRequest request) {
        UrlDetectionResponse response = detectionService.detectUrl(request.getUrl());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/message")
    @Operation(summary = "Analyze a text message for scam phishing words")
    public ResponseEntity<MessageDetectionResponse> scanMessage(@Valid @RequestBody MessageDetectionRequest request) {
        MessageDetectionResponse response = detectionService.detectMessage(request.getMessage());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/email")
    @Operation(summary = "Analyze an email subject and body for threat vectors")
    public ResponseEntity<EmailDetectionResponse> scanEmail(@Valid @RequestBody EmailDetectionRequest request) {
        EmailDetectionResponse response = detectionService.detectEmail(request.getSubject(), request.getContent());
        return ResponseEntity.ok(response);
    }
}
