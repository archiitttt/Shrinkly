package com.shrinkly.shrinklybackend.Controller;

import com.shrinkly.shrinklybackend.DTOs.RequestDTOs.DeleteShortCodeRequestDto;
import com.shrinkly.shrinklybackend.DTOs.RequestDTOs.ShortenOriginalUrlRequestDto;
import com.shrinkly.shrinklybackend.DTOs.RequestDTOs.UrlUpdateRequestDto;
import com.shrinkly.shrinklybackend.DTOs.ResponseDTOs.UrlUpdateResponseDto;
import com.shrinkly.shrinklybackend.Service.UrlService;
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
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;

@RestController
@RequiredArgsConstructor
@RequestMapping("/urls")
@Tag(name="URL API", description = "Operations related to URLs")
public class UrlController {
    private final UrlService urlService;

    @PreAuthorize("hasAnyRole('ADMIN', 'USER')")
    @PostMapping("/create")
    @Operation(description = "Create short url with alias if given or a randomly generated short code")
    public ResponseEntity<String> shortenUrl(@Valid @RequestBody ShortenOriginalUrlRequestDto requestDto, @AuthenticationPrincipal UserDetails userDetails){
        String shortCode = urlService.shorten(requestDto, userDetails);
        return ResponseEntity.status(HttpStatus.CREATED).body(shortCode);
    }

    @GetMapping("/{shortCode}")
    @Operation(description = "Redirect to original url using short code")
    public ResponseEntity<?> redirectToOriginalUrl(@PathVariable String shortCode){
        String originalUrl = urlService.redirectToOriginalUrl(shortCode);
        return ResponseEntity.status(HttpStatus.MOVED_PERMANENTLY).location(URI.create(originalUrl)).build();
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'USER')")
    @DeleteMapping
    @Operation(description = "Delete short code for an original url")
    public void deleteShortCode(@RequestBody DeleteShortCodeRequestDto requestDto, @AuthenticationPrincipal UserDetails userDetails){
        urlService.deleteShortCode(requestDto.getShortCode(), userDetails);
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'USER')")
    @PutMapping
    @Operation(description = "Update the existing original url or short code")
    public ResponseEntity<UrlUpdateResponseDto> updateShortUrl(@Valid @RequestBody UrlUpdateRequestDto requestDto, @AuthenticationPrincipal UserDetails userDetails){
        UrlUpdateResponseDto response = urlService.updateUrl(requestDto, userDetails);
        return ResponseEntity.ok().body(response);
    }

}
