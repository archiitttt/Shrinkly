package com.shrinkly.shrinklybackend.Mapper;

import com.shrinkly.shrinklybackend.DTOs.RequestDTOs.UserRegisterRequestDto;
import com.shrinkly.shrinklybackend.DTOs.ResponseDTOs.UserDetailResponseDto;
import com.shrinkly.shrinklybackend.DTOs.ResponseDTOs.UserRegisterResponseDto;
import com.shrinkly.shrinklybackend.Models.Url;
import com.shrinkly.shrinklybackend.Models.User;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

public class UserMapper {
    public static User toUserEntity(UserRegisterRequestDto request){
        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());
        user.setUsername(request.getUsername());
        return user;
    }

    public static UserRegisterResponseDto toResponseDto(User user){
        return UserRegisterResponseDto.builder()
                .id(user.getId().toString())
                .email(user.getEmail())
                .username(user.getUsername())
                .build();
    }

    public static UserDetailResponseDto toUserDetailResponseDto(User user, List<Url> urls){
        Map<String, String> map = urls.stream().collect(Collectors.toMap(Url::getOriginalUrl, Url::getShortCode));
        return UserDetailResponseDto.builder()
                .id(user.getId().toString())
                .email(user.getEmail())
                .username(user.getUsername())
                .urls(map)
                .build();
    }
}
