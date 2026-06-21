package com.scamdetector.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "scan_history")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ScanHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "scan_type", nullable = false, length = 50)
    private String scanType;

    @Column(name = "input_data", nullable = false, columnDefinition = "TEXT")
    private String inputData;

    @Column(name = "detection_result", nullable = false, length = 50)
    private String detectionResult;

    @Column(name = "risk_score", nullable = false)
    private int riskScore;

    @CreationTimestamp
    @Column(name = "scan_date", nullable = false, updatable = false)
    private LocalDateTime scanDate;
}
