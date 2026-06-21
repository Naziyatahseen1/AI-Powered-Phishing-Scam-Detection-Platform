package com.scamdetector.controller;

import com.scamdetector.dto.*;
import com.scamdetector.entity.AuditLog;
import com.scamdetector.entity.BlacklistedDomain;
import com.scamdetector.entity.PhishingKeyword;
import com.scamdetector.entity.ScanHistory;
import com.scamdetector.service.*;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@Tag(name = "Administrator Controller", description = "Endpoints restricted to admins for listing users, scans, and managing blacklists/keywords")
@SecurityRequirement(name = "Bearer Authentication")
public class AdminController {

    @Autowired
    private UserService userService;

    @Autowired
    private DetectionService detectionService;

    @Autowired
    private BlacklistService blacklistService;

    @Autowired
    private KeywordService keywordService;

    @Autowired
    private AuditLogService auditLogService;

    @GetMapping("/users")
    @Operation(summary = "Get list of all registered accounts (Admin only)")
    public ResponseEntity<List<UserProfileResponse>> getUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @GetMapping("/scans")
    @Operation(summary = "Get list of all system scans (Admin only)")
    public ResponseEntity<List<ScanHistory>> getAllScans() {
        return ResponseEntity.ok(detectionService.getAllScanHistory());
    }

    @GetMapping("/blacklist")
    @Operation(summary = "Get list of all blacklisted domains")
    public ResponseEntity<List<BlacklistedDomain>> getBlacklist() {
        return ResponseEntity.ok(blacklistService.getAllDomains());
    }

    @PostMapping("/blacklist")
    @Operation(summary = "Add a suspicious domain host to blacklist database (Admin only)")
    public ResponseEntity<BlacklistedDomain> addBlacklist(@Valid @RequestBody BlacklistRequest request) {
        BlacklistedDomain response = blacklistService.addDomain(request.getDomain());
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @DeleteMapping("/blacklist/{id}")
    @Operation(summary = "Remove a domain host from blacklist database by record ID (Admin only)")
    public ResponseEntity<Void> deleteBlacklist(@PathVariable Long id) {
        blacklistService.deleteDomain(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/keywords")
    @Operation(summary = "Get list of all phishing scam keywords")
    public ResponseEntity<List<PhishingKeyword>> getKeywords() {
        return ResponseEntity.ok(keywordService.getAllKeywords());
    }

    @PostMapping("/keywords")
    @Operation(summary = "Add a scam indicator word to the keyword dictionary (Admin only)")
    public ResponseEntity<PhishingKeyword> addKeyword(@Valid @RequestBody KeywordRequest request) {
        PhishingKeyword response = keywordService.addKeyword(request.getKeyword());
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @DeleteMapping("/keywords/{id}")
    @Operation(summary = "Remove a keyword word from dictionary by ID (Admin only)")
    public ResponseEntity<Void> deleteKeyword(@PathVariable Long id) {
        keywordService.deleteKeyword(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/audit-logs")
    @Operation(summary = "Get list of all system audit logs (Admin only)")
    public ResponseEntity<List<AuditLog>> getAuditLogs() {
        return ResponseEntity.ok(auditLogService.getAllLogs());
    }
}
