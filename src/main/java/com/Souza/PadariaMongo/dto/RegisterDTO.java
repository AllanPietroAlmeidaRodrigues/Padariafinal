package com.Souza.PadariaMongo.dto;

import com.Souza.PadariaMongo.infrastructure.role.UserRole;

public record RegisterDTO(
        String login,
        String password,
        UserRole role) {
}