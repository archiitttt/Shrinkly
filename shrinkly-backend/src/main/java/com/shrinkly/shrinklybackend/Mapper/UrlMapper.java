package com.shrinkly.shrinklybackend.Mapper;

import com.shrinkly.shrinklybackend.DTOs.RequestDTOs.ShortenOriginalUrlRequestDto;
import com.shrinkly.shrinklybackend.DTOs.RequestDTOs.UrlUpdateRequestDto;
import com.shrinkly.shrinklybackend.DTOs.ResponseDTOs.UrlUpdateResponseDto;
import com.shrinkly.shrinklybackend.Models.Url;
import com.shrinkly.shrinklybackend.Models.User;

public class UrlMapper {

    public static Url ShortenOriginalUrlDtoToUrlEntity(ShortenOriginalUrlRequestDto request, String shortCode, User user){
        Url url = new Url();
        url.setOriginalUrl(request.getOriginalUrl());
        url.setShortCode(shortCode);
        url.setUser(user);
        return url;
    }

    public static void UrlUpdateRequestDtoToUrlEntity(UrlUpdateRequestDto requestDto, Url url){
        url.setShortCode(requestDto.getNewAlias());
        url.setOriginalUrl(requestDto.getOriginalUrl());
    }

    public static UrlUpdateResponseDto UrlToUrlUpdateResponseDto(Url url){
        return UrlUpdateResponseDto.builder()
                .originalUrl(url.getOriginalUrl())
                .alias(url.getShortCode())
                .build();
    }

}
