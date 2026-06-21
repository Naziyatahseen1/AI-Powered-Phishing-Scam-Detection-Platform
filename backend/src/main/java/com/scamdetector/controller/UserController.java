package com.scamdetector.controller;

import com.scamdetector.dto.UserProfileResponse;
import com.scamdetector.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
@Tag(name = "User Management Controller", description = "Endpoints relating to user operations")
@SecurityRequirement(name = "Bearer Authentication")
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping("/profile")
    @Operation(summary = "Get current authenticated user profile details")
    public ResponseEntity<UserProfileResponse> getProfile() {
        UserProfileResponse profile = userService.getUserProfile();
        return ResponseEntity.ok(profile);
    }
}
