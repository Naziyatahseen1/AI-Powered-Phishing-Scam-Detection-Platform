package com.scamdetector.controller;

import com.scamdetector.entity.ScanHistory;
import com.scamdetector.service.DetectionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/history")
@Tag(name = "Scan History Controller", description = "Endpoints to query and delete personal scan histories")
@SecurityRequirement(name = "Bearer Authentication")
public class HistoryController {

    @Autowired
    private DetectionService detectionService;

    @GetMapping
    @Operation(summary = "Get the scan history log of the authenticated user")
    public ResponseEntity<List<ScanHistory>> getMyHistory() {
        List<ScanHistory> history = detectionService.getUserScanHistory();
        return ResponseEntity.ok(history);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get detailed report of a specific scan history ID")
    public ResponseEntity<ScanHistory> getHistoryDetails(@PathVariable Long id) {
        ScanHistory scan = detectionService.getScanHistoryById(id);
        return ResponseEntity.ok(scan);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a specific scan entry from personal log history")
    public ResponseEntity<Void> deleteHistory(@PathVariable Long id) {
        detectionService.deleteScanHistoryById(id);
        return ResponseEntity.noContent().build();
    }
}
