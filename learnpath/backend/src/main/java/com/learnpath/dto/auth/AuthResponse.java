package com.learnpath.dto.auth;

import com.learnpath.entity.enums.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
@AllArgsConstructor
public class AuthResponse {
    private Long userId;
    private String username;
    private String email;
    private Role role;
    private String token;
    private String tokenType;
}
