package com.shrinkly.shrinklybackend.DTOs.ResponseDTOs;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserRegisterResponseDto {
    private String username;
    private String email;
    private String id;
}
