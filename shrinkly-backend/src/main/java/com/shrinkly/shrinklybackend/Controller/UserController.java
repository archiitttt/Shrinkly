package com.shrinkly.shrinklybackend.Controller;

import com.shrinkly.shrinklybackend.DTOs.RequestDTOs.LoginRequestDto;
import com.shrinkly.shrinklybackend.DTOs.RequestDTOs.UserRegisterRequestDto;
import com.shrinkly.shrinklybackend.DTOs.ResponseDTOs.UserDetailResponseDto;
import com.shrinkly.shrinklybackend.DTOs.ResponseDTOs.UserRegisterResponseDto;
import com.shrinkly.shrinklybackend.Service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/users")
@Tag(name = "User API", description = "Operations related to users")
public class UserController {

    private final UserService userService;

    @PostMapping("/register")
    @Operation(description = "Register user to the platform")
    public ResponseEntity<UserRegisterResponseDto> registerUser(@Valid @RequestBody UserRegisterRequestDto requestDto){
        UserRegisterResponseDto response = userService.registerUser(requestDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/login")
    @Operation(description = "Login user to the platform")
    public ResponseEntity<String> loginUser(@RequestBody LoginRequestDto requestDto){
        String response = userService.login(requestDto);
        return ResponseEntity.status(HttpStatus.OK).body(response);
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'USER')")
    @GetMapping("/me")
    @Operation(description = "Get the details for the user")
    public ResponseEntity<UserDetailResponseDto> userDetails(@AuthenticationPrincipal UserDetails userDetails){
        UserDetailResponseDto response = userService.userDetails(userDetails);
        return ResponseEntity.ok().body(response);
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'USER')")
    @DeleteMapping
    @Operation(description = "Delete user")
    public ResponseEntity<String> deleteUser(@AuthenticationPrincipal UserDetails userDetails){
        userService.deleteUser(userDetails);
        return ResponseEntity.noContent().build();
    }

}
