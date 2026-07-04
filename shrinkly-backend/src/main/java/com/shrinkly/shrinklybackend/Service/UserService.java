package com.shrinkly.shrinklybackend.Service;

import com.shrinkly.shrinklybackend.DTOs.RequestDTOs.LoginRequestDto;
import com.shrinkly.shrinklybackend.DTOs.RequestDTOs.UserRegisterRequestDto;
import com.shrinkly.shrinklybackend.DTOs.ResponseDTOs.UserDetailResponseDto;
import com.shrinkly.shrinklybackend.DTOs.ResponseDTOs.UserRegisterResponseDto;
import com.shrinkly.shrinklybackend.Exceptions.UserAlreadyExistsException;
import com.shrinkly.shrinklybackend.Exceptions.UserDoesNotExistException;
import com.shrinkly.shrinklybackend.Mapper.UserMapper;
import com.shrinkly.shrinklybackend.Models.Url;
import com.shrinkly.shrinklybackend.Models.User;
import com.shrinkly.shrinklybackend.Repository.UrlRepo;
import com.shrinkly.shrinklybackend.Repository.UserRepo;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepo userRepo;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final CustomUserDetailsService customUserDetailsService;
    private final UrlRepo urlRepo;

    public UserRegisterResponseDto registerUser(UserRegisterRequestDto requestDto){
        if(userRepo.existsByEmailOrUsername(requestDto.getEmail(), requestDto.getUsername())){
            throw new UserAlreadyExistsException("User with this email or username already exists");
        }

        User user = UserMapper.toUserEntity(requestDto);
        user.setPassword(passwordEncoder.encode(user.getPassword()));

        userRepo.save(user);

        return UserMapper.toResponseDto(user);
    }

    public String login(LoginRequestDto loginRequestDto){
        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(loginRequestDto.getUsername(), loginRequestDto.getPassword()));

        UserDetails user = customUserDetailsService.loadUserByUsername(loginRequestDto.getUsername());

        return jwtService.generateToken(user);
    }

    public UserDetailResponseDto userDetails(UserDetails userDetails){
        User user = userRepo.findByUsername(userDetails.getUsername()).orElseThrow(()-> new UsernameNotFoundException("User with this username does not exist"));
        List<Url> urls = urlRepo.findAllByUser(user).orElse(new ArrayList<>());

        return UserMapper.toUserDetailResponseDto(user, urls);
    }



    @Transactional
    public void deleteUser(UserDetails userDetails){
        if(userDetails==null){
            throw new UserDoesNotExistException("This user does not exist");
        }
        userRepo.deleteUserByUsername(userDetails.getUsername());
    }

}
