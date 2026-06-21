package com.scamdetector.repository;

import com.scamdetector.entity.PhishingKeyword;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface PhishingKeywordRepository extends JpaRepository<PhishingKeyword, Long> {
    Optional<PhishingKeyword> findByKeyword(String keyword);
    boolean existsByKeyword(String keyword);
}
