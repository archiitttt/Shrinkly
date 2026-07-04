package com.shrinkly.shrinklybackend.DTOs.RequestDTOs;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Data
public class UserRegisterRequestDto {

    @NotBlank(message = "Email is required")
    @Email
    private String email;

    @NotBlank(message = "Username is required")
    @Pattern(
            regexp = "^(?![0-9]+$)[a-zA-Z0-9]{3,}$",
            message = "Username must be at least 3 characters long, alphanumeric, and cannot contain only numbers"
    )
    private String username;

    @NotBlank(message = "Password is required")
    @Pattern(
            regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*(),.?\":{}|<>]).{6,}$",
            message = "Password must be at least 6 characters long, contain at least one uppercase letter, one lowercase letter, and one special character"
    )
    private String password;

}
