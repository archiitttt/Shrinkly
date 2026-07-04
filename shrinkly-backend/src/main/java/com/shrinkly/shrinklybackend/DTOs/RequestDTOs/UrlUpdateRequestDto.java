package com.shrinkly.shrinklybackend.DTOs.RequestDTOs;

import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Data
public class UrlUpdateRequestDto {
    private String originalUrl;
    private String existingShortCode;

    @Pattern(
            regexp = "^[a-z0-9][a-z0-9-]{5,49}$",
            message = "Must be 6-10 characters long, start with a lowercase letter or digit, and contain only lowercase letters, digits, or hyphens."
    )
    private String newAlias;

}
