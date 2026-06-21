package com.scamdetector.service;

import com.scamdetector.entity.BlacklistedDomain;
import com.scamdetector.exception.BadRequestException;
import com.scamdetector.exception.ResourceNotFoundException;
import com.scamdetector.repository.BlacklistedDomainRepository;
import com.scamdetector.util.SecurityUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class BlacklistService {

    @Autowired
    private BlacklistedDomainRepository blacklistRepository;

    @Autowired
    private AuditLogService auditLogService;

    @Transactional(readOnly = true)
    public List<BlacklistedDomain> getAllDomains() {
        return blacklistRepository.findAll();
    }

    @Transactional
    public BlacklistedDomain addDomain(String domain) {
        String cleanedDomain = domain.trim().toLowerCase();
        if (blacklistRepository.existsByDomain(cleanedDomain)) {
            throw new BadRequestException("Domain is already blacklisted");
        }

        BlacklistedDomain blacklistedDomain = BlacklistedDomain.builder()
                .domain(cleanedDomain)
                .build();
        
        BlacklistedDomain saved = blacklistRepository.save(blacklistedDomain);
        
        String performedBy = SecurityUtils.getCurrentUserEmail().orElse("SYSTEM");
        auditLogService.log("ADD_BLACKLIST", "Added domain to blacklist: " + cleanedDomain, performedBy);
        
        return saved;
    }

    @Transactional
    public void deleteDomain(Long id) {
        BlacklistedDomain domain = blacklistRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Blacklisted domain not found with id: " + id));
        
        blacklistRepository.delete(domain);
        
        String performedBy = SecurityUtils.getCurrentUserEmail().orElse("SYSTEM");
        auditLogService.log("REMOVE_BLACKLIST", "Removed domain from blacklist: " + domain.getDomain(), performedBy);
    }

    @Transactional(readOnly = true)
    public boolean isDomainBlacklisted(String host) {
        if (host == null) return false;
        String cleanHost = host.trim().toLowerCase();
        
        // Exact match
        if (blacklistRepository.existsByDomain(cleanHost)) {
            return true;
        }
        
        // Subdomain match (e.g. check bad-domain.com for host mail.bad-domain.com)
        List<BlacklistedDomain> all = blacklistRepository.findAll();
        for (BlacklistedDomain b : all) {
            String bDomain = b.getDomain();
            if (cleanHost.endsWith("." + bDomain)) {
                return true;
            }
        }
        return false;
    }
}
