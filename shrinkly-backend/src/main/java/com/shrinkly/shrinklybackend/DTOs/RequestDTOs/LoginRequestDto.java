package com.shrinkly.shrinklybackend.DTOs.RequestDTOs;

import lombok.Data;

@Data
public class LoginRequestDto {
    private String username;
    private String password;
}
