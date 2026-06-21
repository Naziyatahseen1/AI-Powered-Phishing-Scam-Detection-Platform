package com.scamdetector.service;

import com.scamdetector.entity.PhishingKeyword;
import com.scamdetector.exception.BadRequestException;
import com.scamdetector.exception.ResourceNotFoundException;
import com.scamdetector.repository.PhishingKeywordRepository;
import com.scamdetector.util.SecurityUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class KeywordService {

    @Autowired
    private PhishingKeywordRepository keywordRepository;

    @Autowired
    private AuditLogService auditLogService;

    @Transactional(readOnly = true)
    public List<PhishingKeyword> getAllKeywords() {
        return keywordRepository.findAll();
    }

    @Transactional
    public PhishingKeyword addKeyword(String keyword) {
        String cleaned = keyword.trim().toLowerCase();
        if (keywordRepository.existsByKeyword(cleaned)) {
            throw new BadRequestException("Keyword already exists");
        }

        PhishingKeyword phishingKeyword = PhishingKeyword.builder()
                .keyword(cleaned)
                .build();
        
        PhishingKeyword saved = keywordRepository.save(phishingKeyword);
        
        String performedBy = SecurityUtils.getCurrentUserEmail().orElse("SYSTEM");
        auditLogService.log("ADD_KEYWORD", "Added keyword: " + cleaned, performedBy);
        
        return saved;
    }

    @Transactional
    public void deleteKeyword(Long id) {
        PhishingKeyword key = keywordRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Keyword not found with id: " + id));
        
        keywordRepository.delete(key);
        
        String performedBy = SecurityUtils.getCurrentUserEmail().orElse("SYSTEM");
        auditLogService.log("REMOVE_KEYWORD", "Removed keyword: " + key.getKeyword(), performedBy);
    }
}
