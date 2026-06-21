package com.scamdetector.service;

import com.scamdetector.dto.*;
import com.scamdetector.entity.User;
import com.scamdetector.entity.UserRole;
import com.scamdetector.exception.BadRequestException;
import com.scamdetector.exception.ResourceNotFoundException;
import com.scamdetector.repository.UserRepository;
import com.scamdetector.security.JwtTokenProvider;
import com.scamdetector.security.UserPrincipal;
import com.scamdetector.util.SecurityUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtTokenProvider tokenProvider;

    @Autowired
    private AuditLogService auditLogService;

    @Transactional
    public UserProfileResponse registerUser(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email is already in use");
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail().toLowerCase().trim())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(request.getRole() != null ? request.getRole() : UserRole.USER)
                .build();

        User savedUser = userRepository.save(user);

        // Audit log
        auditLogService.log("USER_REGISTER", "Registered new user: " + savedUser.getEmail() + " with role: " + savedUser.getRole(), savedUser.getEmail());

        return convertToProfileResponse(savedUser);
    }

    @Transactional
    public AuthResponse authenticateUser(AuthRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail().toLowerCase().trim(),
                        request.getPassword()
                )
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = tokenProvider.generateToken(authentication);

        UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();
        User user = principal.getUser();

        // Audit log
        auditLogService.log("USER_LOGIN", "Successful login: " + user.getEmail(), user.getEmail());

        return new AuthResponse(jwt, user.getEmail(), user.getName(), user.getRole().name());
    }

    @Transactional(readOnly = true)
    public UserProfileResponse getUserProfile() {
        String email = SecurityUtils.getCurrentUserEmail()
                .orElseThrow(() -> new BadRequestException("No authenticated user session found"));
        
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
        
        return convertToProfileResponse(user);
    }

    @Transactional(readOnly = true)
    public List<UserProfileResponse> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::convertToProfileResponse)
                .collect(Collectors.toList());
    }

    private UserProfileResponse convertToProfileResponse(User user) {
        return UserProfileResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .createdAt(user.getCreatedAt())
                .build();
    }
}
