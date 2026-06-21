package com.scamdetector.config;

import com.scamdetector.entity.BlacklistedDomain;
import com.scamdetector.entity.PhishingKeyword;
import com.scamdetector.entity.User;
import com.scamdetector.entity.UserRole;
import com.scamdetector.repository.BlacklistedDomainRepository;
import com.scamdetector.repository.PhishingKeywordRepository;
import com.scamdetector.repository.UserRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
@Slf4j
public class DatabaseSeeder implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BlacklistedDomainRepository blacklistRepository;

    @Autowired
    private PhishingKeywordRepository keywordRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        seedUsers();
        seedBlacklist();
        seedKeywords();
    }

    private void seedUsers() {
        if (userRepository.count() == 0) {
            log.info("Seeding default system users...");
            
            // Seed Admin
            User admin = User.builder()
                    .name("System Admin")
                    .email("admin@scamdetector.com")
                    .password(passwordEncoder.encode("admin123"))
                    .role(UserRole.ADMIN)
                    .build();
            userRepository.save(admin);

            // Seed User
            User user = User.builder()
                    .name("Jane Doe")
                    .email("user@scamdetector.com")
                    .password(passwordEncoder.encode("user123"))
                    .role(UserRole.USER)
                    .build();
            userRepository.save(user);
            
            log.info("System users seeded: Admin (admin@scamdetector.com/admin123), User (user@scamdetector.com/user123)");
        }
    }

    private void seedBlacklist() {
        if (blacklistRepository.count() == 0) {
            log.info("Seeding initial blacklisted domains...");
            List<String> domains = Arrays.asList(
                    "paypal-security-update.com",
                    "secure-login-chase.net",
                    "netflix-billing-renew.org",
                    "giftcard-free.xyz",
                    "unauthorized-chase-access.com",
                    "login-verify-account.info",
                    "bank-alert-update.co"
            );
            for (String domain : domains) {
                blacklistRepository.save(BlacklistedDomain.builder().domain(domain).build());
            }
            log.info("Blacklisted domains seeded.");
        }
    }

    private void seedKeywords() {
        if (keywordRepository.count() == 0) {
            log.info("Seeding initial scam phishing keywords...");
            List<String> keywords = Arrays.asList(
                    "won", "click here", "prize", "lottery", "verify", "claim", 
                    "bank", "urgent", "password", "free", "cash", "inherit", 
                    "winner", "billing", "action required", "compromised"
            );
            for (String keyword : keywords) {
                keywordRepository.save(PhishingKeyword.builder().keyword(keyword).build());
            }
            log.info("Scam phishing keywords seeded.");
        }
    }
}
