package com.shrinkly.shrinklybackend.DTOs.ResponseDTOs;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UrlUpdateResponseDto {
    private String originalUrl;
    private String alias;
}
